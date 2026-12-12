import type { Metadata } from "next";
import { MiddleFinger } from "@/components/projects/middleFinger/MiddleFinger";
import "@/styles/midfing.css";

// Easter egg, not meant for search results.
export const metadata: Metadata = { robots: { index: false } };

export default function MiddleFingerPage() {
  return <MiddleFinger />;
}
