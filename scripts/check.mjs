// Static checks on the built site. Run: npm run check  (after npm run build)
// Fails with exit code 1 if anything is wrong, so a deploy can be stopped.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const problems = [];
const ok = (cond, msg) => { if (!cond) problems.push(msg); };
const read = (p) => readFileSync(p, "utf8");

// 1. Every public asset referenced in source exists.
const srcFiles = [];
(function walk(dir) { for (const f of readdirSync(dir)) { const p = join(dir, f); statSync(p).isDirectory() ? walk(p) : srcFiles.push(p); } })("src");
const src = srcFiles.map(read).join("\n") + read("index.html") + read("src/index.css");
for (const m of src.matchAll(/["'`](\/(?:team\/|fonts\/|)[\w.-]+\.(?:webp|png|svg|jpg|jpeg|woff2))["'`]/g)) {
  ok(existsSync(join("public", m[1])), `missing public file referenced in source: ${m[1]}`);
}
for (const m of read("index.html").matchAll(/https:\/\/medsensei\.co\/([\w.-]+\.(?:png|svg|jpg|webp))/g)) {
  ok(existsSync(join("public", m[1])), `index.html points at https://medsensei.co/${m[1]} but public/${m[1]} is missing`);
}

// 2. Every internal link in source has a route.
const routes = [...read("src/App.jsx").matchAll(/path="([^"]+)"/g)].map((m) => m[1]);
const slugs = [...read("src/pages/Article.jsx").matchAll(/^\s*"([\w-]+)": \{/gm)].map((m) => m[1]);
for (const m of src.matchAll(/(?:to|href)=["'](\/[^"'#?]*)/g)) {
  const path = m[1];
  if (/\.\w+$/.test(path)) continue; // a file, not a page
  const hit = routes.includes(path) || (path.startsWith("/resources/") && slugs.includes(path.slice(11)));
  ok(hit, `link to ${path} has no route`);
}
for (const m of src.matchAll(/slug: "([\w-]+)"/g)) ok(slugs.includes(m[1]), `Resources lists slug ${m[1]} but Article.jsx has no content for it`);

// 3. Team and testimonial photos exist.
for (const m of read("src/data/team.js").matchAll(/img: "([^"]+)"/g)) ok(existsSync(join("public", m[1])), `team photo missing: ${m[1]}`);

// 4. Sign-up forms are Google Form links.
for (const m of read("src/config.js").matchAll(/url: "([^"]+)"/g)) ok(/^https:\/\/docs\.google\.com\/forms\//.test(m[1]), `sign-up url is not a Google Form: ${m[1]}`);

// 5. robots.txt must not block the site.
ok(!/Disallow:\s*\/\s*$/m.test(read("public/robots.txt")), "public/robots.txt blocks the whole site (Disallow: /)");

// 6. Built output, if present: a page per route and the sitemap.
if (existsSync("dist/index.html")) {
  for (const r of routes.filter((r) => r !== "/" && !r.includes(":") && r !== "*")) ok(existsSync(join("dist", r, "index.html")), `dist is missing ${r}/index.html (run npm run build)`);
  ok(existsSync("dist/sitemap.xml"), "dist/sitemap.xml missing");
  ok(!existsSync("dist/CNAME") || read("dist/CNAME").trim() === "medsensei.co", "dist/CNAME is not medsensei.co");
}

if (problems.length) { console.error("CHECK FAILED\n- " + problems.join("\n- ")); process.exit(1); }
console.log("check passed: assets, links, photos, forms, robots, built pages");
