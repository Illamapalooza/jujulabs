import type { Metadata } from "next";
import { DexAIPlaybookClient } from "@/components/dexai-playbook-client";

export const metadata: Metadata = {
  title: "DexAI Operating Playbook · jujulabs",
  description: "Internal launch tracker, client onboarding SOP, pricing guardrails, and improvement backlog for DexAI.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DexAIPlaybookPage() {
  return <DexAIPlaybookClient />;
}
