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

  assert.match(source, /Furkan Titiz \| Software Engineer/);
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
    "Orchestrator",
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
  assert.match(source, /Specialized work/);
  assert.match(source, /Evidence before release/);
  assert.doesNotMatch(source, /PracticeExplorer/);
  assert.match(source, />\s*Connected Infrastructure\s*</);
  assert.match(source, />\s*Control Model\s*</);
});

test("metadata reflects software engineering and multi-agent development", async () => {
  const source = await read("src/app/layout.tsx");

  assert.match(source, /Software Engineer/);
  assert.match(source, /Multi-Agent Development Workflows/);
  assert.match(source, /Stylefinden/);
});
