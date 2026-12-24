"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PLAY_URL } from "./content";
import { goTo, hideHash } from "./goTo";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className={light ? "rounded-full bg-white p-0.5" : ""}>
        <Image src="/logo.png" alt="" width={44} height={44} className="size-10 md:size-11" />
      </span>
      <span className="text-lg font-bold md:text-xl">MotoCare</span>
    </Link>
  );
}

function DownloadButton({
  onDownload,
  className,
}: {
  onDownload?: () => void;
  className: string;
}) {
  const classes = `cursor-pointer items-center justify-center whitespace-nowrap rounded-[10px] bg-(--navy) font-semibold text-white transition-colors hover:bg-[#243569] ${className}`;
  return onDownload ? (
    <button type="button" onClick={onDownload} className={classes}>
      Download app
    </button>
  ) : (
    <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className={classes}>
      Download app
    </a>
  );
}

interface HeaderProps {
  nav: { href: string; label: string }[];
  /** Without it the button is a link to Google Play. */
  onDownload?: () => void;
}

export function Header({ nav, onDownload }: HeaderProps) {
  const pathname = usePathname();
  const isHere = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  useEffect(() => {
    // After the router has started, or it would put the hash back.
    const timer = setTimeout(hideHash, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid || open ? "bg-white/85 backdrop-blur-lg" : ""
      }`}
    >
      <div className="landing-wrap flex h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-8">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={(e) => goTo(e, href)}
              aria-current={isHere(href) ? "page" : undefined}
              className="text-[0.95rem] font-medium decoration-(--amber) decoration-2 underline-offset-8 hover:underline aria-[current]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <DownloadButton
            onDownload={onDownload}
            className="hidden h-11 px-5 text-[0.95rem] sm:flex"
          />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-11 cursor-pointer place-items-center rounded-[10px] bg-white lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Main"
            className="landing-wrap grid overflow-hidden lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={(e) => {
                  setOpen(false);
                  goTo(e, href);
                }}
                className="border-t border-(--line) py-4 text-lg font-semibold"
              >
                {label}
              </Link>
            ))}
            <DownloadButton
              onDownload={
                onDownload &&
                (() => {
                  setOpen(false);
                  onDownload();
                })
              }
              className="my-4 flex h-13 sm:hidden"
            />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
