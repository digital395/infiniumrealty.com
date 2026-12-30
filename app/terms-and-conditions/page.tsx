import { LegalPage } from '@/components/section/legal/page';
import { terms, termsSeo, termsSchema } from '@/data/terms';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata(termsSeo);
export default function TermsPage() {
   return (
    <>
      <JsonLd data={termsSchema} />
       <LegalPage doc={terms} />
    </>
  );
}