import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Return Policy",
  description: "Our 30-day return and exchange policy for handmade products.",
  alternates: { canonical: "/return-policy" },
};

export default function ReturnPolicyPage() {
  return (
    <LegalPage title="Return Policy" updated="November 2026" intro="We want you to love what you bring home. If not, we'll make it right.">
      <h2>30-day returns</h2>
      <p>
        You may return unused items in their original condition and packaging within 30 days of delivery for a full refund
        of the item price.
      </p>
      <h2>Non-returnable items</h2>
      <ul>
        <li>Personalised or made-to-order pieces.</li>
        <li>Candles that have been lit.</li>
        <li>Earrings, for hygiene reasons.</li>
        <li>Gift cards.</li>
      </ul>
      <h2>How to return</h2>
      <p>
        Email {siteConfig.contact.email} with your order number and the items you&apos;d like to return. We&apos;ll reply with
        a return address and instructions. Please pack items carefully — handmade pieces are fragile.
      </p>
      <h2>Refunds</h2>
      <p>
        Refunds are issued to the original payment method within 5–10 business days of receiving your return. Original
        shipping costs are non-refundable unless the item arrived damaged or faulty.
      </p>
      <h2>Exchanges</h2>
      <p>
        As most pieces are one of a kind or made in small batches, we can&apos;t always offer a like-for-like exchange. We&apos;re
        happy to refund you so you can choose something new.
      </p>
    </LegalPage>
  );
}
