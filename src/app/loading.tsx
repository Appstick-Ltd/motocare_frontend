import Image from "next/image";
import { siteFonts } from "@/components/landing/theme";

export default function RootLoading() {
  return (
    <div
      role="status"
      className={`${siteFonts} flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-background text-foreground`}
    >
      <Image src="/logo.png" alt="MotoCare Logo" width={72} height={72} className="size-18" priority />
      {/* A road that keeps moving while the page is on its way. */}
      <span className="block h-3.5 w-56 overflow-hidden rounded-full bg-[#17244c]">
        <span
          className="road-run block h-full w-[calc(100%+2rem)]"
          style={{
            background: "linear-gradient(90deg, #ffb84d 55%, transparent 55%) 0 50% / 2rem 2px repeat-x",
          }}
        />
      </span>
      <span className="font-semibold">Loading MotoCare...</span>
    </div>
  );
}
