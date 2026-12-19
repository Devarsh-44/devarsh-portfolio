import { about, contact, seo, site } from "@/content";

/**
 * Tells Google who the site is about: a ProfilePage whose main entity is
 * Devarsh, plus the WebSite itself (helps Google show "Devarsh Kotak" as the
 * site name). Every value comes from content.ts, so it never says more than
 * the site does. Rendered on the home page only.
 */
export function PersonJsonLd() {
  const person = `${site.url}/#person`;
  const website = `${site.url}/#website`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": website,
        url: site.url,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": person },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: seo.homeTitle,
        isPartOf: { "@id": website },
        mainEntity: { "@id": person },
      },
      {
        "@type": "Person",
        "@id": person,
        name: site.name,
        url: site.url,
        jobTitle: site.role,
        description: site.description,
        image: `${site.url}${about.portrait.src}`,
        email: `mailto:${contact.email}`,
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        knowsAbout: about.skills.flatMap((group) => group.items),
        sameAs: [contact.linkedin.href, contact.github.href],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any text in the data from closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
