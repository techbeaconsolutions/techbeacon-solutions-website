import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | TechBeacon Solutions",
  description:
    "How TechBeacon Solutions collects, uses and protects your information when you use our website or contact us.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | TechBeacon Solutions",
    description:
      "How TechBeacon Solutions collects, uses and protects your information when you use our website or contact us.",
    url: "https://techbeaconsolutions.com/privacy-policy",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "TechBeacon Solutions" }],
  },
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
        <br />
        <strong>Last updated:</strong> 29 December 2026
      </p>

      <p>
        TechBeacon Solutions (&ldquo;TechBeacon&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;) is a web development, software, SEO, digital
        marketing and AI automation business based in Pune, Maharashtra,
        India. This policy explains what personal information we collect when
        you use techbeaconsolutions.com or contact us through our
        advertisements, enquiry forms, WhatsApp, phone, email, Facebook,
        Instagram or LinkedIn, how we use it, and the choices you have.
      </p>

      <h2>Information We Collect</h2>

      <h3>Information you give us</h3>

      <p>
        When you submit our contact form, message us or call us, we may
        collect:
      </p>

      <ul>
        <li>Your name</li>
        <li>Email address and phone number</li>
        <li>The service you are interested in and your estimated budget</li>
        <li>
          The details of your enquiry and anything else you choose to share
        </li>
      </ul>

      <h3>Information collected automatically</h3>

      <p>
        When you visit our website, our analytics tool (Google Analytics 4)
        may collect usage information such as the pages you view, the links
        you click, your device and browser type, your approximate location,
        and the website you came from. It uses cookies or similar
        identifiers. We also record when you click our WhatsApp, phone or
        email links or submit the contact form, so we can understand which
        parts of the site are useful.
      </p>

      <h2>How We Use Your Information</h2>

      <ul>
        <li>To respond to your enquiry and send you a quotation or proposal</li>
        <li>To provide, manage and support the services you request</li>
        <li>
          To follow up about your enquiry, and to contact you about related
          services where you have asked us to
        </li>
        <li>To understand how the website is used and to improve it</li>
        <li>
          To keep business records and to meet legal or tax requirements
        </li>
      </ul>

      <p>We do not sell your personal information.</p>

      <h2>Cookies and Analytics</h2>

      <p>
        We use Google Analytics 4 to measure website traffic. You can limit
        or block cookies in your browser settings, or use Google&rsquo;s
        opt-out tools, and the website will still work. Our social media
        buttons and any links to Facebook, Instagram, LinkedIn or WhatsApp
        take you to services run by other companies, which have their own
        privacy policies.
      </p>

      <h2>Who We Share Information With</h2>

      <p>We share information only where it is needed, with:</p>

      <ul>
        <li>
          Service providers that help us run the website and handle
          enquiries, such as our email delivery service (EmailJS), website
          hosting provider, Google (analytics) and WhatsApp (messaging)
        </li>
        <li>
          Professional advisers or authorities, where the law requires it
        </li>
      </ul>

      <p>
        Some of these providers may process information on servers outside
        India. We expect them to protect it appropriately.
      </p>

      <h2>Property Enquiries</h2>

      <p>
        From time to time TechBeacon Solutions runs advertisements for a
        commercial office available for rent, on behalf of the property owner.
        If you enquire about that property, we use your details to contact you,
        provide property details and arrange a site visit. Because the
        advertisement is run on the owner&rsquo;s behalf, your enquiry
        information may be shared with the person responsible for handling the
        property enquiry so that they can contact you about the office. We
        share it only for that purpose.
      </p>

      <h2>Data Security</h2>

      <p>
        We take reasonable measures to protect the information you submit
        through our forms and channels. However, no method of electronic
        transmission or storage can be guaranteed to be completely secure.
      </p>

      <h2>How Long We Keep Information</h2>

      <p>
        We keep enquiry information only for as long as reasonably necessary
        to respond to you, manage follow-ups, maintain business records or
        comply with legal requirements, and then delete or anonymise it.
      </p>

      <h2>Your Rights</h2>

      <p>You may contact us at any time to:</p>

      <ul>
        <li>Ask what personal information we hold about you</li>
        <li>Ask us to correct information that is wrong</li>
        <li>Ask us to delete your information, where applicable</li>
        <li>Withdraw your consent or ask us to stop contacting you</li>
      </ul>

      <p>
        We handle personal information in line with applicable Indian law. If
        you have a complaint, contact us first using the details below and we
        will respond as soon as we reasonably can.
      </p>

      <h2>Children</h2>

      <p>
        Our website and services are for businesses and are not directed at
        children. We do not knowingly collect personal information from anyone
        under 18.
      </p>

      <h2>Changes to This Policy</h2>

      <p>
        We may update this policy from time to time. The &ldquo;Last
        updated&rdquo; date above shows when it last changed.
      </p>

      <h2>Contact Us</h2>

      <p>
        <strong>TechBeacon Solutions</strong>
        <br />
        Pune, Maharashtra, India
        <br />
        Email: techbeacon.solutions@gmail.com
        <br />
        Phone: 9209652754
      </p>

      <p>
        By using our website or submitting an enquiry, you acknowledge that
        you have read and understood this Privacy Policy.
      </p>
    </main>
    </div>
  );
}