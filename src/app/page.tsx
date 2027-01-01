import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content/projects";

// Co-Founder & Lead Developer is the Stylefinden role.

const siteUrl = "https://www.furkantitiz.dev";
const personId = `${siteUrl}/#person`;
const siteDescription =
  "AI engineer designing agentic systems and using them to ship web and iOS apps, with project memory, reusable skills, and independent code verification.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Furkan Titiz",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      jobTitle: "AI Engineer",
      description: siteDescription,
      sameAs: [
        "https://www.linkedin.com/in/furkan-titiz/",
        "https://github.com/qrphy",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Stylefinden",
        url: "https://stylefinden.com",
      },
      knowsAbout: [
        "Agentic AI systems",
        "AI engineering",
        "Full-stack software development",
        "Next.js",
        "Sanity",
        "Supabase",
        "API-connected workflows",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: "Furkan Titiz | AI Engineer",
      description: siteDescription,
      mainEntity: { "@id": personId },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Furkan Titiz",
      description: siteDescription,
      publisher: { "@id": personId },
    },
  ],
};

export default function Home() {
  return (
    <main className="portfolio-shell personal-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="personal-intro">
        <Image className="profile-avatar" src="/profile.jpg" alt="Furkan Titiz" width={64} height={64} priority />
        <h1>Furkan Titiz</h1>
        <p>I’m an AI engineer. I design agentic systems <span className="personal-intro-tail">and use them to ship products.</span></p>
        <nav className="personal-links" aria-label="Contact, profiles, and CV">
          <a href="mailto:furkan@furkantitiz.dev" aria-label="Email">
            <svg className="social-icon social-mail-icon" width="19" height="16" viewBox="0 0 28 24" aria-hidden="true">
              <defs><mask id="email-logo-mask"><rect y="1" width="28" height="22" rx="3" fill="white" /><path d="m3 6 11 8 11-8" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></mask></defs>
              <rect width="28" height="24" fill="currentColor" mask="url(#email-logo-mask)" />
            </svg>
          </a>
          <a href="https://github.com/qrphy" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Image className="social-icon social-brand-icon" src="/social/github.svg" alt="" width={16} height={16} />
          </a>
          <a href="https://www.linkedin.com/in/furkan-titiz/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <span className="social-icon linkedin-icon" aria-hidden="true"><Image className="social-brand-icon" src="/social/linkedin.png" alt="" width={840} height={779} /></span>
          </a>
          <a className="font-semibold" href="/Furkan-Titiz-CV.pdf">CV</a>
        </nav>
      </header>

      <section className="personal-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading">Writing</h2>
        <ul className="personal-list writing-list">
          <li><Link href="/designing-for-uncertainty">Designing for what the model doesn’t know</Link><time dateTime="2026-12">Dec 2026</time></li>
          <li><Link href="/ai-workflow">My agentic engineering system</Link><time dateTime="2026-07">Jul 2026</time></li>
        </ul>
      </section>

      <section className="personal-section" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <ul className="personal-list project-index">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <Image className="project-index-icon" src={project.icon} alt="" width={22} height={22} />
                <span className="project-index-text"><span className="project-index-name">{project.name}</span>{" "}<span className="project-index-description">{project.summary}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
