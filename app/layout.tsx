
import "./globals.css";
import type {Metadata} from "next";
import {Providers} from "@/src/components/Providers";
import {iranSans} from '@/src/utils/fonts';
import React from "react";
import 'antd/dist/reset.css';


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
    <html dir="rtl" lang="fa" className={`${iranSans.variable} ${iranSans.className}`}>
      <body>
      <Providers>
          {children}
      </Providers>
      </body>
    </html>
  );
}
