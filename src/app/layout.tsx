import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import { RequisitionProvider } from "./context/RequisitionContext";
import { TrialReportProvider } from "./context/TrialReportContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mould Trial System",
  description: "Trial management and tracking for mould operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white">
        <RequisitionProvider>
          <TrialReportProvider>
            <Sidebar />
            <div className="ml-60 min-h-screen flex flex-col w-[calc(100%-15rem)]">
              {children}
            </div>
          </TrialReportProvider>
        </RequisitionProvider>
      </body>
    </html>
  );
}
