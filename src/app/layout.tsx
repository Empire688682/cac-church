import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "CAC — Christ Apostolic Church",
    template: "%s | CAC",
  },
  description:
    "Christ Apostolic Church — A place of faith, family & transformation. Manage your membership, contributions, and stay connected.",
  keywords: ["CAC", "Christ Apostolic Church", "church", "Nigeria", "faith", "community"],
  openGraph: {
    title: "CAC — Christ Apostolic Church",
    description: "A place of faith, family & transformation.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Inline theme-init: runs synchronously before paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('cac-theme');var d=t!=='light';document.documentElement.setAttribute('data-theme',d?'dark':'light');document.documentElement.classList.toggle('dark',d);}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

