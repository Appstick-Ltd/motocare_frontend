import { Sign } from "@/components/landing/parts";

interface LegalPageProps {
  sign: string;
  title: string;
  /** When the text was last saved; only shown if the text has no date of its own. */
  updatedAt?: string;
  version: number;
  html: string;
}

const DATE_LINE =
  /<p\b[^>]*>(?:\s|<\/?(?:p|strong|b|em|span)\b[^>]*>)*(?:last updated|effective date)\s*:?(?:\s|<\/?(?:strong|b|em|span)\b[^>]*>)*([^<]+?)(?:\s|<\/?(?:strong|b|em|span)\b[^>]*>)*<\/p>/i;

/** The texts start with their own title and date, which the page shows above them. */
function splitHeading(html: string) {
  const [line, date] = html.match(DATE_LINE) ?? [];
  const body = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, "");
  return { date, body: line ? body.replace(line, "") : body };
}

const longDate = (timestamp: string) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

/** Text that is kept in the database: privacy policy, terms and about us. */
export function LegalPage({ sign, title, updatedAt, version, html }: LegalPageProps) {
  const { date = updatedAt && longDate(updatedAt), body } = splitHeading(html);
  return (
    <article
      className="bg-[linear-gradient(var(--peach),transparent_20rem)] pb-20 pt-28 md:pb-28 md:pt-36"
      suppressHydrationWarning
    >
      <div className="mx-auto w-full max-w-[58rem] px-5 md:px-8" suppressHydrationWarning>
        <Sign>{sign}</Sign>
        <h1 className="font-display mt-4 text-[clamp(2.8rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.01em]">
          {title}
        </h1>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-(--soft)">
          {date && <span>Last updated: {date}</span>}
          <span>Version {version}.0</span>
        </p>
        <div
          className="html-content-view mt-10 rounded-[10px] bg-white p-6 md:p-12"
          dangerouslySetInnerHTML={{ __html: body }}
          suppressHydrationWarning
        />
      </div>
    </article>
  );
}
