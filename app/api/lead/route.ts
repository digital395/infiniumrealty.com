import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface LeadRequest {
  name?: string;
  email?: string;
  phone?: string;
  project?: string;
  message?: string;
}

interface SalesforceLeadPayload {
  FirstName: string;
  LastName: string;
  Email?: string;
  Phone: string;
  Project__c: string;
  Message: string;
}

const DEFAULT_MESSAGE = 'Website Lead';

const NAME_RE = /^[A-Za-z ]+$/;
const PHONE_RE = /^\d{10}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Dropdown value -> exact Salesforce Project__c value
 */
const PROJECT_MAP: Record<string, string> = {
  'Infinium Altitude – Ganapathy': 'Infinium Altitude',

  'Infinium Central 16 – Ramanathapuram': 'Infinium Central 16',

  'Infinium Harmony Apartment – Avinashi Road':
    'Infinium Harmony Apartment',

  'Infinium Harmony Villa – Avinashi Road':
    'Infinium Harmony Villa',

  'Infinium Lotus Meadows - Apartment – Saravanampatti':
    'Infinium Lotus Meadows - Apartment',

  'Infinium Lotus Meadows - Villa – Saravanampatti':
    'Infinium Lotus Meadows - Villa',

  'Infinium Onelife – Vedapatti':
    'Infinium Onelife Vedapatti',

  'Infinium Crimson Crest – Peelamedu':
    'Infinium Crimson Crest',
};

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function parseFullName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  return {
    firstName: parts[0] || 'Website',
    lastName: parts.slice(1).join(' ') || 'User',
  };
}

/**
 * Reads JSON without throwing if Salesforce returns
 * an empty response or non-JSON response.
 */
async function readJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function getSalesforceAccessToken(): Promise<string> {
  const response = await fetch(getRequiredEnv('SALESFORCE_TOKEN_URL'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: getRequiredEnv('SALESFORCE_CLIENT_ID'),
      client_secret: getRequiredEnv('SALESFORCE_CLIENT_SECRET'),
    }),
    cache: 'no-store',
  });

  const data = await readJson<{
    access_token?: string;
    error_description?: string;
  }>(response);

  if (!response.ok || !data?.access_token) {
    throw new Error(
      data?.error_description ||
        `Salesforce auth failed (${response.status})`,
    );
  }

  return data.access_token;
}

async function createSalesforceLead(
  accessToken: string,
  lead: SalesforceLeadPayload,
) {
  const response = await fetch(getRequiredEnv('SALESFORCE_LEAD_URL'), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(lead),
    cache: 'no-store',
  });

  const data = await readJson<{ id?: string }>(response);

  if (!response.ok) {
    throw new Error(
      `Salesforce lead failed (${response.status}): ${JSON.stringify(data)}`,
    );
  }

  return data ?? {};
}

/**
 * Nodemailer transporter
 *
 * Uses your existing MAIL_* and EMAIL_* environment variables.
 */
function getMailTransporter() {
  return nodemailer.createTransport({
    host: getRequiredEnv('MAIL_HOST'),
    port: Number(process.env.MAIL_PORT || 587),
    secure: process.env.MAIL_SECURE === 'true',

    auth: {
      user: getRequiredEnv('EMAIL_USER'),
      pass: getRequiredEnv('EMAIL_PASS'),
    },
  });
}

/**
 * Send lead notification to online@infiniumrealty.com
 */
