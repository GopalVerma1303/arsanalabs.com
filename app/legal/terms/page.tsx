import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Terms of Service - Arsana Labs | SaaS Development & Software Consulting",
  description: "Terms of Service for Arsana Labs products and services",
};

export default function TermsPage() {
  return (
    <div className="container max-w-4xl py-12 md:py-16 lg:py-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Terms of Service
          </h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="prose prose-gray max-w-none dark:prose-invert">
          <section className="space-y-4">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the services provided by Arsana Labs, you
              agree to be bound by these Terms of Service. If you do not agree
              to these terms, please do not use our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2>2. Description of Services</h2>
            <p>
              Arsana Labs provides software development services, SaaS products,
              and consulting services. Our services include but are not limited
              to:
            </p>
            <ul>
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>App Development</li>
              <li>ML & AI Development</li>
              <li>Web3 & Blockchain Solutions</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>3. User Responsibilities</h2>
            <p>Users of our services agree to:</p>
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of their account</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Not engage in any activity that disrupts our services</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>4. Intellectual Property</h2>
            <p>
              All content, features, and functionality of our services are owned
              by Arsana Labs and are protected by international copyright,
              trademark, and other intellectual property laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2>5. Limitation of Liability</h2>
            <p>
              Arsana Labs shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages resulting from your
              use of our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2>6. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. We will
              notify users of any material changes through our website or via
              email.
            </p>
          </section>

          <section className="space-y-4">
            <h2>7. Contact Information</h2>
            <p>
              For any questions regarding these Terms of Service, please contact
              us at:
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
