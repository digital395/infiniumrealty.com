import type { Metadata } from 'next';
import { LegalPage } from '@/components/section/legal/page';
import { terms } from '@/data/terms';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Infinium Realty',
};

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
