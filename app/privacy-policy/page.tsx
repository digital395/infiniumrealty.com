import type { Metadata } from 'next';
import { LegalPage } from '@/components/section/legal/page';
import { privacy } from '@/data/privacy';

export const metadata: Metadata = {
  title: 'Privacy Policy | Infinium Realty',
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacy} />;
}
