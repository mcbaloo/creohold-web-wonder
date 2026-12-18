import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import SecurityContent from "@/components/SecurityContent";

export const metadata: Metadata = {
  title: "Security",
  description: "How CreoHold keeps your wallet, identity and transactions secure.",
};

export default function SecurityPage() {
  return (
    <div className="min-h-screen pt-16">
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Security" }]} />
      <SecurityContent />
    </div>
  );
}
