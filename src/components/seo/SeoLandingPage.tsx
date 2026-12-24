import type { ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { PlayButton, Sign } from "@/components/landing/parts";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppBanner } from "@/components/site/AppBanner";
import { PageHero } from "@/components/site/PageHero";
import type { Place } from "@/components/site/places";

export interface FeatureCard {
  icon: ReactNode;
  title: string;
  description: string;
  tag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoLandingPageProps {
  /** Picture and app screen beside the title. */
  place: Place;
  badge: string;
  h1Title: string;
  subtitle: string;
  heroHighlight?: string;
  featuresTitle?: string;
  featuresSubtitle?: string;
  features: FeatureCard[];
  bangladeshContext: {
    title: string;
    subtitle: string;
    points: { title: string; desc: string }[];
  };
  faqs: FaqItem[];
  relatedPages?: { title: string; href: string; desc: string }[];
  children?: ReactNode; // For custom widgets like interactive calculators
}

const HEADING =
  "font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.03] tracking-[-0.01em] text-balance";
const TRUST = ["100% Free to Use", "Bangladesh Currency (BDT ৳)", "Cloud Automatic Sync"];

export function SeoLandingPage({
  place,
  badge,
  h1Title,
  subtitle,
  heroHighlight,
  featuresTitle = "Why Vehicle Owners Rely on MotoCare",
  featuresSubtitle = "Engineered specifically to solve real-world daily challenges faced by Bangladeshi riders and car owners.",
  features,
  bangladeshContext,
  faqs,
  relatedPages,
  children,
}: SeoLandingPageProps) {
  // Generate FAQ Schema for Google Rich Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <PageHero place={place} sign={badge} title={h1Title} phone>
        <p className="mt-5 max-w-[33rem] text-base leading-relaxed text-(--ink) md:text-lg">
          {subtitle}
        </p>
        {heroHighlight && (
          <p className="mt-4 max-w-[33rem] font-semibold leading-relaxed">{heroHighlight}</p>
        )}
        <PlayButton className="mt-7" />
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-(--ink)">
          {TRUST.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <Check aria-hidden className="size-4.5 text-[#0b7d65]" /> {point}
            </li>
          ))}
        </ul>
      </PageHero>

      {children && (
        <section className="pb-20 pt-14 md:pb-28 md:pt-24">
          <div className="landing-wrap">{children}</div>
        </section>
      )}

      <section className="bg-white py-20 md:py-28">
        <div className="landing-wrap">
          <h2 className={`max-w-[46rem] ${HEADING}`}>{featuresTitle}</h2>
          <p className="mt-4 max-w-[42rem] text-base leading-relaxed text-(--soft) md:text-lg">
            {featuresSubtitle}
          </p>
          <ul className="mt-12 grid gap-x-12 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.title} className="border-t border-(--line) pt-7">
                <div className="flex h-12 items-center justify-between gap-4">
                  <span
                    aria-hidden
                    className="grid size-12 place-items-center rounded-[10px] bg-[#fff1de] text-[#a86400]"
                  >
                    {feature.icon}
                  </span>
                  {feature.tag && (
                    <span className="text-sm font-semibold text-(--soft)">{feature.tag}</span>
                  )}
                </div>
                <h3 className="mt-5 text-xl font-semibold leading-snug">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-(--soft)">{feature.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[linear-gradient(100deg,#0f1938,#26376b)] py-20 text-white md:py-28">
        <div className="landing-wrap grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <div>
            <Sign amber>Bangladesh Local Road Context</Sign>
            <h2 className={`mt-5 ${HEADING}`}>{bangladeshContext.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-[#c9d1e6] md:text-lg">
              {bangladeshContext.subtitle}
            </p>
          </div>
          <dl className="grid content-start gap-x-10 gap-y-9 sm:grid-cols-2">
            {bangladeshContext.points.map(({ title, desc }) => (
              <div key={title} className="border-t border-[#3d4d80] pt-6">
                <dt className="text-lg font-semibold leading-snug text-(--glow)">{title}</dt>
                <dd className="mt-2 leading-relaxed text-[#c9d1e6]">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="landing-wrap grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <div>
            <h2 className={HEADING}>Frequently Asked Questions</h2>
            <p className="mt-4 text-base leading-relaxed text-(--soft) md:text-lg">
              Everything you need to know about vehicle tracking with MotoCare in Bangladesh.
            </p>
          </div>
          <div>
            {faqs.map(({ question, answer }, i) => (
              <details
                key={question}
                name="faq"
                open={i === 0}
                className="group border-(--line) not-first:border-t"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-semibold leading-snug group-first:pt-0 md:text-xl [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    aria-hidden
                    className="mt-0.5 size-6 shrink-0 text-(--amber) transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="-mt-1 max-w-[44rem] pb-7 pr-10 leading-relaxed text-(--ink)">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {relatedPages && relatedPages.length > 0 && (
        <section className="bg-white py-20 md:py-24">
          <div className="landing-wrap grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
            <h2 className={HEADING}>Related Vehicle Solutions &amp; Guides</h2>
            <ul>
              {relatedPages.map(({ href, title, desc }) => (
                <li key={href} className="border-(--line) not-first:border-t">
                  <Link href={href} className="group block py-6">
                    <span className="text-lg font-semibold decoration-(--amber) decoration-2 underline-offset-8 group-hover:underline md:text-2xl">
                      {title}
                    </span>
                    <span className="mt-2 block text-(--soft)">{desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <AppBanner
        title="Start Tracking Your Vehicle with MotoCare"
        text="Free download on Android. Take 1 minute to install and save thousands of Taka on fuel waste and unexpected engine repairs."
      />
    </>
  );
}
