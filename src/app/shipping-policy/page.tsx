import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/utils/format";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Processing times, delivery estimates, costs and international shipping information.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  const { freeShippingThreshold, flatRate } = siteConfig.shipping;
  return (
    <LegalPage title="Shipping Policy" updated="November 2026" intro="How and when your handmade pieces reach you.">
      <h2>Processing time</h2>
      <p>
        Because many items are made or finished to order, please allow 2–4 business days for your order to be packed and
        dispatched. Made-to-order pieces show their own lead time on the product page.
      </p>
      <h2>Shipping rates</h2>
      <ul>
        <li>Free standard shipping on orders of {formatPrice(freeShippingThreshold)} or more.</li>
        <li>A flat rate of {formatPrice(flatRate)} applies to orders under {formatPrice(freeShippingThreshold)}.</li>
        <li>Express options, where available, are shown at checkout.</li>
      </ul>
      <h2>Delivery estimates</h2>
      <ul>
        <li>Domestic: 3–5 business days after dispatch.</li>
        <li>International: 7–14 business days after dispatch.</li>
      </ul>
      <h2>International orders</h2>
      <p>
        International shipments may be subject to import duties and taxes charged by the destination country. These are the
        responsibility of the recipient.
      </p>
      <h2>Tracking</h2>
      <p>A tracking link is emailed to you as soon as your order is dispatched.</p>
      <h2>Damaged or lost parcels</h2>
      <p>
        If your order arrives damaged, email {siteConfig.contact.email} with photos within 7 days of delivery and we will
        arrange a replacement or refund.
      </p>
    </LegalPage>
  );
}
