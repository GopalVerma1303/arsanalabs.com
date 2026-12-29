import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Privacy Policy - Arsana Labs | SaaS Development & Software Consulting",
  description: "Privacy Policy for Arsana Labs products and services",
};

export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl py-12 md:py-16 lg:py-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="prose prose-gray max-w-none dark:prose-invert">
          <section className="space-y-4">
            <h2>1. Introduction</h2>
            <p>
              At Arsana Labs, we are committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, and safeguard your
              information when you use our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2>2. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, including:
            </p>
            <ul>
              <li>Name and contact information</li>
              <li>Company information</li>
              <li>Payment information</li>
              <li>Communication preferences</li>
            </ul>
            <p>
              We also automatically collect certain information when you use our
              services, such as:
            </p>
            <ul>
              <li>Device information</li>
              <li>Log data</li>
              <li>Usage information</li>
              <li>Cookies and similar technologies</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide and maintain our services</li>
              <li>Process your transactions</li>
              <li>Send you updates and marketing communications</li>
              <li>Improve our services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>4. Information Sharing</h2>
            <p>
              We do not sell or rent your personal information to third parties.
              We may share your information with:
            </p>
            <ul>
              <li>Service providers who assist in our operations</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners with your consent</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>5. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your
              personal information. However, no method of transmission over the
              internet is 100% secure.
            </p>
          </section>

          <section className="space-y-4">
            <h2>6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of marketing communications</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>7. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us at:
            </p>
            <p>
              Email: hi@arsanalabs.com
              <br />
              Phone: +91 7060777365
              <br />
              Address: Sector 12, Chandigarh, India
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
