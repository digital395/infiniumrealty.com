import { LegalPage } from '@/components/section/legal/page';
import { privacy, privacySeo } from '@/data/privacy';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(privacySeo);

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacy} />;
}