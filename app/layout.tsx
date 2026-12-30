import type { Metadata } from 'next';

import Footer from '@/components/common/footer';
import Navbar from '@/components/common/navbar';
import ChatbotWidget from '@/components/common/chatbot/ChatbotWidget';
import { siteMetadata, organizationSchema } from '@/data/meta';
import './globals.css';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = siteMetadata;

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <JsonLd data={organizationSchema} />
      </head>

      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1 pt-15">{children}</main>
        <Footer />
        <ChatbotWidget endpoint="/api/chat" />
      </body>
    </html>
  );
}
