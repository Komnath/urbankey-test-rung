import type { Metadata } from 'next'
import { Inter, Outfit } from "next/font/google";
import './globals.css'
import { AppLayout } from "@/components/layout/AppLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: 'UrbanKey',
  description: 'Premium Real Estate CRM',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans`}>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  )
}
