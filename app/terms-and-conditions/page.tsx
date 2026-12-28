import { LegalPage } from '@/components/section/legal/page';
import { terms, termsSeo } from '@/data/terms';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(termsSeo);

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}