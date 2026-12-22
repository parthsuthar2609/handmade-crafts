import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use our website and purchase our products.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="November 2026" intro={`Please read these terms carefully before using ${siteConfig.name}.`}>
      <h2>1. About these terms</h2>
      <p>
        By using this website or placing an order, you agree to these terms. We may update them from time to time; the
        version published at the time of your order applies.
      </p>
      <h2>2. Handmade products</h2>
      <p>
        All products are handmade. Natural variations in size, colour, glaze, grain and texture are part of each piece and
        are not considered defects. Product photos are representative.
      </p>
      <h2>3. Pricing and payment</h2>
      <p>
        Prices are shown in {siteConfig.currency} and may change without notice. An order is only confirmed once payment has
        been successfully processed by our payment provider and you receive a confirmation email.
      </p>
      <h2>4. Availability</h2>
      <p>
        Many items are made in small quantities. If an item becomes unavailable after you order, we will contact you and
        offer a full refund.
      </p>
      <h2>5. Shipping and returns</h2>
      <p>Shipping and returns are governed by our Shipping Policy and Return Policy.</p>
      <h2>6. Intellectual property</h2>
      <p>
        All content on this site, including images, designs and text, belongs to {siteConfig.name} or its artisans and may
        not be reproduced without permission.
      </p>
      <h2>7. Limitation of liability</h2>
      <p>
        To the extent permitted by law, our liability for any order is limited to the amount paid for that order.
      </p>
      <h2>8. Contact</h2>
      <p>Questions about these terms can be sent to {siteConfig.contact.email}.</p>
    </LegalPage>
  );
}
