import type { Metadata } from 'next';
import { LegalPage } from '@/components/section/legal/page';
import { privacy } from '@/data/privacy';

export const metadata: Metadata = {
  title: 'Privacy Policy | Infinium Realty',
  description:'How Infinium Realty collects, uses and protects your personal information when you enquire about our homes or use our website.',
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacy} />;
}
