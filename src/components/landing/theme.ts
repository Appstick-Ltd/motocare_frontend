import localFont from "next/font/local";
import styles from "./landing.module.css";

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

/** The fonts alone, for the admin panel. */
export const siteFonts = `${display.variable} ${taka.variable}`;

/** Colours and fonts of the public website; goes on the outermost element. */
export const siteTheme = `${styles.root} ${siteFonts}`;
