import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RocketLaunch from "@/components/RocketLaunch";
import { LaunchProvider } from "@/components/LaunchContext";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Daniel Hoberman",
    template: "%s | Daniel Hoberman",
  },
  description: "Software Engineer II at Smartsheet. Personal website and blog.",
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={orbitron.variable}>
      <body>
        <LaunchProvider>
          <Header />
          <main>{children}</main>
          <RocketLaunch />
          <Footer />
        </LaunchProvider>
      </body>
    </html>
  );
}
