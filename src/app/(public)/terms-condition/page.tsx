import { getAppContent, cleanAndUnescapeHtml } from "@/lib/supabase/content";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata = {
  title: "Terms & Conditions",
  description: "MotoCare Terms and Conditions of service.",
};

export const dynamic = "force-dynamic";

export default async function TermsConditionPage() {
  // Query Supabase for terms_conditions or terms_condition
  let contentData = await getAppContent("terms_conditions");
  if (!contentData) {
    contentData = await getAppContent("terms_condition");
  }

  const title = contentData?.title || "Terms & Conditions";
  const rawHtml = contentData?.content || `
    <div class="privacy-policy">
      <h1>Terms & Conditions</h1>
      <p><strong>Effective Date:</strong> 22/08/2026</p>
      <p>Welcome to MotoCare. By accessing or using our application, you agree to comply with these Terms & Conditions.</p>
      <h2>1. User Responsibilities</h2>
      <p>Users must provide accurate vehicle information and ensure timely record keeping.</p>
      <h2>2. Service Scope</h2>
      <p>MotoCare provides vehicle management, fuel logging, and service reminder services.</p>
    </div>
  `;

  const cleanHtml = cleanAndUnescapeHtml(rawHtml);

  return (
    <LegalPage
      sign="Terms of Service"
      title={title}
      updatedAt={contentData?.updated_at}
      version={contentData?.version || 1}
      html={cleanHtml}
    />
  );
}
