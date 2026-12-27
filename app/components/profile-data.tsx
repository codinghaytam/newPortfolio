import { EDUCATION, LANGUAGES, PROFILE, SKILLS } from "@/app/content"

const DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  worksFor: { "@type": "Organization", name: PROFILE.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION.school },
  knowsAbout: SKILLS[0].items.map((s) => s.name),
  knowsLanguage: LANGUAGES.map((l) => l.name),
  sameAs: [PROFILE.github, PROFILE.linkedin],
}

/** The same facts as the page, for search engines */
export default function ProfileData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replace(/</g, "\\u003c") }}
    />
  )
}
