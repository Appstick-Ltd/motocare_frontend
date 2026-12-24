import Image from "next/image";
import Link from "next/link";
import { Sign } from "@/components/landing/parts";
import type { BlogPost } from "@/data/blogPosts";
import { PLACES, type Place } from "./places";

export const PLACE_OF: Record<BlogPost["category"], Place> = {
  Mileage: "fuel",
  Maintenance: "garage",
  "BRTA & Legal": "town",
  "Cost Saving": "parking",
};

export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** A guide with its picture; `short` leaves out the summary and the author. */
export function GuideCard({ post, short = false }: { post: BlogPost; short?: boolean }) {
  const Heading = short ? "h3" : "h2";
  return (
    <article className="group relative">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[10px]">
        <Image
          src={PLACES[PLACE_OF[post.category]].image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 40rem"
          className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        <span className="absolute bottom-4 left-4">
          <Sign>{post.category}</Sign>
        </span>
      </div>
      <Heading
        className={`font-display mt-5 leading-[1.1] text-balance ${short ? "text-2xl md:text-3xl" : "text-3xl md:text-[2.5rem]"}`}
      >
        {/* The link covers the whole card. */}
        <Link
          href={`/blog/${post.slug}`}
          className="decoration-(--amber) decoration-3 underline-offset-6 after:absolute after:inset-0 group-hover:underline"
        >
          {post.title}
        </Link>
      </Heading>
      {!short && (
        <p className="mt-2.5 max-w-xl leading-relaxed text-(--ink)">{post.excerpt}</p>
      )}
      <p className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-(--soft)">
        {!short && <span className="font-semibold text-(--navy)">{post.author.name}</span>}
        {!short && <time dateTime={post.publishedDate}>{longDate(post.publishedDate)}</time>}
        <span>{post.readTime}</span>
      </p>
    </article>
  );
}
