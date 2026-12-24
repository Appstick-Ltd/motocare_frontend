import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppBanner } from "@/components/site/AppBanner";
import { parseArticle } from "@/components/site/article";
import { ArticleBody } from "@/components/site/ArticleBody";
import { Contents } from "@/components/site/Contents";
import { GuideCard, PLACE_OF, longDate } from "@/components/site/GuideCard";
import { PageHero } from "@/components/site/PageHero";
import { blogPosts } from "@/data/blogPosts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | MotoCare",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://motocare.appstick.com.bd";

  return {
    title: `${post.title} | MotoCare Guide`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedDate,
      modifiedTime: post.updatedDate,
      authors: [post.author.name],
      url: `${siteUrl}/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://motocare.appstick.com.bd";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedDate,
    dateModified: post.updatedDate,
    author: {
      "@type": "Organization",
      name: post.author.name,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "MotoCare",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const blocks = parseArticle(post.content);
  const sections = blocks.filter((block) => block.type === "section");

  return (
    <>
      <JsonLd data={articleSchema} />
      <article>
        <PageHero
          place={PLACE_OF[post.category]}
          sign={post.category}
          title={post.title}
          before={
            <Link
              href="/blog"
              className="mb-6 flex w-fit items-center gap-2 font-semibold decoration-(--amber) decoration-2 underline-offset-6 hover:underline"
            >
              <ArrowLeft aria-hidden className="size-4.5" /> Back to Guides &amp; Blog
            </Link>
          }
        >
          <p className="mt-5 text-(--ink)">
            <span className="font-semibold text-(--navy)">{post.author.name}</span>,{" "}
            {post.author.role}
          </p>
          <p className="mt-1 flex flex-wrap gap-x-5 text-(--soft)">
            <span>
              Updated: <time dateTime={post.updatedDate}>{longDate(post.updatedDate)}</time>
            </span>
            <span>{post.readTime}</span>
          </p>
        </PageHero>

        <div className="bg-white py-14 md:py-20">
          <div className="landing-wrap grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
            <div className="self-start max-lg:rounded-[10px] max-lg:bg-(--sky) max-lg:p-6 lg:sticky lg:top-28">
              <Contents sections={sections} />
            </div>
            <ArticleBody blocks={blocks} />
          </div>
        </div>
      </article>

      <AppBanner
        title="Track Fuel, Service &amp; Mileage in One Free App"
        text="Join thousands of riders in Bangladesh using MotoCare to calculate km/L and set automatic oil change alerts."
      />

      {relatedPosts.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="landing-wrap">
            <h2 className="font-display text-4xl md:text-5xl">Related Maintenance Guides</h2>
            <div className="mt-9 grid gap-x-10 gap-y-12 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <GuideCard key={related.slug} post={related} short />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
