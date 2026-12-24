"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { EMAIL, FOOTER, WHATSAPP } from "./content";
import { Logo } from "./Header";

/**
 * There is no mailing list behind the site yet, so this writes an email to the
 * support address instead of pretending to subscribe.
 */
function TipsByEmail() {
  const [email, setEmail] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const subject = encodeURIComponent("Service tips by email");
        const body = encodeURIComponent(`Please send service tips to ${email.trim()}`);
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      }}
    >
      <label htmlFor="tips-email" className="font-semibold">
        Service tips by email
      </label>
      <div className="mt-3 flex max-w-sm rounded-[10px] bg-[#1b2850] p-1.5">
        <input
          id="tips-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-3 text-white placeholder:text-(--dim)"
          suppressHydrationWarning
        />
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-md bg-(--glow) px-4 text-sm font-semibold text-(--navy) transition-colors hover:bg-[#ffc56d]"
        >
          Subscribe
        </button>
      </div>
    </form>
  );
}

export function Footer() {
  const link = "text-[#c9d1e6] transition-colors hover:text-white";
  return (
    <footer className="bg-(--deep) pb-10 pt-16 text-white">
      <div className="landing-wrap">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo light />
            <p className="mb-9 mt-4 text-(--dim)">Smart care. Smooth ride.</p>
            <TipsByEmail />
          </div>
          {FOOTER.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-semibold">{title}</h2>
              <ul className="mt-4 grid gap-3 text-[0.95rem]">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={link}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-semibold">Contact</h2>
            <ul className="mt-4 grid gap-3.5 text-[0.95rem] [&_svg]:mt-0.5 [&_svg]:size-4.5 [&_svg]:shrink-0 [&_svg]:text-(--glow)">
              <li>
                <a href={`mailto:${EMAIL}`} className={`flex gap-3 ${link}`}>
                  <Mail aria-hidden />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex gap-3 ${link}`}
                >
                  <MessageCircle aria-hidden />
                  WhatsApp +880 1404-049797
                </a>
              </li>
              <li className="flex gap-3 text-[#c9d1e6]">
                <MapPin aria-hidden />
                <address className="not-italic">
                  50, KDA Outer Bypass Rd, Khulna 9100, Bangladesh
                </address>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-[#2b3a68] pt-7 text-sm text-(--dim)">
          <p>
            © 2026 MotoCare, made by{" "}
            <a
              href="https://appstick.com.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Appstick Ltd
            </a>
          </p>
          <p className="flex flex-wrap gap-x-7 gap-y-3">
            <Link href="/about-us" className={link}>
              About us
            </Link>
            <Link href="/privacy-policy" className={link}>
              Privacy policy
            </Link>
            <Link href="/terms-condition" className={link}>
              Terms of service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
