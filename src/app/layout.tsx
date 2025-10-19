import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/UI/Header/header";
import { siteConfig } from "@/config/site_config";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth/auth";
import { Provider } from "react-redux";
import { authStore } from "@/store/auth_store";
import { Providers } from "@/providers/provider";
import StoreProvider from "@/providers/store_provider";
import AppLoader from "@/hoc/app-loader";
import Title from "@/components/UI/Title/Title";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const session = await auth();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <StoreProvider>
            <SessionProvider session={session}>
              <AppLoader>
                <Header />
                <Title />
                <main className="main">
                  {children}
                </main>
              </AppLoader>
            </SessionProvider>
          </StoreProvider>
        </Providers>
      </body>
    </html>
  );
}