async function sendLeadEmail(lead: {
  name: string;
  email: string;
  phone: string;
  project: string;
  message: string;
  salesforceId?: string | null;
}) {
  const transporter = getMailTransporter();

  const recipient =
    process.env.LEAD_NOTIFICATION_EMAIL ||
    'online@infiniumrealty.com';

  await transporter.sendMail({
    from: `"Infinium Realty Website" <${getRequiredEnv('EMAIL_USER')}>`,

    to: recipient,

    // If customer provided an email, clicking Reply will reply to the customer.
    ...(lead.email
      ? {
          replyTo: lead.email,
        }
      : {}),

    subject: `New Website Lead - ${lead.project}`,

    text: `
New lead received from Infinium Realty website.

Name: ${lead.name}
Email: ${lead.email || 'Not provided'}
Phone: ${lead.phone}
Project: ${lead.project}

Message:
${lead.message}

Salesforce Lead ID:
${lead.salesforceId || 'Not available'}
    `.trim(),

    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 650px; margin: 0 auto;">

        <h2 style="margin-bottom: 20px;">
          New Website Lead
        </h2>

        <p>
          A new lead has been submitted through the Infinium Realty website.
        </p>

        <table
          cellpadding="10"
          cellspacing="0"
          width="100%"
          style="border-collapse: collapse; margin-top: 20px;"
        >
          <tr>
            <td
              style="
                font-weight: bold;
                border: 1px solid #ddd;
                width: 180px;
              "
            >
              Name
            </td>

            <td style="border: 1px solid #ddd;">
              ${lead.name}
            </td>
          </tr>

          <tr>
            <td
              style="
                font-weight: bold;
                border: 1px solid #ddd;
              "
            >
              Email
            </td>

            <td style="border: 1px solid #ddd;">
              ${lead.email || 'Not provided'}
            </td>
          </tr>

          <tr>
            <td
              style="
                font-weight: bold;
                border: 1px solid #ddd;
              "
            >
              Phone
            </td>

            <td style="border: 1px solid #ddd;">
              ${lead.phone}
            </td>
          </tr>

          <tr>
            <td
              style="
                font-weight: bold;
                border: 1px solid #ddd;
              "
            >
              Project
            </td>

            <td style="border: 1px solid #ddd;">
              ${lead.project}
            </td>
          </tr>

          <tr>
            <td
              style="
                font-weight: bold;
                border: 1px solid #ddd;
                vertical-align: top;
              "
            >
              Message
            </td>

            <td style="border: 1px solid #ddd;">
              ${lead.message}
            </td>
          </tr>

          <tr>
            <td
              style="
                font-weight: bold;
                border: 1px solid #ddd;
              "
            >
              Salesforce Lead ID
            </td>

            <td style="border: 1px solid #ddd;">
              ${lead.salesforceId || 'Not available'}
            </td>
          </tr>
        </table>

        <p style="margin-top: 25px; color: #666; font-size: 13px;">
          This email was automatically generated by the Infinium Realty website.
        </p>

      </div>
    `,
  });
}

const bad = (message: string) =>
  NextResponse.json(
    {
      error: true,
      message,
    },
    {
      status: 400,
    },
  );

export async function POST(request: NextRequest) {
  let body: LeadRequest;

  try {
    body = (await request.json()) as LeadRequest;
  } catch {
    return bad('Invalid request.');
  }

  const name = body.name?.trim() ?? '';
  const email = body.email?.trim() ?? '';
  const phone = body.phone?.trim() ?? '';
  const project = body.project?.trim() ?? '';
  const message =
    body.message?.trim().slice(0, 2000) || DEFAULT_MESSAGE;

  // Validate name
  if (!name || !NAME_RE.test(name)) {
    return bad('Please enter a valid name.');
  }

  // Validate phone
  if (!PHONE_RE.test(phone)) {
    return bad('Please enter a valid 10-digit phone number.');
  }

  // Validate email
  if (email && !EMAIL_RE.test(email)) {
    return bad('Please enter a valid email address.');
  }

  // Convert dropdown project to exact Salesforce value
  const projectName = PROJECT_MAP[project];

  // Validate project
  if (!projectName) {
    return bad('Please select a valid project.');
  }

  try {
    const { firstName, lastName } = parseFullName(name);

    /**
     * ---------------------------------------------------------
     * SALESFORCE PAYLOAD
     * ---------------------------------------------------------
     * This is unchanged from your existing implementation.
     */
    const leadPayload: SalesforceLeadPayload = {
      FirstName: firstName,
      LastName: lastName,
      ...(email && { Email: email }),
      Phone: phone,

      // Exact Salesforce value
      Project__c: projectName,

      Message: message,
    };

    console.log('Salesforce lead payload:', {
      ...leadPayload,
    });

    /**
     * ---------------------------------------------------------
     * 1. SALESFORCE
     * ---------------------------------------------------------
     */
    const accessToken = await getSalesforceAccessToken();

    const result = await createSalesforceLead(
      accessToken,
      leadPayload,
    );

    /**
     * ---------------------------------------------------------
     * 2. EMAIL NOTIFICATION
     * ---------------------------------------------------------
     *
     * Salesforce has already successfully received the lead.
     * If email fails, we don't report the Salesforce lead as failed.
     */
    try {
      await sendLeadEmail({
        name,
        email,
        phone,
        project,
        message,
        salesforceId: result.id ?? null,
      });

      console.log(
        'Lead notification email sent successfully.',
      );
    } catch (emailError) {
      /**
       * Do NOT fail the lead submission because of email.
       * Salesforce already has the lead.
       */
      console.error(
        'Lead email notification failed:',
        emailError,
      );
    }

    /**
     * ---------------------------------------------------------
     * SUCCESS
     * ---------------------------------------------------------
     */
    return NextResponse.json({
      error: false,
      message: 'Lead submitted successfully.',
      data: {
        id: result.id ?? null,
      },
    });
  } catch (error) {
    console.error(
      'Salesforce lead submission failed:',
      error,
    );

    return NextResponse.json(
      {
        error: true,
        message:
          'Unable to submit your request. Please try again later.',
      },
      {
        status: 500,
      },
    );
  }
}