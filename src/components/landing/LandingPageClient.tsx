"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import localFont from "next/font/local";
import { useState } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Journey } from "./Journey";
import styles from "./landing.module.css";
import { PlayButton } from "./parts";
import { Costs, Download, Guides, ServiceHistory, Steps, Vehicles } from "./Sections";

// Used by the blog, the calculator and the SEO pages.
export { AppStoreButton, GooglePlayButton } from "./StoreButtons";

const display = localFont({
  src: "./fonts/BarlowCondensed-SemiBold.woff2",
  weight: "600",
  variable: "--font-display",
});

// Only the taka sign, which neither Barlow Condensed nor Inter has.
const taka = localFont({
  src: "./fonts/HindSiliguri-Taka.woff2",
  weight: "100 900",
  variable: "--font-taka",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+09F3" }],
});

const root = `${styles.root} ${display.variable} ${taka.variable}`;

export default function LandingPageClient() {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  return (
    <div className={root}>
      <Header onDownload={() => setIsDownloadOpen(true)} />
      <main>
        <Journey />
        <Costs />
        <Vehicles />
        <ServiceHistory />
        <Steps />
        <Guides />
        <Download />
      </main>
      <Footer />

      <Dialog.Root open={isDownloadOpen} onOpenChange={setIsDownloadOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0f1938]/60 backdrop-blur-sm" />
          <Dialog.Content
            className={`${root} fixed left-1/2 top-1/2 z-50 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[10px] p-7 md:p-9`}
          >
            <Dialog.Title className="font-display pr-10 text-4xl">
              Get MotoCare on your phone
            </Dialog.Title>
            <Dialog.Description className="mt-3 leading-relaxed text-(--soft)">
              Free to download for Android. The iPhone app is coming soon to the App
              Store.
            </Dialog.Description>
            <PlayButton className="mt-6 w-full" />
            <Dialog.Close
              aria-label="Close"
              className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-[10px] hover:bg-white"
            >
              <X className="size-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
