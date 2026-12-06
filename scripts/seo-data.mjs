import { pathToFileURL } from "node:url";
import path from "node:path";

export const HOST = "https://free-json-formatter.web-free.site";

const homepageModuleUrl = pathToFileURL(
  path.resolve("src/seo/homepageSeo.js"),
).href;
const { buildHomepageSeoPage, renderHomepageSeoHtml } = await import(
  homepageModuleUrl
);
const homepage = buildHomepageSeoPage();

export const PRERENDER_PAGES = [
  {
    path: "/",
    locale: homepage.locale,
    title: homepage.title,
    description: homepage.description,
    keywords: homepage.keywords,
    h1: homepage.h1,
    snippet: renderHomepageSeoHtml(),
  },
  {
    path: "/fr/",
    locale: "fr",
    title: "Formateur JSON gratuit — Embellir et valider en ligne | Sans inscription",
    description:
      "Formatez du JSON, validez la syntaxe et les schémas, éditez avec Monaco. 100 % dans le navigateur, gratuit.",
    h1: "Formateur et validateur JSON gratuit",
    snippet:
      "<p>Collez du JSON et formatez-le instantanément dans votre navigateur. Aucune inscription.</p>",
  },
  {
    path: "/json-beautifier-no-signup",
    locale: "en",
    title: "JSON Beautifier Online — No Sign-Up | Free JSON Formatter",
    description:
      "Beautify minified JSON for free in your browser. No account, instant formatting and download.",
    h1: "JSON beautifier with no sign-up",
    snippet: "<p>Prettify minified JSON privately in your browser.</p>",
  },
  {
    path: "/json-validator-browser",
    locale: "en",
    title: "JSON Validator in the Browser — Free Schema Check",
    description:
      "Validate JSON syntax and optional JSON Schema in the browser. Free, private, no upload.",
    h1: "Browser-based JSON validator",
    snippet: "<p>See syntax and schema errors inline with Monaco validation.</p>",
  },
  {
    path: "/privacy",
    locale: "en",
    title: "Privacy — Free JSON Formatter",
    description: "Privacy policy for Free JSON Formatter on web-free.site.",
    h1: "Privacy",
    snippet:
      "<p>JSON you edit stays in your browser unless you download it. Ad networks may use cookies.</p>",
  },
  {
    path: "/terms",
    locale: "en",
    title: "Terms — Free JSON Formatter",
    description: "Terms of use for Free JSON Formatter.",
    h1: "Terms of use",
    snippet: "<p>This tool is provided as-is. You are responsible for data you paste.</p>",
  },
  {
    path: "/about",
    locale: "en",
    title: "About — Free JSON Formatter",
    description: "About Free JSON Formatter and upstream JSON Crew (MIT).",
    h1: "About",
    snippet:
      "<p>Based on JSON Crew (MIT) by Agney Menon. Part of the web-free.site free tools collection.</p>",
  },
  {
    path: "/contact",
    locale: "en",
    title: "Contact — Free JSON Formatter",
    description: "Contact for Free JSON Formatter support.",
    h1: "Contact",
    snippet: "<p>Email gentil@quevvy.com for support or corrections.</p>",
  },
];

export const SITEMAP_PATHS = [
  "/how-to-fix-unexpected-token-in-json",
  "/how-to-convert-json-to-csv-for-excel",
  "/how-to-minify-json",
  "/",
  "/fr/",
  "/json-beautifier-no-signup",
  "/json-validator-browser",
  "/privacy",
  "/terms",
  "/about",
  "/contact",
];