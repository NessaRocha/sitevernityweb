import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(
  join(root, "docs/content/PLANO-EDITORIAL-BLOG-VERNITY-12-ARTIGOS.md"),
  "utf8",
);

const RELATED = {
  1: [2, 6, 12],
  2: [1, 3, 4, 8],
  3: [2, 4, 5],
  4: [3, 5, 12],
  5: [3, 4],
  6: [7, 8, 12],
  7: [6, 8],
  8: [1, 2, 6, 12],
  9: [10, 11, 12],
  10: [9, 11, 12],
  11: [9, 10, 12],
  12: [1, 6, 9, 10],
};

const COMMERCIAL = {
  1: { href: "/sites/", label: "O que um site da Vernity cobre" },
  2: { href: "/sites/", label: "O que um site da Vernity cobre" },
  3: { href: "/contato/", label: "Falar com a Vernity" },
  4: { href: "/como-trabalhamos/", label: "Como trabalhamos" },
  5: { href: "/contato/", label: "Falar com a Vernity" },
  6: { href: "/presenca-no-google/", label: "Presença no Google" },
  7: { href: "/presenca-no-google/", label: "Presença no Google" },
  8: { href: "/sites/", label: "O que um site da Vernity cobre" },
  9: { href: "/automacao/", label: "O que pode ser automatizado" },
  10: { href: "/integracoes/", label: "Ferramentas conectadas" },
  11: { href: "/automacao/", label: "O que pode ser automatizado" },
  12: { href: "/integracoes/", label: "Ferramentas conectadas" },
};

const CTA_HREF = {
  1: "/contato/",
  2: "/contato/",
  3: "/contato/",
  4: "/como-trabalhamos/",
  5: "/contato/",
  6: "/presenca-no-google/",
  7: "/presenca-no-google/",
  8: "/contato/",
  9: "/automacao/",
  10: "/integracoes/",
  11: "/automacao/",
  12: "/contato/",
};

const FEATURED = new Set([1, 6, 9]);
const FEATURED_MAIN = 12;

function meta(block, key) {
  const match = block.match(new RegExp(`\\*\\*${key}:\\*\\*\\s*(.+)`));
  return match ? match[1].trim() : "";
}

function slugFrom(raw) {
  return raw
    .replace(/[`]/g, "")
    .replace(/^\/blog\//, "")
    .replace(/^\/conteudo\//, "")
    .replace(/\/$/, "")
    .trim();
}

function countWords(text) {
  return text
    .replace(/[#*`|]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function flushList(blocks, list) {
  if (!list) return null;
  blocks.push({ type: list.ordered ? "ol" : "ul", items: list.items });
  return null;
}

function parseTable(lines, start) {
  const rows = [];
  let i = start;
  while (i < lines.length && lines[i].startsWith("|")) {
    const cells = lines[i]
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) {
      rows.push(cells);
    }
    i += 1;
  }
  if (rows.length < 2) return { table: null, next: start + 1 };
  return {
    table: { type: "table", headers: rows[0], rows: rows.slice(1) },
    next: i,
  };
}

function parseBody(raw, title) {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let list = null;
  let i = 0;
  let skippedTitle = false;

  while (i < lines.length) {
    const line = lines[i].trimEnd();
    const trimmed = line.trim();

    if (!trimmed) {
      list = flushList(blocks, list);
      i += 1;
      continue;
    }

    if (trimmed.startsWith("**Links internos:**")) {
      list = flushList(blocks, list);
      break;
    }

    if (trimmed.startsWith("|") && trimmed.includes("|")) {
      list = flushList(blocks, list);
      const parsed = parseTable(lines, i);
      if (parsed.table) {
        blocks.push(parsed.table);
        i = parsed.next;
        continue;
      }
    }

    if (trimmed.startsWith("### ")) {
      list = flushList(blocks, list);
      const heading = trimmed.slice(4).trim();
      if (!skippedTitle && heading.replace(/\?$/, "") === title.replace(/\?$/, "")) {
        skippedTitle = true;
        i += 1;
        continue;
      }
      skippedTitle = true;
      blocks.push({ type: "h2", text: heading });
      i += 1;
      continue;
    }

    const ul = trimmed.match(/^[-*] (.+)$/);
    if (ul) {
      if (!list || list.ordered) {
        list = flushList(blocks, list);
        list = { ordered: false, items: [] };
      }
      list.items.push(ul[1].trim());
      i += 1;
      continue;
    }

    const ol = trimmed.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      if (!list || !list.ordered) {
        list = flushList(blocks, list);
        list = { ordered: true, items: [] };
      }
      list.items.push(ol[1].trim());
      i += 1;
      continue;
    }

    list = flushList(blocks, list);
    if (trimmed.startsWith("**CTA:**")) {
      blocks.push({ type: "p", text: trimmed.replace("**CTA:**", "").trim() });
      i += 1;
      continue;
    }
    blocks.push({ type: "p", text: trimmed });
    i += 1;
  }

  flushList(blocks, list);
  return blocks;
}

function firstParagraph(blocks) {
  const para = blocks.find((block) => block.type === "p");
  return para && "text" in para ? para.text : "";
}

function bodyText(blocks) {
  return blocks
    .map((block) => {
      if (block.type === "p" || block.type === "h2") return block.text;
      if (block.type === "ul" || block.type === "ol") return block.items.join(" ");
      if (block.type === "table") {
        return [...block.headers, ...block.rows.flat()].join(" ");
      }
      return "";
    })
    .join(" ");
}

const chunks = source.split(/^# ARTIGO /m).slice(1);
if (chunks.length !== 12) {
  throw new Error(`Expected 12 articles, got ${chunks.length}`);
}

const articles = chunks.map((chunk, index) => {
  const id = index + 1;
  const titleMatch = chunk.match(/^## (.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : `Artigo ${id}`;
  const slug = slugFrom(meta(chunk, "Slug"));
  const bodyStart = chunk.indexOf("\n### ");
  if (bodyStart < 0) throw new Error(`No body for article ${id}`);
  const bodyRaw = chunk.slice(bodyStart);
  const blocks = parseBody(bodyRaw, title);
  const words = countWords(bodyText(blocks));
  const ctaLine = [...bodyRaw.matchAll(/\*\*CTA:\*\*\s*(.+)/g)].pop();

  return {
    id,
    slug,
    title,
    seoTitle: meta(chunk, "Title SEO").replace(/\s*\|\s*Vernity Web$/, ""),
    description: meta(chunk, "Meta description"),
    category: meta(chunk, "Categoria"),
    excerpt: firstParagraph(blocks),
    publishedAt: "2026-09-18",
    readingMinutes: Math.max(1, Math.ceil(words / 180)),
    featured: FEATURED.has(id),
    featuredMain: id === FEATURED_MAIN,
    relatedIds: RELATED[id],
    commercial: COMMERCIAL[id],
    cta: {
      href: CTA_HREF[id],
      text: ctaLine ? ctaLine[1].trim() : "Fale com a Vernity sobre o seu negócio.",
    },
    blocks,
  };
});

const outDir = join(root, "src/data/content");
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "articles.json"),
  `${JSON.stringify({ generatedFrom: "docs/content/PLANO-EDITORIAL-BLOG-VERNITY-12-ARTIGOS.md", articles }, null, 2)}\n`,
  "utf8",
);

console.log(`Wrote ${articles.length} articles to src/data/content/articles.json`);
articles.forEach((article) => {
  console.log(`${article.id}. ${article.slug} — ${article.readingMinutes} min — ${article.blocks.length} blocks`);
});
