"use client";

import { goTo } from "@/components/landing/goTo";

/** Links to the sections of a guide. */
export function Contents({ sections }: { sections: { id: string; text: string }[] }) {
  return (
    <nav aria-labelledby="contents">
      <h2 id="contents" className="font-semibold">
        In this guide
      </h2>
      <ul className="mt-4 grid gap-3 text-[0.95rem] leading-snug text-(--soft)">
        {sections.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => goTo(e, `#${id}`)}
              className="decoration-(--amber) decoration-2 underline-offset-6 hover:text-(--navy) hover:underline"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
