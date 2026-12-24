import Image from "next/image";
import type { ReactNode } from "react";
import { Phone, Sign } from "@/components/landing/parts";
import { PLACES, type Place } from "./places";

interface PageHeroProps {
  place: Place;
  title: string;
  sign: string;
  /** Shows the app screen that belongs to the place. */
  phone?: boolean;
  /** Above the title. */
  before?: ReactNode;
  children: ReactNode;
}

/** Top of a page: its text beside a place in the city. */
export function PageHero({ place, title, sign, phone, before, children }: PageHeroProps) {
  const { image, besidePhone, screen, alt } = PLACES[place];
  return (
    <section className="relative overflow-hidden">
      <div
        className={`landing-wrap relative z-10 pt-28 md:flex md:flex-col md:justify-center md:pb-20 md:pt-32 ${
          phone ? "md:min-h-[44rem]" : "md:min-h-[34rem]"
        }`}
      >
        <div className="md:max-w-[58%] lg:max-w-[38rem]">
          {before}
          <Sign>{sign}</Sign>
          <h1 className="font-display mt-4 text-[clamp(2.6rem,4.7vw,4.2rem)] leading-[1.03] tracking-[-0.01em] text-balance">
            {title}
          </h1>
          {children}
        </div>
      </div>
      <div
        className={`relative mt-8 h-72 [mask-image:linear-gradient(transparent,#000_35%)] md:absolute md:inset-y-0 md:right-0 md:mt-0 md:h-auto md:[mask-image:linear-gradient(90deg,transparent_18%,#000_58%)] ${
          phone ? "md:w-[86%]" : "md:w-[74%]"
        }`}
      >
        <Image
          src={image}
          alt=""
          fill
          preload
          sizes="100vw"
          className={`object-cover ${phone ? `object-[38%_30%] ${besidePhone}` : "object-[50%_25%]"}`}
        />
      </div>
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(var(--peach),transparent)]" />
      {phone && (
        <div className="pointer-events-none absolute inset-0">
          <div className="landing-wrap relative h-full">
            <div className="absolute right-5 top-[calc(100%-15.5rem)] w-44 md:right-8 md:top-28 md:w-[17rem] lg:w-80">
              <Phone screen={screen} alt={alt} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
