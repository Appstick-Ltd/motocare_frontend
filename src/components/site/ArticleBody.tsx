import type { ReactNode } from "react";
import { parseFormula, type Block } from "./article";

/** Text with its **bold** parts. */
function rich(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-(--navy)">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function Formula({ text }: { text: string }) {
  return (
    <p className="my-7 flex flex-wrap items-center gap-x-3 gap-y-4 rounded-[10px] bg-(--navy) px-5 py-5 text-lg font-semibold text-white md:px-7">
      {parseFormula(text).map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part.trim()}</span>
        ) : (
          <span key={i} className="inline-grid text-center">
            <span className="px-2 pb-1.5">{part.top}</span>
            <span className="sr-only"> ÷ </span>
            <span className="border-t-2 border-(--glow) px-2 pt-1.5">{part.bottom}</span>
          </span>
        ),
      )}
    </p>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "section":
      return (
        <h2
          id={block.id}
          className="font-display mt-14 scroll-mt-28 border-t border-(--line) pt-10 text-3xl leading-tight text-balance first:mt-0 first:border-0 first:pt-0 md:text-[2.4rem]"
        >
          {block.text}
        </h2>
      );
    case "heading":
      return (
        <h3 className="mt-9 text-xl font-semibold leading-snug md:text-[1.35rem]">{block.text}</h3>
      );
    case "formula":
      return <Formula text={block.text} />;
    case "text":
      return <p className="mt-4">{rich(block.text)}</p>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`mt-5 grid gap-3.5 pl-6 marker:font-semibold marker:text-[#a86400] ${block.ordered ? "list-decimal" : "list-disc"}`}
        >
          {block.items.map(({ text, children }, i) => (
            <li key={i} className="pl-1.5">
              {rich(text)}
              {children.length > 0 && (
                <ul className="mt-2 grid list-[circle] gap-2 pl-5">
                  {children.map((child, j) => (
                    <li key={j} className="pl-1">
                      {rich(child)}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </List>
      );
    }
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="max-w-[44rem] text-[1.06rem] leading-[1.85] text-(--ink) [&_:is(h2,h3)]:text-(--navy)">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}
