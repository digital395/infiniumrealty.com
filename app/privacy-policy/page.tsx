import JsonLd from '@/components/JsonLd';
import { LegalPage } from '@/components/section/legal/page';
import { privacy, privacySeo, privacySchema } from '@/data/privacy';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(privacySeo);

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={privacySchema} />
      <LegalPage doc={privacy} />
    </>
  );
}
