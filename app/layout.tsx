import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NagBlocker – Block Mobile App Install Prompts",
  description: "Browser extension that blocks annoying mobile app install prompts, banners, and redirects across websites."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="389b77cf-db7b-4301-9646-4186b5bd8fc7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
