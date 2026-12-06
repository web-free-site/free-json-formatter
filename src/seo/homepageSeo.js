import { SITE } from "../site.js";

export const HOMEPAGE_H1 =
  "Free JSON Formatter — Format, Validate & Minify JSON Online";

export const HOMEPAGE_TITLE =
  "Free JSON Formatter — Format, Validate & Minify JSON Online | No Sign-Up";

export const HOMEPAGE_DESCRIPTION =
  "Format and beautify JSON, validate syntax and JSON Schema, explore a tree view, upload files, and download results. Runs in your browser—free, no account.";

export const HOMEPAGE_FAQ = [
  {
    q: "Is Free JSON Formatter really free?",
    a: "Yes. There is no subscription and no account required. The editor, formatting, and validation run entirely in your browser.",
  },
  {
    q: "Does my JSON get uploaded to a server?",
    a: "No. Your document stays on your device while you edit. Nothing is sent to our servers unless you choose to fetch JSON from a URL you enter or use optional peer-to-peer sharing.",
  },
  {
    q: "Can I validate JSON against a schema?",
    a: "Yes. Turn on Validate in the sidebar, optionally allow comments, and pick a JSON Schema from the catalog or paste a schema URL. Monaco underlines syntax and schema issues in the editor.",
  },
  {
    q: "How do I explore JSON as a tree?",
    a: "Open the Plugins panel in the editor tabs and choose Tree Viewer. It loads a separate tree UI over your current JSON so you can expand and collapse nodes without leaving the page.",
  },
  {
    q: "Can I minify or compact JSON for production?",
    a: "Paste minified or messy JSON and click Format to beautify it with your chosen tab size and spacing. For a smaller payload, adjust formatting options (such as tab size) and format again, then copy or download. See our minify guide for a step-by-step workflow.",
  },
];

/** Structured body sections (no h1). Shared by React UI and static HTML prerender. */
export const HOMEPAGE_SECTIONS = [
  {
    paragraphs: [
      "Free JSON Formatter is a browser-based editor for working with JSON from APIs, config files, logs, and webhooks. Paste text, upload a file, or load from a URL when the host allows CORS, then format, validate, and export the result without creating an account.",
    ],
  },
  {
    heading: "What this tool does",
    paragraphs: [
      "Everything below runs client-side using the Monaco editor—the same core many IDEs use for JSON—so you get syntax highlighting, folding, and reliable formatting on large documents.",
    ],
    list: {
      type: "ul",
      items: [
        "Beautify and format JSON with one click, including format-on-paste and format-on-type.",
        "Validate JSON syntax and optional JSON Schema, with inline error markers when validation is enabled.",
        "Adjust tab size, spaces versus tabs, and trim-whitespace options from the sidebar.",
        "Collapse and expand all folds in the editor, or use the Tree Viewer plugin for a dedicated tree UI.",
        "Search inside the document, copy to the clipboard, download a .json file, and upload local files.",
        "Optional plugins to transform JSON with JavaScript or generate types from sample data.",
        "Optional peer-to-peer sharing via WebRTC when you explicitly open the share dialog—never by default.",
      ],
    },
  },
  {
    heading: "How to use it in five steps",
    list: {
      type: "ol",
      items: [
        "Paste JSON into the editor, upload a file from the toolbar, or enter a JSON URL if the server permits cross-origin requests.",
        "Click the central Format button (or rely on format-on-paste) to beautify the document using your sidebar formatting settings.",
        "Enable Validate under JSON Options to catch syntax problems; pick a schema from the catalog or provide a schema URL for structure checks.",
        "Use the floating action menu to copy, collapse or expand folds, or clear the editor; download from the Share menu when you are done.",
        "Open Plugins when you need a tree view, a transform, or generated types—pin a plugin tab if you use it often.",
      ],
    },
  },
  {
    heading: "Common JSON errors and how to fix them",
    paragraphs: [
      "Most invalid JSON comes from small syntax mistakes. Turn validation on and look for red underlines in Monaco—they point to the line where parsing stopped.",
    ],
    list: {
      type: "ul",
      items: [
        "Unexpected token: often a trailing comma, a missing comma between properties, single-quoted strings, or JavaScript comments when comments are disabled. Remove the extra comma or switch on Allow Comments only when you intend to use JSONC-style input.",
        "Unexpected end of JSON input: usually truncated copy-paste or an unclosed bracket or brace. Match every { } and [ ] and ensure strings close with double quotes.",
        "Unexpected string in JSON at position: frequently an unescaped newline or quote inside a string. Escape inner quotes with a backslash or move multiline text to a proper string value.",
        "Schema validation errors: the syntax is valid but a property is missing or the wrong type. Compare against your schema or relax the schema version until the payload matches.",
      ],
    },
    paragraphsAfter: [
      "For a focused walkthrough on the “unexpected token” message, read ",
      {
        type: "link",
        href: "/how-to-fix-unexpected-token-in-json",
        text: "How to fix an unexpected token in JSON",
      },
      ".",
    ],
  },
  {
    heading: "Tips for cleaner JSON",
    list: {
      type: "ul",
      items: [
        "Keep a formatted copy in source control and generate compact files in your build when possible; our ",
        {
          type: "inlineLink",
          href: "/how-to-minify-json",
          text: "how to minify JSON",
        },
        " guide walks through that workflow in the browser.",
        "Use schema validation early when integrating APIs so mismatches show up before deployment.",
        "Large payloads can take a moment to format because Monaco is thorough; collapse folds or the tree plugin helps navigation.",
        "After the first visit, the app can work offline as a progressive web app, but fetching external JSON or schemas still needs network access.",
      ],
    },
  },
  {
    heading: "Privacy and where your data goes",
    paragraphs: [
      "Processing happens in your browser tab. We do not operate a user database for pasted JSON, and routine formatting does not upload your document to our servers. Loading a JSON or schema URL contacts whichever host you specify. Peer sharing uses WebRTC only when you start a share session. Analytics and ads on the page may use their own cookies; see the site Privacy page for details.",
    ],
  },
  {
    heading: "Guides and more free tools",
    paragraphs: [
      "Explore step-by-step articles on this site, including ",
      {
        type: "link",
        href: "/how-to-fix-unexpected-token-in-json",
        text: "How to fix an unexpected token in JSON",
      },
      ", ",
      {
        type: "link",
        href: "/how-to-convert-json-to-csv-for-excel",
        text: "How to convert JSON to CSV for Excel",
      },
      ", and ",
      {
        type: "link",
        href: "/how-to-minify-json",
        text: "How to minify JSON",
      },
      `. Browse the full collection of in-browser utilities on `,
      {
        type: "link",
        href: `${SITE.hubUrl}/?ref=json-formatter`,
        text: "web-free.site",
      },
      ".",
    ],
  },
];

