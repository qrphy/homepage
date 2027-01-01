import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteIdentity from "@/components/SiteIdentity";

const url = "https://www.furkantitiz.dev/designing-for-uncertainty";
const title = "Designing for what the model doesn’t know";
const description =
  "How Visual Plate, an AI-assisted iPhone app, handles missing and uncertain food information with catalog lookups, plain rules, and careful wording.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title: `${title} | Furkan Titiz`,
    description,
    url,
    type: "article",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Furkan Titiz, AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Furkan Titiz`,
    description,
    images: ["/opengraph-image"],
  },
};

export default function DesigningForUncertaintyPage() {
  return (
    <main className="portfolio-shell project-article">
      <SiteIdentity />
      <article>
        <header className="article-intro">
          <h1>{title}</h1>
          <p className="article-updated"><time dateTime="2027-01">January 2027</time></p>
          <p>How Visual Plate handles missing and uncertain information about food.</p>
        </header>
        <div className="article-body">
          <section>
            <p><Link href="/work/visual-plate">Visual Plate</Link> is an iPhone app I designed and built for travelers. You photograph a menu you can’t read, and it shows what the dishes look like, what usually goes into them, and which allergens they may contain.</p>
            <p>Language models are good at this kind of work. They are also good at sounding certain. On most screens a confident mistake is an annoyance. On a menu, someone might eat it.</p>
            <p>So the question I kept returning to was not how to get better answers from the model. It was what the product should do when an answer is missing, incomplete, or wrong.</p>
          </section>

          <section>
            <h2>Look it up before asking the model</h2>
            <p>Text recognition runs on the phone. A model then works out which lines are dishes, and the server looks for them in a catalog of 1,000 dishes, desserts, and drinks that I built from published sources.</p>
            <p>If a dish is already on record, the app uses that entry. The model writes a new one only when nothing is found. This is faster and cheaper, but the main reason is consistency: a dish I have already checked should not be described differently each time someone scans it.</p>
          </section>

          <section>
            <h2>An empty list is not a safe list</h2>
            <p>Sometimes there is no allergen information for a dish. The easy mistake is to show an empty section, because a hungry person reads that as “nothing to worry about.”</p>
            <p>In Visual Plate, an empty list means no data. The dish page says “Allergen information not available.” When allergens are listed, they appear under “Possible allergens,” with a note that they are based on typical ingredients and that recipes vary.</p>
            <figure className="article-figure figure-dish-allergens">
              <Image src="/work/visual-plate-dish.jpg" alt="Visual Plate dish page for oyakodon, listing gluten, eggs, fish, and soy under Possible allergens, with the note “Based on typical ingredients. Recipes vary.”" width={720} height={1565} sizes="(max-width: 700px) 90vw, 640px" />
              <figcaption>Detail from an App Store screenshot · <a className="inline-link" href="https://visualplate.app/credits/" target="_blank" rel="noopener noreferrer">Dish photo credits</a></figcaption>
            </figure>
            <p>I also wrote a test for the wording. It fails if the app’s allergen text ever includes “safe,” “allergen-free,” or “contains no.” I won’t remember this rule every time I edit a sentence. The test will.</p>
          </section>

          <section>
            <h2>Let plain rules check the model</h2>
            <p>The model sometimes names an ingredient and forgets its allergen. It might list mussels and leave out mollusks.</p>
            <p>A second prompt would be one more thing that could be wrong, so I used ordinary code. If the ingredients include mussels, the server adds mollusks. Curry powder adds celery and mustard as possible allergens. The rules also know a few exceptions: an oyster mushroom is not an oyster.</p>
            <p>Diet labels work the other way around. If the model calls a dish vegetarian but its own description mentions meat, the server removes the label. It does the same when the model was unsure what the dish was.</p>
            <p>Both rules come from the same idea. A wrong “vegetarian” can hurt someone. A missing one can’t. When the two kinds of mistake are not equal, the code should lean toward the one that does less harm.</p>
            <p>The rules run again when a saved dish is sent to the phone. When I expanded the list from nine allergens to the fourteen that must be declared in the EU, older results gained the missing warnings without being rewritten.</p>
          </section>

          <section>
            <h2>What is still unsolved</h2>
            <p>Visual Plate knows how a dish is usually made. It does not know what happened in the kitchen tonight. That is why the dish page tells people that cross-contact is unknown and asks them to confirm with the restaurant.</p>
            <p>There is a smaller gap too. My data separates allergens a dish normally contains from those it might contain. The app lists the first group before the second, but it doesn’t yet label the difference. The information exists, and the interface should say it.</p>
          </section>

          <section>
            <h2>What I took from it</h2>
            <p>I started by thinking of uncertainty as a model problem. Most of the work turned out to be product work: deciding what an empty field means, which mistakes matter more, and which words the app is never allowed to use.</p>
            <p>A better model will make fewer mistakes. It still won’t know when to say “we don’t have this information” unless the product gives it a way to.</p>
          </section>
        </div>
      </article>
      <footer className="article-footer"><Link href="/">All writing</Link><Link href="/work/visual-plate">Visual Plate</Link></footer>
    </main>
  );
}
