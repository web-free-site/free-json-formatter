import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { HOST, PRERENDER_PAGES } from "./seo-data.mjs";

const dist = path.resolve("dist");
const baseHtml = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const homepageModuleUrl = pathToFileURL(
  path.resolve("src/seo/homepageSeo.js"),
).href;
const homepageSeo = await import(homepageModuleUrl);

function jsonLdFor(page) {
  if (page.path === "/") {
    return JSON.stringify(homepageSeo.buildHomepageJsonLd(HOST));
  }
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Free JSON Formatter",
        url: `${HOST}${page.path === "/" ? "/" : page.path}`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: page.description,
        inLanguage: page.locale,
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is Free JSON Formatter free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Formatting runs in your browser with no account.",
            },
          },
        ],
      },
    ],
  });
}

function buildPage(page) {
  const url = HOST + (page.path === "/" ? "/" : page.path);
  let html = baseHtml;
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${page.locale}"`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${page.description}" />`,
  );
  if (page.path === "/" && page.keywords) {
    if (html.includes('name="keywords"')) {
      html = html.replace(
        /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
        `<meta name="keywords" content="${page.keywords}" />`,
      );
    } else {
      html = html.replace(
        /<meta name="description"[^>]*\/?>/,
        (match) =>
          `${match}\n    <meta name="keywords" content="${page.keywords}" />`,
      );
    }
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${page.title}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${page.description}" />`,
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${jsonLdFor(page)}</script>`,
  );

  const snippet =
    page.path === "/"
      ? homepageSeo.renderHomepageSeoHtml()
      : page.snippet;
  const seoBlock = `<section id="seo-prerender" class="seo-prerender"><h1>${page.h1}</h1>${snippet}</section>`;
  if (html.includes('id="seo-prerender"')) {
    html = html.replace(
      /<section id="seo-prerender"[\s\S]*?<\/section>/,
      seoBlock,
    );
  } else {
    html = html.replace('<div id="root"></div>', `${seoBlock}<div id="root"></div>`);
  }

  return html;
}

for (const page of PRERENDER_PAGES) {
  const dir = path.join(dist, page.path.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), buildPage(page));
}

const frOnly = path.join(dist, "fr", "index.html");
if (fs.existsSync(frOnly)) {
  fs.writeFileSync(
    path.join(dist, "fr.html"),
    fs.readFileSync(frOnly, "utf8"),
  );
}

function verifyHomepageSeo() {
  const homePath = path.join(dist, "index.html");
  const html = fs.readFileSync(homePath, "utf8");
  const h1Matches = html.match(/<h1\b/gi) || [];
  if (h1Matches.length !== 1) {
    throw new Error(
      `Homepage must have exactly 1 <h1>, found ${h1Matches.length}`,
    );
  }

  const ldMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  if (!ldMatch) {
    throw new Error("Homepage missing JSON-LD script");
  }
  let parsed;
  try {
    parsed = JSON.parse(ldMatch[1]);
  } catch (err) {
    throw new Error(`Invalid homepage JSON-LD: ${err.message}`);
  }
  const graph = parsed["@graph"] || [];
  const faqPages = graph.filter((n) => n["@type"] === "FAQPage");
  if (faqPages.length !== 1) {
    throw new Error(
      `Expected exactly one FAQPage in JSON-LD, found ${faqPages.length}`,
    );
  }
  if (faqPages[0].mainEntity?.length !== 5) {
    throw new Error(
      `FAQPage must have 5 questions, found ${faqPages[0].mainEntity?.length}`,
    );
  }
  const webApps = graph.filter((n) => n["@type"] === "WebApplication");
  if (webApps.length !== 1) {
    throw new Error(
      `Expected exactly one WebApplication in JSON-LD, found ${webApps.length}`,
    );
  }

  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = text.split(" ").filter(Boolean).length;
  if (wordCount < 900 || wordCount > 1300) {
    console.warn(
      `Homepage visible word count ~${wordCount} (target 900–1200); continuing`,
    );
  }
}

verifyHomepageSeo();
console.log("Prerendered", PRERENDER_PAGES.length, "route shells");