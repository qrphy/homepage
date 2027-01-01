import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("project sections are rendered directly and the layout uses only Inter", async () => {
  const projects = await read("src/content/projects.ts");
  const page = await read("src/app/work/[slug]/page.tsx");
  const layout = await read("src/app/layout.tsx");
  const styles = await read("src/app/globals.css");

  assert.doesNotMatch(projects, /category:|title: "(?:The product|The idea|The archive|Engineering focus)"/);
  assert.match(page, /project\.sections\.map/);
  assert.doesNotMatch(page, /project\.sections\.filter/);
  assert.match(layout, /const inter = Inter/);
  assert.doesNotMatch(layout, /Geist_Mono|geistSans|geistMono/);
  assert.match(styles, /--font-inter/);
  assert.doesNotMatch(styles, /--font-geist|--color-border|\.work-card|\.project-tabs|\.preview-wakesay/);
});

test("WakeSay reflects the couples-focused direction and uses an app icon", async () => {
  const source = await read("src/content/projects.ts");
  const wakesay = source.slice(source.indexOf('slug: "wakesay"'), source.indexOf('slug: "museum-of-my-mind"'));
  assert.match(wakesay, /name: "WakeSay"/);
  assert.match(wakesay, /for couples/);
  assert.match(wakesay, /real voice recordings/);
  assert.match(wakesay, /not a released feature set/);
  assert.match(wakesay, /image: "\/work\/wakesay-icon.png"/);
  assert.doesNotMatch(wakesay, /WakeSay AI|"AI voice"|\/work\/wakesay.png/);
  const icon = await readFile(new URL("../public/work/wakesay-icon.png", import.meta.url));
  assert.equal(icon.subarray(1, 4).toString(), "PNG");
});

test("homepage states the positioning and production proof", async () => {
  const source = await read("src/app/page.tsx");

  assert.match(source, /Furkan Titiz \| AI Engineer/);
  assert.match(source, /Co-Founder & Lead Developer/);
  assert.match(source, /Stylefinden/);

  assert.match(source, /id="writing-heading">Writing/);
  assert.match(source, /href="\/ai-workflow">My agentic engineering system/);
  assert.match(source, /className="project-index-name"/);
  assert.match(source, /src="\/profile.jpg"/);
});

test("system page documents operating loops, infrastructure, and control", async () => {
  const source = await read("src/app/ai-workflow/page.tsx");

  for (const node of [
    "Intent",
    "Vault Memory",
    "Main Agent",
    "Agents",
    "Skills",
    "Tools + APIs",
    "Verification",
    "Production",
  ]) {
    assert.match(source, new RegExp(`label: "${node.replace("+", "\\+")}"`));
  }

  for (const loop of [
    "Feature Development",
    "Content Operations",
    "Production Maintenance",
    "Memory Continuity",
  ]) {
    assert.match(source, new RegExp(loop));
  }

  for (const service of [
    "Sanity",
    "Supabase",
    "Resend",
    "Vercel",
    "Google Analytics",
  ]) {
    assert.match(source, new RegExp(service));
  }

  assert.match(source, /Stylefinden/);
  assert.match(source, /production decision/);
  assert.match(source, /Context before action/);
  assert.match(source, /One agent, start to finish/);
  assert.doesNotMatch(source, /Specialized roles plan|Agents bring roles such as planning/);
  assert.match(source, /Evidence before release/);
  assert.doesNotMatch(source, /PracticeExplorer/);
  assert.match(source, />\s*Connected Infrastructure\s*</);
  assert.match(source, />\s*Control Model\s*</);
});

