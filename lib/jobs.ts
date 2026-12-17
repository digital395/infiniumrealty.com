import { careersContent, type Job } from '@/data/careers';

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

// Strip HTML/markdown and shorten, so cards stay tidy whatever the source returns
function clean(text: string, max = 180) {
  const plain = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_#>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > max ? plain.slice(0, max).trimEnd() + '…' : plain;
}

// Turns one raw record (from any source) into a Job. Add key names here if a source uses different ones.
function toJob(raw: unknown): Job | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const first = (...keys: string[]) => keys.map((k) => str(o[k])).find(Boolean) ?? '';

  const title = first('title', 'jobTitle', 'positionName');
  const url = first('url', 'jobUrl', 'link', 'applyUrl', 'apply_url', 'externalApplyLink');
  if (!title || !url) return null;

  return {
    id: first('id', 'jobKey', 'job_key', 'key') || url,
    title,
    location: first('location', 'jobLocation', 'formattedLocation') || 'Coimbatore',
    category: first('category', 'jobType', 'type') || careersContent.defaultCategory,
    description: clean(first('description', 'descriptionText', 'snippet', 'summary')),
    url,
  };
}

// Source A: your own backend. It should return a JSON array of { id, title, location, category, description, url }
async function fromOwnApi(url: string): Promise<unknown[]> {
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`Jobs API responded ${res.status}`);
  return (await res.json()) as unknown[];
}

// Source B: mirror the Indeed company page through an Apify actor
async function fromApify(token: string): Promise<unknown[]> {
  const actor = process.env.APIFY_ACTOR ?? 'johnvc~indeed-jobs-api';
  const res = await fetch(`https://api.apify.com/v2/acts/${actor}/run-sync-get-dataset-items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      mode: 'company',
      companyJobUrls: [careersContent.indeedCompanyUrl],
      maxResultsPerInput: 50,
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`Apify responded ${res.status}`);
  return (await res.json()) as unknown[];
}

export async function getJobs(): Promise<Job[]> {
  try {
    const apifyToken = process.env.APIFY_TOKEN;
    const apiUrl = process.env.JOBS_API_URL;

    const raw = apifyToken ? await fromApify(apifyToken) : apiUrl ? await fromOwnApi(apiUrl) : null;

    // No source configured: show the sample cards so the design is visible
    if (!raw) return careersContent.fallbackJobs;

    return raw.map(toJob).filter((j): j is Job => j !== null);
  } catch (err) {
    // A configured source failed: show the empty state (with the Indeed link), never fake jobs
    console.error('Failed to load jobs:', err);
    return [];
  }
}
