
import './globals.css';
import type { Metadata } from 'next';
import { Providers } from '@/src/components/layout/Providers';
import AuthHydrator from '@/src/components/layout/AuthHydrator';
import React from 'react';
import 'antd/dist/reset.css';
import { iranSans, robotoCondensed } from '@/src/utils/fonts';

export const metadata: Metadata = {
    title: "helpdesk",
    description: "helpdesk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" lang="fa" className={`${iranSans.variable} ${iranSans.className} ${robotoCondensed.variable}`}>
      <body className={iranSans.className}>
      <Providers>
        <AuthHydrator />
          {children}
      </Providers>
      </body>
    </html>
  );
}
