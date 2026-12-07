import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nexora — Asset Intelligence Platform",
    template: "%s | Nexora",
  },
  description:
    "Nexora gives your organisation complete visibility and control over every asset, from registration through retirement.",
  applicationName: "Nexora",
  manifest: "/manifest.json",
  themeColor: "#4F46E5",
  openGraph: {
    type: "website",
    siteName: "Nexora",
    title: "Nexora — Asset Intelligence Platform",
    description:
      "Complete visibility and control over every asset, from registration through retirement.",
    images: [{ url: "/icons/nexora-og.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora — Asset Intelligence Platform",
    description:
      "Complete visibility and control over every asset, from registration through retirement.",
    images: ["/icons/nexora-og.svg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/nexora-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);if(d)document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
