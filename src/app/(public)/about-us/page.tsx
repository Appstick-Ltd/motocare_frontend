import { getAppContent, cleanAndUnescapeHtml } from "@/lib/supabase/content";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata = {
  title: "About Us",
  description: "About MotoCare vehicle management platform.",
};

export const dynamic = "force-dynamic";

export default async function AboutUsPage() {
  let contentData = await getAppContent("about_us");
  if (!contentData) {
    contentData = await getAppContent("about");
  }

  const title = contentData?.title || "About Us";
  const rawHtml = contentData?.content || `
    <div class="privacy-policy">
      <h1>About MotoCare</h1>
      <p>MotoCare is an intelligent vehicle management platform designed to help users track vehicle health, fuel expenses, maintenance schedules, and document compliance.</p>
      <h2>Our Mission</h2>
      <p>Empower vehicle owners with seamless telemetry tracking and automated service notifications.</p>
    </div>
  `;

  const cleanHtml = cleanAndUnescapeHtml(rawHtml);

  return (
    <LegalPage
      sign="Company Information"
      title={title}
      updatedAt={contentData?.updated_at}
      version={contentData?.version || 1}
      html={cleanHtml}
    />
  );
}
