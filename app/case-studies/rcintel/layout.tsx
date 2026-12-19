import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo/pageMetadata";
import { rcintelStudy } from "@/content";

export const metadata: Metadata = pageMetadata({ ...rcintelStudy.meta, path: "/case-studies/rcintel" });

export default function RCintelCaseStudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
