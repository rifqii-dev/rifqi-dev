import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = "https://rifqi-dev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rifqi Aditya Febrian | Full-Stack Web & Mobile Developer",
    template: "%s | Rifqi Aditya Febrian",
  },
  description:
    "Rifqi Aditya Febrian adalah siswa Rekayasa Perangkat Lunak (RPL) SMK Negeri 17 Jakarta dan Full-Stack Web & Mobile Developer yang membangun aplikasi web modern (Next.js, TypeScript, Laravel) serta aplikasi Android native (Kotlin, Jetpack Compose).",
  keywords: [
    "Rifqi Aditya Febrian",
    "Siapa Rifqi Aditya Febrian",
    "Rifqi Aditya Febrian SMKN 17 Jakarta",
    "SMK Negeri 17 Jakarta",
    "SMKN 17 Jakarta",
    "Full-Stack Web Developer",
    "Mobile Developer",
    "Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "Next.js",
    "TypeScript",
    "Laravel",
    "Portofolio RPL",
    "Sonara Android Music Player",
  ],
  authors: [{ name: "Rifqi Aditya Febrian", url: SITE_URL }],
  creator: "Rifqi Aditya Febrian",
  publisher: "Rifqi Aditya Febrian",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Rifqi Aditya Febrian | Full-Stack Web & Mobile Developer",
    description:
      "Siswa RPL SMK Negeri 17 Jakarta yang membangun aplikasi web full-stack & aplikasi Android native.",
    url: `${SITE_URL}/`,
    siteName: "Rifqi Aditya Febrian",
    locale: "id_ID",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rifqi Aditya Febrian | Full-Stack Web & Mobile Developer",
    description:
      "Siswa RPL SMK Negeri 17 Jakarta — Next.js, TypeScript, Laravel, Kotlin & Jetpack Compose.",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Rifqi Aditya Febrian",
      description:
        "Portofolio resmi Rifqi Aditya Febrian, siswa RPL SMK Negeri 17 Jakarta dan Full-Stack Web & Mobile Developer.",
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: "Rifqi Aditya Febrian | Full-Stack Web & Mobile Developer",
      inLanguage: "id-ID",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Rifqi Aditya Febrian",
      alternateName: ["Rifqi", "rifqii-dev", "im.rifqii"],
      url: `${SITE_URL}/`,
      mainEntityOfPage: `${SITE_URL}/#profilepage`,
      description:
        "Rifqi Aditya Febrian adalah siswa Rekayasa Perangkat Lunak (RPL) di SMK Negeri 17 Jakarta yang berfokus pada pengembangan aplikasi web full-stack menggunakan Next.js, TypeScript, Laravel, dan MySQL serta aplikasi Android native menggunakan Kotlin, Jetpack Compose, dan Media3.",
      jobTitle: "Full-Stack Web & Mobile Developer",
      email: "mailto:rifqijubelas@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "SMK Negeri 17 Jakarta",
        alternateName: "SMKN 17 Jakarta",
      },
      knowsAbout: [
        "Full-Stack Web Development",
        "Native Android Development",
        "Next.js",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Laravel",
        "PHP",
        "MySQL",
        "Kotlin",
        "Jetpack Compose",
        "Media3",
      ],
      sameAs: [
        "https://github.com/rifqii-dev",
        "https://instagram.com/im.rifqii",
      ],
      hasPart: [
        {
          "@type": "SoftwareApplication",
          name: "Sonara: Android Music Player",
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Android",
          url: "https://sonara-website-blush.vercel.app/",
          description:
            "Pemutar musik Android native dengan tema OLED, lirik tersinkron, Dynamic Island, dan pustaka audio lokal yang cepat.",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="arch-grid bg-canvas font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
