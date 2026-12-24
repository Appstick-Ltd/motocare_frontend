import { getAppContent, cleanAndUnescapeHtml } from "@/lib/supabase/content";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata = {
  title: "Privacy Policy | MotoCare",
  description: "Official MotoCare Privacy Policy and data protection terms.",
};

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const contentData = await getAppContent("privacy_policy");

  const title = contentData?.title || "MotoCare Privacy Policy";
  const rawHtml = contentData?.content || `
    <div class="privacy-policy">
      <h1>MotoCare Privacy Policy</h1>
      <p><strong>Effective Date:</strong> 22/08/2026</p>
      <p>MotoCare ("we", "our", or "us") is committed to protecting your privacy while using our vehicle management services.</p>
      <h2>1. Information We Collect</h2>
      <p>We collect account details, vehicle information, fuel records, and maintenance logs provided directly by you.</p>
      <h2>2. Use of Information</h2>
      <p>Your information is used solely to calculate vehicle maintenance schedules, track fuel efficiency, and send service reminders.</p>
    </div>
  `;

  const cleanHtml = cleanAndUnescapeHtml(rawHtml);
  const updatedAt = contentData?.created_at
    ? new Date(contentData.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "August 2026";

  return (
    <LegalPage
      sign="Official Privacy Policy"
      title={title}
      updatedAt={updatedAt}
      version={contentData?.version || 1}
      html={cleanHtml}
    />
  );
}
