import "./globals.css";

const siteUrl = "https://erez1980.github.io/car-cost-il/";
const title = "עלות רכב | מחשבון עלות אחזקת רכב";
const description = "מחשבון פשוט בעברית להערכת עלות אחזקת רכב: דלק או טעינה, ביטוח, טיפולים, רישוי וירידת ערך.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: siteUrl,
    siteName: "עלות רכב",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "עלות רכב",
  url: siteUrl,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  inLanguage: "he-IL",
  description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
