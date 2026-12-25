"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { NAV } from "./content";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Journey } from "./Journey";
import { MotoAi } from "./MotoAi";
import { NotifyForm } from "./NotifyForm";
import { PlayButton, PlayRating } from "./parts";
import { siteTheme } from "./theme";
import {
  Costs,
  Download,
  Guides,
  Price,
  Review,
  ServiceHistory,
  Steps,
  Vehicles,
} from "./Sections";

export default function LandingPageClient() {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  return (
    <div className={siteTheme}>
      <Header nav={NAV} onDownload={() => setIsDownloadOpen(true)} />
      <main>
        <Journey />
        <MotoAi />
        <Costs />
        <Vehicles />
        <ServiceHistory />
        <Review />
        <Steps />
        <Price />
        <Guides />
        <Download />
      </main>
      <Footer />

      <Dialog.Root open={isDownloadOpen} onOpenChange={setIsDownloadOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0f1938]/60 backdrop-blur-sm" />
          <Dialog.Content
            // Not the email field: that would open the keyboard of a phone.
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              (event.currentTarget as HTMLElement).focus();
            }}
            className={`${siteTheme} fixed left-1/2 top-1/2 z-50 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[10px] p-7 outline-none md:p-9`}
          >
            <Dialog.Title className="font-display pr-10 text-4xl text-balance">
              Get MotoCare on your phone
            </Dialog.Title>
            <Dialog.Description className="mt-3 leading-relaxed text-(--soft)">
              Free to use on Android, with an optional Premium that removes the ads.
            </Dialog.Description>
            <PlayButton className="mt-6 w-full" />
            <PlayRating className="mt-4 justify-center" />
            <NotifyForm topic="iphone" className="mt-7 border-t border-(--line) pt-6" />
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
