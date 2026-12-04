import type { Metadata } from "next";
import { Confirmation } from "@/components/checkout/Confirmation";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default function Page() {
  return <Confirmation />;
}
