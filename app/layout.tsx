import type { Metadata } from 'next';

import Footer from '@/components/common/footer';
import Navbar from '@/components/common/navbar';
import ChatbotWidget from '@/components/common/chatbot/ChatbotWidget';
import { siteMetadata } from '@/data/meta';
import './globals.css';
import DebugDOM from '@/components/dom';

export const metadata: Metadata = siteMetadata;

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="h-full antialiased">
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <DebugDOM />
        <Navbar />
        <main className="flex-1 pt-15">{children}</main>
        <Footer />
        <ChatbotWidget endpoint="/api/chat" />
      </body>
    </html>
  );
}
