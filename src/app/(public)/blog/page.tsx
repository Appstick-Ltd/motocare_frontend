import type { Metadata } from "next";
import { AppBanner } from "@/components/site/AppBanner";
import { GuideCard } from "@/components/site/GuideCard";
import { blogPosts } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Vehicle Care & Maintenance Guides for Bangladesh | MotoCare Blog",
  description:
    "Expert maintenance tips, bike mileage calculations, BRTA document renewal guides, and vehicle cost-saving strategies for Bangladesh riders and drivers.",
  keywords: [
    "motocare blog",
    "bike maintenance tips bangladesh",
    "calculate bike mileage in dhaka",
    "brta tax token renewal guide",
    "motorcycle service checklist bd",
    "vehicle cost saving tips bd",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "MotoCare Vehicle Guides & Maintenance Blog | Bangladesh",
    description:
      "Actionable maintenance advice, fuel-saving guides, and regulatory tips for bike and car owners in Bangladesh.",
    url: "/blog",
  },
};

export default function BlogCatalogPage() {
  return (
    <>
      <div className="bg-[linear-gradient(var(--peach),transparent_26rem)] pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="landing-wrap">
          <h1 className="font-display max-w-[64rem] text-[clamp(2.8rem,6vw,5.4rem)] leading-none tracking-[-0.01em] text-balance">
            Vehicle Care Guides &amp; Practical Advice for Bangladesh
          </h1>
          <p className="mt-5 max-w-[40rem] text-base leading-relaxed text-(--ink) md:text-lg">
            From tank-to-tank mileage testing to BRTA tax token renewal procedures, explore
            verified guides written by automotive telemetry specialists.
          </p>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:mt-16 md:grid-cols-2 md:gap-y-20">
            {blogPosts.map((post) => (
              <GuideCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>
      <AppBanner
        title="Put These Maintenance Tips on Autopilot"
        text="Download MotoCare and get automatic oil change notifications, fuel economy stats, and BRTA renewal reminders directly on your mobile."
      />
    </>
  );
}
