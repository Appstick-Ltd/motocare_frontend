/** Reads the small part of Markdown that the guides are written in. */

export interface ListItem {
  text: string;
  children: string[];
}

export type Block =
  | { type: "section"; id: string; text: string }
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "formula"; text: string }
  | { type: "list"; ordered: boolean; items: ListItem[] };

const ITEM = /^(\s*)([*-]|\d+\.)\s+(.*)$/;

export function parseArticle(source: string): Block[] {
  const blocks: Block[] = [];
  let sections = 0;
  let joined = false; // whether the previous line can go on in this one
  for (const raw of source.split("\n")) {
    const line = raw.trim();
    const last = blocks.at(-1);
    const item = ITEM.exec(raw);
    if (!line || /^-{3,}$/.test(line)) {
      joined = false;
    } else if (line.startsWith("### ")) {
      blocks.push({ type: "heading", text: line.slice(4) });
      joined = false;
    } else if (line.startsWith("## ")) {
      blocks.push({ type: "section", id: `section-${++sections}`, text: line.slice(3) });
      joined = false;
    } else if (line.startsWith("$$") && line.endsWith("$$")) {
      blocks.push({ type: "formula", text: line.slice(2, -2) });
      joined = false;
    } else if (item) {
      const [, indent, mark, text] = item;
      const ordered = /\d/.test(mark);
      if (last?.type === "list" && indent) {
        last.items.at(-1)!.children.push(text);
      } else if (last?.type === "list" && last.ordered === ordered) {
        last.items.push({ text, children: [] });
      } else {
        blocks.push({ type: "list", ordered, items: [{ text, children: [] }] });
      }
      joined = false;
    } else if (joined && last?.type === "text") {
      last.text += ` ${line}`;
    } else {
      blocks.push({ type: "text", text: line });
      joined = true;
    }
  }
  return blocks;
}

export type FormulaPart = string | { top: string; bottom: string };

/** Splits a LaTeX formula made of \text{} and \frac{}{}. */
export function parseFormula(source: string): FormulaPart[] {
  const plain = source.replace(/\\text\{([^{}]*)\}/g, "$1");
  const parts: FormulaPart[] = [];
  let end = 0;
  for (const match of plain.matchAll(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g)) {
    parts.push(plain.slice(end, match.index), { top: match[1], bottom: match[2] });
    end = match.index + match[0].length;
  }
  parts.push(plain.slice(end));
  return parts.filter((part) => typeof part !== "string" || part.trim());
}