test("Visual Plate shows real screens and describes the current app", async () => {
  const source = await read("src/content/projects.ts");
  const start = source.indexOf('slug: "visual-plate"');
  const visualPlate = source.slice(start, source.indexOf('slug: "wakesay"'));

  for (const feature of [/possible allergens/, /estimated nutrition/, /folders/, /iPhone Duo/]) {
    assert.match(visualPlate, feature);
  }
  for (const name of ["scan", "results", "dish"]) {
    assert.match(visualPlate, new RegExp(`/work/visual-plate-${name}\\.jpg`));
    const image = await readFile(new URL(`../public/work/visual-plate-${name}.jpg`, import.meta.url));
    assert.equal(image.readUInt16BE(0), 0xffd8);
  }
  assert.match(visualPlate, /https:\/\/visualplate\.app\/credits\//);
});

test("system page credits the sources it draws on", async () => {
  const source = await read("src/app/ai-workflow/page.tsx");

  assert.match(source, />\s*Sources and influences\s*</);
  for (const url of [
    "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
    "https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them",
    "https://cognition.com/blog/multi-agents-working",
    "https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine",
    "https://github.com/obra/superpowers",
  ]) {
    assert.ok(source.includes(url), `missing source: ${url}`);
  }
});

test("graph text follows the light and dark theme colors", async () => {
  const graph = await read("src/app/ai-workflow/graph.tsx");

  assert.doesNotMatch(graph, /(text|border)-gray-\d+/);
  assert.match(graph, /className="graph-detail-title /);
});

test("uncertainty article is linked and keeps its allergen claims careful", async () => {
  const article = await read("src/app/designing-for-uncertainty/page.tsx");
  const home = await read("src/app/page.tsx");
  const project = await read("src/app/work/[slug]/page.tsx");
  const sitemap = await read("src/app/sitemap.ts");

  const link = /href="\/designing-for-uncertainty">Designing for what the model doesn’t know/;
  assert.match(home, link);
  assert.match(project, link);
  assert.match(sitemap, /\/designing-for-uncertainty`/);

  assert.match(article, /Allergen information not available/);
  assert.match(article, /cross-contact is unknown/);
  assert.match(article, /What is still unsolved/);
  assert.doesNotMatch(article, /safe for (?:people|anyone|users)|allergy-safe/i);
});

test("homepage writing shows dates with the newest article first", async () => {
  const home = await read("src/app/page.tsx");
  const article = await read("src/app/designing-for-uncertainty/page.tsx");

  const dates = [...home.matchAll(/<\/Link><time dateTime="(\d{4}-\d{2})">/g)].map((match) => match[1]);
  assert.deepEqual(dates, ["2026-12", "2026-07"]);
  assert.match(article, /<time dateTime="2026-12">December 2026<\/time>/);
});

test("links carry no arrow icons", async () => {
  for (const file of [
    "src/app/page.tsx",
    "src/app/ai-workflow/page.tsx",
    "src/app/designing-for-uncertainty/page.tsx",
    "src/app/work/[slug]/page.tsx",
  ]) {
    assert.doesNotMatch(await read(file), /[\u2190-\u21ff]/, `arrow in ${file}`);
  }
});

test("homepage projects show their real icons and dim while another is hovered", async () => {
  const projects = await read("src/content/projects.ts");
  const page = await read("src/app/page.tsx");
  const styles = await read("src/app/globals.css");

  const icons = [...projects.matchAll(/^    icon: (.+),$/gm)].map((match) => match[1]);
  assert.deepEqual(icons, [
    '"/work/stylefinden-icon.png"',
    '"/work/visualplate-chef.png"',
    '"/work/wakesay-icon.png"',
    '"/work/museum-icon.png"',
  ]);
  for (const icon of icons) {
    const image = await readFile(new URL(`../public${JSON.parse(icon)}`, import.meta.url));
    assert.equal(image.subarray(1, 4).toString(), "PNG");
  }
  assert.match(page, /className="project-index-icon" src=\{project\.icon\} alt=""/);
  assert.match(styles, /@media \(hover: hover\) \{\s*\.project-index:has\(a:hover\) a:not\(:hover\) \{ opacity: /);
});

test("system page shows when it was last updated", async () => {
  const page = await read("src/app/ai-workflow/page.tsx");
  const sitemap = await read("src/app/sitemap.ts");

  assert.match(page, /Updated <time dateTime="2026-12">December 2026<\/time>/);
  assert.match(sitemap, /\/ai-workflow`,\s*lastModified: new Date\("2026-12-31/);
});

test("metadata reflects AI engineering and multi-agent development", async () => {
  const source = await read("src/app/layout.tsx");

  assert.match(source, /AI Engineer/);
  assert.match(source, /AI Agents/);
  assert.doesNotMatch(source, /multi-agent/i);
  assert.match(source, /Stylefinden/);
});
