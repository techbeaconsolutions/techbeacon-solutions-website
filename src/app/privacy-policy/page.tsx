import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | TechBeacon Solutions",
  description:
    "How TechBeacon Solutions collects, uses and protects your information when you use our website or contact us.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <div
      style={{
        background: "#080B16",
        color: "#E5E9F5",
        minHeight: "100vh",
      }}
    >
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        // top padding clears the fixed site header
        padding: "120px 24px 80px",
        lineHeight: 1.7,
      }}
    >
      <h1>Privacy Policy</h1>

      <p>
        <strong>Effective Date:</strong> 1 September 2026
      </p>

      <p>
        TechBeacon Solutions respects your privacy and is committed to
        protecting the information you provide when you contact us through
        our advertisements, enquiry forms, website, Facebook, Instagram,
        WhatsApp, or other communication channels.
      </p>

      <h2>Information We Collect</h2>

      <p>When you submit an enquiry, we may collect:</p>

      <ul>
        <li>Full name</li>
        <li>Phone number</li>
        <li>Email address, if provided</li>
        <li>Information related to your enquiry</li>
        <li>Any additional information you voluntarily provide</li>
      </ul>

      <h2>How We Use Your Information</h2>

      <p>We use the information you provide to:</p>

      <ul>
        <li>Respond to your enquiry</li>
        <li>
          Contact you regarding the commercial office available for rent
        </li>
        <li>Provide property details and arrange a site visit</li>
        <li>Answer questions about the property</li>
        <li>Follow up regarding your enquiry</li>
      </ul>

      <p>
        Your information will not be sold or rented to third parties.
      </p>

      <h2>Sharing of Information</h2>

      <p>
        This advertisement is being run by TechBeacon Solutions on behalf of
        the property owner. Your enquiry information may therefore be shared
        with the person responsible for handling the property enquiry so that
        they can contact you regarding the office.
      </p>

      <p>
        We only share information when it is necessary to respond to your
        enquiry or provide the requested service.
      </p>

      <h2>Data Security</h2>

      <p>
        We take reasonable measures to protect the information submitted
        through our enquiry forms. However, no method of electronic
        transmission or storage can be guaranteed to be completely secure.
      </p>

      <h2>Data Retention</h2>

      <p>
        We retain enquiry information only for as long as reasonably necessary
        to respond to enquiries, manage follow-ups, maintain business records,
        or comply with applicable legal requirements.
      </p>

      <h2>Your Rights</h2>

      <p>You may contact us if you want to:</p>

      <ul>
        <li>Ask what personal information we have about you</li>
        <li>Request correction of inaccurate information</li>
        <li>Request deletion of your information, where applicable</li>
        <li>Ask us to stop contacting you regarding the enquiry</li>
      </ul>

      <h2>Contact Us</h2>

      <p>
        <strong>TechBeacon Solutions</strong>
        <br />
        Email: techbeacon.solutions@gmail.com
        <br />
        Phone: 9209652754
      </p>

      <p>
        By submitting an enquiry form, you acknowledge that you have read and
        understood this Privacy Policy and consent to the use of your
        information as described above.
      </p>
    </main>
    </div>
  );
}