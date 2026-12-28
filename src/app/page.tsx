import { DigitalCvApp } from "@/components/DigitalCvApp";
import { cvData } from "@/data/cvData";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: cvData.profile.fullName,
  alternateName: ["Shadiqzx", "Bang Ipul", "poelnextdoor"],
  url: "https://shadiqzx.github.io/",
  image: "https://shadiqzx.github.io/images/social/profile-formal.jpg",
  jobTitle: cvData.profile.role,
  description: cvData.profile.tagline,
  email: `mailto:${cvData.profile.email}`,
  telephone: cvData.profile.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kota Bekasi",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "STMIK Pranata Indonesia",
    },
    {
      "@type": "EducationalOrganization",
      name: "SMK PGRI Rawalumbu",
    },
    {
      "@type": "EducationalOrganization",
      name: "SMP Negeri 16 Bekasi",
    },
  ],
  worksFor: {
    "@type": "Organization",
    name: "CV. Darusyifa Internasional",
  },
  sameAs: cvData.socials
    .map((s) => s.url)
    .filter((url) => url.startsWith("http")),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <DigitalCvApp />
    </>
  );
}
