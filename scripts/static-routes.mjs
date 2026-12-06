// After `vite build`, write one HTML file per route so GitHub Pages serves
// real pages (status 200, right title and description) instead of 404.html.
// Also writes sitemap.xml. Run with: node scripts/static-routes.mjs [outDir] [siteUrl]
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] || "dist";
const site = (process.argv[3] || "https://medsensei.co").replace(/\/$/, "");

const DEFAULT_DESC =
  "Free 1:1 mentorship for pre-med students: application guidance, essay editing, MCAT strategy, and interview prep from current med students.";

const ROUTES = [
  { path: "/", title: "MedSensei | Free Med School App Support", desc: DEFAULT_DESC },
  { path: "/process", title: "How It Works | MedSensei", desc: "How MedSensei works: get matched with a Sensei, build your school list and essays, prepare for interviews. Free, step by step." },
  { path: "/signup", title: "Sign Up | MedSensei", desc: "Sign up for free application guidance or MCAT support, or apply to become a Sensei." },
  { path: "/team", title: "Meet the Team | MedSensei", desc: "The Senseis behind MedSensei: current medical students who have been through the application cycle and want to help you get in." },
  { path: "/resources", title: "Resources | MedSensei", desc: "Articles and guides from MedSensei on applications, essays and MCAT study plans." },
  { path: "/resources/big-picture-tips", title: "Three Big-Picture Tips for Medical School Applications | MedSensei", desc: "Center your application on genuine interests, tell a coherent story, and prioritize depth over volume." },
  { path: "/resources/common-essay-mistakes", title: "Three Common Mistakes Applicants Make on Medical School Essays | MedSensei", desc: "Grammar errors, telling instead of showing, and overcomplicated language: how to avoid the three most common essay mistakes." },
  { path: "/resources/3-month-mcat-plan", title: "MedSensei 3-Month MCAT Study Plan | MedSensei", desc: "A structured, practice-driven 12-week MCAT roadmap for content mastery, skills, and exam alignment." },
  { path: "/faq", title: "FAQ | MedSensei", desc: "Answers to common questions about MedSensei's free medical school application mentorship." },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const template = readFileSync(join(outDir, "index.html"), "utf8");

for (const r of ROUTES) {
  const url = site + (r.path === "/" ? "/" : r.path);
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(r.desc)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(r.desc)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  if (r.path === "/") {
    writeFileSync(join(outDir, "index.html"), html);
  } else {
    const dir = join(outDir, r.path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }
}

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ROUTES.map((r) => `  <url><loc>${site}${r.path === "/" ? "/" : r.path}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
writeFileSync(join(outDir, "sitemap.xml"), sitemap);
console.log(`static routes: ${ROUTES.length} pages + sitemap.xml written to ${outDir}`);
