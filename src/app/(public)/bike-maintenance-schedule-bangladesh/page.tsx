import { permanentRedirect } from "next/navigation";

/** The former address of the page, which search engines still know. */
export default function FormerSchedulePage() {
  permanentRedirect("/bike-maintenance-schedule");
}
