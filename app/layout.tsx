import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
  preload: false,
});

const title = "Faizan Ul Haq - Full Stack Developer";
const description =
  "Portfolio of Faizan Ul Haq, a Full Stack MERN Developer building privacy-first web applications.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dev-raw.com"),
  alternates: { canonical: "/" },
  title,
  description,
  keywords: [
    "Faizan Ul Haq",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js Developer",
    "Nexvora Workbench",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Faizan Ul Haq",
    url: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              const theme = localStorage.getItem("dev-raw-theme");
              if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
            } catch {}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
