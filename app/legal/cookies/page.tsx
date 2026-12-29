import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy - Arsana Labs | SaaS Development & Software Consulting",
  description: "Cookie Policy for Arsana Labs products and services",
};

export default function CookiePage() {
  return (
    <div className="container max-w-4xl py-12 md:py-16 lg:py-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Cookie Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="prose prose-gray max-w-none dark:prose-invert">
          <section className="space-y-4">
            <h2>1. What Are Cookies</h2>
            <p>
              Cookies are small text files that are placed on your device when
              you visit our website. They help us provide you with a better
              experience and allow us to improve our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2>2. Types of Cookies We Use</h2>
            <p>We use the following types of cookies:</p>
            <ul>
              <li>
                <strong>Essential Cookies:</strong> Required for the website to
                function properly
              </li>
              <li>
                <strong>Analytics Cookies:</strong> Help us understand how
                visitors interact with our website
              </li>
              <li>
                <strong>Functionality Cookies:</strong> Remember your
                preferences and settings
              </li>
              <li>
                <strong>Marketing Cookies:</strong> Used to deliver relevant
                advertisements
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>3. How We Use Cookies</h2>
            <p>We use cookies to:</p>
            <ul>
              <li>Remember your preferences and settings</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Improve our website&apos;s performance</li>
              <li>Provide personalized content and advertisements</li>
              <li>Ensure security and prevent fraud</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>4. Third-Party Cookies</h2>
            <p>
              We may use third-party services that place cookies on your device.
              These include:
            </p>
            <ul>
              <li>Analytics services (e.g., Google Analytics)</li>
              <li>Advertising networks</li>
              <li>Social media platforms</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>5. Managing Cookies</h2>
            <p>
              You can control and manage cookies through your browser settings.
              Please note that disabling certain cookies may affect the
              functionality of our website.
            </p>
            <p>To manage cookies in your browser:</p>
            <ul>
              <li>Chrome: Settings → Privacy and Security → Cookies</li>
              <li>Firefox: Options → Privacy & Security → Cookies</li>
              <li>Safari: Preferences → Privacy → Cookies</li>
              <li>Edge: Settings → Privacy, search, and services → Cookies</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2>6. Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time. We will notify
              you of any changes by posting the new policy on this page.
            </p>
          </section>

          <section className="space-y-4">
            <h2>7. Contact Us</h2>
            <p>
              If you have any questions about our Cookie Policy, please contact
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
