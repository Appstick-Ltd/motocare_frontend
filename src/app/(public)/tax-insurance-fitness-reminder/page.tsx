import React from "react";
import type { Metadata } from "next";
import {
  ShieldAlert,
  Calendar,
  FileCheck,
  AlertOctagon,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { SeoLandingPage } from "@/components/seo/SeoLandingPage";

export const metadata: Metadata = {
  title: "Road Tax, Inspection & Insurance Renewal Reminder App | MotoCare",
  description:
    "Avoid fines for expired vehicle papers. Track the expiry dates of your road tax, inspection certificate, permits, and vehicle insurance with automated alerts.",
  keywords: [
    "road tax reminder app",
    "vehicle inspection reminder",
    "vehicle document expiry tracker",
    "car insurance expiry reminder",
    "motorcycle insurance renewal alert",
    "vehicle document management app",
  ],
  alternates: {
    canonical: "/tax-insurance-fitness-reminder",
  },
  openGraph: {
    title: "Road Tax, Inspection & Insurance Expiry Tracker | MotoCare",
    description:
      "Automated deadline alerts for the road tax, inspection, and insurance of your bikes & cars.",
    url: "/tax-insurance-fitness-reminder",
  },
};

export default function TaxInsuranceFitnessReminderPage() {
  return (
    <SeoLandingPage
      place="town"
      badge="Documents &amp; Renewals"
      h1Title="Never Face a Fine for Expired Road Tax or Insurance"
      subtitle="Track the papers of every vehicle you own. Receive automatic notifications 30 days, 15 days, and 7 days before your road tax, inspection, or insurance expires."
      heroHighlight="Avoid the fines and late fees that come with expired papers"
      featuresTitle="Comprehensive Document Renewal Tracking"
      featuresSubtitle="Made for private cars, motorbikes, vans, and commercial fleets, whatever the rules are where you drive."
      features={[
        {
          icon: <Calendar className="w-6 h-6" />,
          title: "Road Tax Expiration Alert",
          description:
            "Set the date your road tax runs out, whether you renew it every year or less often. Get early alerts so you can pay on time.",
          tag: "Zero Penalties",
        },
        {
          icon: <ShieldAlert className="w-6 h-6" />,
          title: "Vehicle Inspection Tracker",
          description:
            "Many places require a regular safety or emissions test. MotoCare alerts you early so you can schedule maintenance before the inspection.",
          tag: "Inspection Alert",
        },
        {
          icon: <FileCheck className="w-6 h-6" />,
          title: "Third-Party & Comprehensive Insurance",
          description:
            "Keep your vehicle insurance policy active with timely expiration reminders, so you are never without cover when you need to make a claim.",
          tag: "Financial Protection",
        },
        {
          icon: <AlertOctagon className="w-6 h-6" />,
          title: "Commercial Permit Reminders",
          description:
            "Essential for vans, pickups, buses, and trucks that need a permit to carry goods or passengers.",
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Deadline Countdown",
          description:
            "A countdown shows exactly how many days remain until each deadline, preventing the last-minute rush and late fees.",
        },
        {
          icon: <CheckCircle2 className="w-6 h-6" />,
          title: "Document Photo Backup",
          description:
            "Store clear photos of your registration, road tax, and insurance inside MotoCare for quick reference when you need them.",
        },
      ]}
      roadContext={{
        title: "What Expired Papers Can Cost You",
        subtitle:
          "The rules differ from country to country, but driving with expired papers tends to lead to the same four problems:",
        points: [
          {
            title: "Fines",
            desc: "Driving without valid road tax, inspection, or insurance can lead to a fine on the spot or in the post.",
          },
          {
            title: "Vehicle Impoundment Risk",
            desc: "In many places the authorities may impound a vehicle whose papers have expired, and getting it back takes time and money.",
          },
          {
            title: "Payment Delays",
            desc: "Offices close, websites go down, and payments take days to clear. Early reminders keep a slow system from pushing you past your deadline.",
          },
          {
            title: "Insurance Claim Trouble",
            desc: "An insurer may reduce or reject a claim if your papers were not valid on the day of the accident. Check the terms of your policy.",
          },
        ],
      }}
      faqs={[
        {
          question: "How far in advance does MotoCare alert me before document expiry?",
          answer:
            "MotoCare sends notifications 30 days, 15 days, 7 days, and 1 day before your document expires, giving you plenty of time to pay the fees and renew your certificates.",
        },
        {
          question: "Which documents does my motorcycle or car need?",
          answer:
            "That depends on where the vehicle is registered. Most owners need a registration, road tax, and insurance, and many also need a regular inspection. Check the list with your local vehicle authority, then add each expiry date to MotoCare.",
        },
        {
          question: "Can I store the documents of several vehicles?",
          answer:
            "Yes! You can manage document expiration dates for your entire family's bikes and cars or company transport fleet in one place.",
        },
      ]}
      relatedPages={[
        {
          title: "Vehicle Service Reminder",
          href: "/vehicle-service-reminder",
          desc: "Never miss an oil change or mechanical service interval.",
        },
        {
          title: "Car Expense Tracker",
          href: "/car-expense-tracker",
          desc: "Track renewal fee payments, fuel, and workshop expenses in your currency.",
        },
        {
          title: "Vehicle Document Renewal Guide",
          href: "/blog/vehicle-document-renewal-guide",
          desc: "Step-by-step guide to renewing your road tax, inspection, and insurance on time.",
        },
      ]}
    />
  );
}
