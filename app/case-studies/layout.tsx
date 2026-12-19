import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo/pageMetadata";

// Every case study page sets its own canonical, so this one only reaches /case-studies.
export const metadata: Metadata = pageMetadata({
  title: "Case Studies & Process Breakdowns · Devarsh Kotak",
  description:
    "In-depth design engineering case studies across motorsport telemetry, design systems, and product architecture by Devarsh Kotak.",
  shareDescription: "Engineering calm precision across telemetry, product systems & brand design.",
  path: "/case-studies",
  type: "website",
});

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
