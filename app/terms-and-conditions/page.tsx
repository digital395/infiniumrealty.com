import type { Metadata } from 'next';
import { LegalPage } from '@/components/section/legal/page';
import { terms } from '@/data/terms';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Infinium Realty',
  description:'Terms and conditions for using the Infinium Realty website and enquiring about our residential apartment and villa projects in Coimbatore.',
};

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
