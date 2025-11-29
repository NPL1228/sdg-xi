import type { Metadata } from "next";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import "./globals.css";
import Header from "./_components/header";
import MyChatbot from "./_components/chatbot/chatbot";



export const metadata: Metadata = {
  title: "Urban Health Navigator",
  description: "404 Not Found page for Hackathon project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <Header />
        {children}
        <MyChatbot />
      </body>
    </html>
  );
}
