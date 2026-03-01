export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Developer Name",
    url: "https://portfolio.dev",
    jobTitle: "Senior Full-Stack Engineer",
    sameAs: [
      "https://github.com/developer",
      "https://twitter.com/developer",
      "https://linkedin.com/in/developer",
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
