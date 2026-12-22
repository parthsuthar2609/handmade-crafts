import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How we collect, use and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026" intro={`How ${siteConfig.name} collects, uses and protects your information.`}>
      <h2>Information we collect</h2>
      <ul>
        <li>Contact and shipping details you provide at checkout or through our contact form.</li>
        <li>Your email address, if you subscribe to our newsletter.</li>
        <li>Basic, anonymised usage data that helps us improve the site.</li>
      </ul>
      <p>
        Payment details are handled directly by our payment provider and are never stored on our servers.
      </p>
      <h2>How we use your information</h2>
      <ul>
        <li>To process and deliver your orders and keep you updated about them.</li>
        <li>To respond to your enquiries.</li>
        <li>To send our newsletter, only if you have opted in. You can unsubscribe at any time.</li>
      </ul>
      <h2>Cookies and local storage</h2>
      <p>
        We use your browser&apos;s local storage to remember the contents of your shopping cart between visits. This data stays
        on your device.
      </p>
      <h2>Sharing your information</h2>
      <p>
        We share only what is necessary with trusted partners such as payment processors and shipping carriers to fulfil
        your order. We never sell your personal data.
      </p>
      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data at any time by contacting{" "}
        {siteConfig.contact.email}.
      </p>
    </LegalPage>
  );
}
