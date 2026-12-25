import Image from "next/image";
import { PlayButton, PlayRating } from "@/components/landing/parts";

/** Closes a page with the way to the app. */
export function AppBanner({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-[#f9e6cb]">
      <Image
        src="/images/landing/city-end.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[72%_12%] md:object-[72%_25%] max-md:top-[45%]! max-md:h-[55%]!"
      />
      <div className="absolute inset-0 bg-[linear-gradient(#f9e6cb_50%,transparent_72%)] md:bg-[linear-gradient(90deg,#f9e6cb_28%,transparent_66%)]" />
      <div className="landing-wrap relative pb-72 pt-16 md:py-32">
        <h2 className="font-display max-w-[36rem] text-[clamp(2.6rem,4.7vw,4.2rem)] leading-[1.02] tracking-[-0.01em] text-balance">
          {title}
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-(--ink) md:text-lg">{text}</p>
        <PlayButton className="mt-7" />
        <PlayRating className="mt-4" />
      </div>
    </section>
  );
}