export function buildHomepageSeoPage() {
  return {
    path: "/",
    locale: "en",
    title: HOMEPAGE_TITLE,
    description: HOMEPAGE_DESCRIPTION,
    h1: HOMEPAGE_H1,
    keywords:
      "free json formatter, json beautifier, json validator, minify json online, json tree viewer",
    sections: HOMEPAGE_SECTIONS,
    faq: HOMEPAGE_FAQ,
    tool: true,
  };
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInline(nodes) {
  if (typeof nodes === "string") {
    return escapeHtml(nodes);
  }
  if (!Array.isArray(nodes)) {
    return renderInlinePart(nodes);
  }
  return nodes.map((part) => renderInlinePart(part)).join("");
}

function renderInlinePart(part) {
  if (typeof part === "string") {
    return escapeHtml(part);
  }
  if (part?.type === "link" || part?.type === "inlineLink") {
    return `<a href="${escapeHtml(part.href)}">${escapeHtml(part.text)}</a>`;
  }
  return "";
}

/** HTML fragment for static prerender (no outer section, no h1). */
export function renderHomepageSeoHtml() {
  const chunks = [];

  for (const section of HOMEPAGE_SECTIONS) {
    if (section.heading) {
      chunks.push(`<h2>${escapeHtml(section.heading)}</h2>`);
    }
    section.paragraphs?.forEach((p) => {
      chunks.push(`<p>${renderInline(p)}</p>`);
    });
    if (section.list) {
      const tag = section.list.type === "ol" ? "ol" : "ul";
      const lis = section.list.items
        .map((item) => {
          if (typeof item === "string") {
            return `<li>${escapeHtml(item)}</li>`;
          }
          return `<li>${renderInline(item)}</li>`;
        })
        .join("");
      chunks.push(`<${tag}>${lis}</${tag}>`);
    }
    if (section.paragraphsAfter) {
      chunks.push(`<p>${renderInline(section.paragraphsAfter)}</p>`);
    }
  }

  chunks.push("<h2>Frequently asked questions</h2>");
  for (const item of HOMEPAGE_FAQ) {
    chunks.push(
      `<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`,
    );
  }

  return chunks.join("\n");
}

export function buildHomepageJsonLd(host = SITE.canonicalHost) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Free JSON Formatter",
        url: `${host}/`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: HOMEPAGE_DESCRIPTION,
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        mainEntity: HOMEPAGE_FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}