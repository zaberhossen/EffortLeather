import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

// Absolute URL on purpose: social crawlers and Google do not resolve relative
// paths, and this one does not depend on metadataBase being reachable.
const OG_IMAGE =
  "https://ydjqsrydqbvjvnkxwyfd.supabase.co/storage/v1/object/public/general/effort_leather_company.jpeg";

export const metadata: Metadata = {
  metadataBase: new URL("https://effortleathercompany.com"),
  title: "Effort Leather Company | Premier Provider of All Kinds of Leather",
  description:
    "Effort Leather Company — Premier provider of all kinds of leather. Based in Hazaribagh, Dhaka's renowned tannery area, supplying premium finished, crust, and wet-blue leather to global and local markets.",
  keywords:
    "leather supplier, cow leather, buffalo leather, vegetable tanned leather, wet-blue leather, crust leather, leather exporter, Hazaribagh leather, Bangladesh leather, premium leather",
  authors: [{ name: "Effort Leather Company" }],
  robots: "index, follow",
  alternates: {
    canonical: "https://effortleathercompany.com/",
  },
  openGraph: {
    type: "website",
    title: "Effort Leather Company | Premier Provider of All Kinds of Leather",
    description:
      "Premium leather supplier from Hazaribagh, Dhaka. Offering cow, buffalo, goat hides, vegetable tanned, crust, and wet-blue leather for global markets.",
    url: "https://effortleathercompany.com/",
    images: [
      {
        url: OG_IMAGE,
        width: 2788,
        height: 1536,
        type: "image/jpeg",
        alt: "Effort Leather Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Effort Leather Company | Premier Provider of All Kinds of Leather",
    description:
      "Premium leather supplier from Hazaribagh, Dhaka. Cow, buffalo, and goat leather for global markets.",
    images: [OG_IMAGE],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Effort Leather Company",
  image: OG_IMAGE,
  description:
    "Premier provider of all kinds of leather - cow, buffalo, goat hides, vegetable tanned, crust, and wet-blue leather",
  url: "https://effortleathercompany.com/",
  telephone: "+8801716553891",
  email: "effortleather85@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "73, Hazaribagh",
    addressLocality: "Dhaka",
    addressRegion: "Dhaka",
    postalCode: "1209",
    addressCountry: "BD",
  },
  areaServed: ["BD", "US", "EU", "AE"],
  sameAs: [
    "https://www.facebook.com/profile.php?id=100090909024280",
    "https://www.instagram.com/effortleather1985",
  ],
  priceRange: "$$",
  businessType: "Leather Supplier",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Effort Leather Company",
  url: "https://effortleathercompany.com/",
  logo: "https://ydjqsrydqbvjvnkxwyfd.supabase.co/storage/v1/object/public/product/effort_leather_logo.jpeg",
  description:
    "Hazaribagh-based leather supplier providing premium leather products for global markets",
  foundingDate: "2020",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Sales Support",
    email: "effortleather85@gmail.com",
    availableLanguage: ["en", "bn"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
