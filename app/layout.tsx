import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jashan Kapoor - Full Stack Web Developer",
  description:
    "Full Stack Web Developer with 5+ years of experience in Laravel, Next.js, Vue.js, and Express.js. Building scalable, delightful web experiences.",
  keywords: [
    "Full Stack Developer",
    "Laravel",
    "Next.js",
    "Vue.js",
    "Web Developer",
    "Jashan Kapoor",
  ],
  authors: [{ name: "Jashan Kapoor" }],
  openGraph: {
    title: "Jashan Kapoor - Full Stack Web Developer",
    description: "Full Stack Web Developer with 5+ years of experience",
    type: "website",
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
