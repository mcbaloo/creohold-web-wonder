import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ConvertPageContent from "@/components/ConvertPageContent";

export const metadata: Metadata = {
  title: "Convert",
  description: "Convert naira to crypto and back at live rates. Rate locked for 30 seconds.",
};

export default function ConvertPage() {
  return (
    <div className="bg-white min-h-screen pt-16">
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Convert" }]} />
      <ConvertPageContent />
    </div>
  );
}
