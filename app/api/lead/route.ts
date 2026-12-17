import { NextRequest, NextResponse } from 'next/server';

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

  'Infinium Central 16 – Ramanathapuram':
    'Infinium Central 16',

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
  const response = await fetch(
    getRequiredEnv('SALESFORCE_TOKEN_URL'),
    {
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
    },
  );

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
  const response = await fetch(
    getRequiredEnv('SALESFORCE_LEAD_URL'),
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
      cache: 'no-store',
    },
  );

  const data = await readJson<{ id?: string }>(response);

  if (!response.ok) {
    throw new Error(
      `Salesforce lead failed (${response.status}): ${JSON.stringify(data)}`,
    );
  }

  return data ?? {};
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

    const leadPayload: SalesforceLeadPayload = {
      FirstName: firstName,
      LastName: lastName,
      ...(email && { Email: email }),
      Phone: phone,

      // THIS is what Salesforce receives
      Project__c: projectName,

      Message: message,
    };

    console.log('Salesforce lead payload:', {
      ...leadPayload,
      // Don't log sensitive data in production if not needed
    });

    const accessToken = await getSalesforceAccessToken();

    const result = await createSalesforceLead(
      accessToken,
      leadPayload,
    );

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