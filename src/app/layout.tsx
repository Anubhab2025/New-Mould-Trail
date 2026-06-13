import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import PageTransition from "./components/PageTransition";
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
            <div className="ml-64 min-h-screen flex flex-col w-[calc(100%-16rem)]">
              <PageTransition>{children}</PageTransition>
              <footer className="fixed bottom-0 left-64 right-0 z-40 border-t border-purple-100 bg-white px-8 py-2 flex items-center justify-center gap-3 text-xs text-purple-400">
                <img
                  src="/Screenshot 2026-06-13 204406.png"
                  alt="Renata Precision"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-purple-200">|</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  
                </span>
                <span className="text-purple-200">|</span>
                <span>© {new Date().getFullYear()} <span className="font-semibold text-purple-700">Renata Mechatronics</span>. All rights reserved.</span>
              </footer>
            </div>
          </TrialReportProvider>
        </RequisitionProvider>
      </body>
    </html>
  );
}
