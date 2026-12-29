import Link from "next/link";
import { Logo } from "@/components/logo";
import {
  FaWhatsapp,
  FaTelegram,
  FaXTwitter,
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="contact-footer"
      className="border-t bg-background px-0 xl:px-10"
    >
      <div className="container px-4 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Company Info - Left Side */}
          <div className="max-w-md space-y-4">
            <div className="flex items-center gap-2">
              <Logo />
              <span className="font-poppins">Arsana Labs</span>
            </div>
            <p className="text-sm text-muted-foreground lg:w-3/4">
              We build human-first SaaS products and provide expert software
              consulting.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link
                href="mailto:contact@arsanalabs.com?subject=Project%20Inquiry&body=Hello%20Arsana%20Labs%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20you."
                className="hover:text-foreground"
              >
                contact@arsanalabs.com
              </Link>
            </div>
            <div className="flex gap-3">
              <Link
                href="https://wa.me/917060714365?text=Hello%20Arsana%20Labs%2C%20I%20would%20like%20to%20discuss%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaWhatsapp className="h-5 w-5" />
                <span className="sr-only">WhatsApp</span>
              </Link>
              <Link
                href="https://telegram.me/arsanalabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaTelegram className="h-5 w-5" />
                <span className="sr-only">Telegram</span>
              </Link>
              <Link
                href="https://twitter.com/arsanalabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaXTwitter className="h-5 w-5" />
                <span className="sr-only">X (Twitter)</span>
              </Link>
              <Link
                href="https://linkedin.com/company/arsanalabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaLinkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link
                href="https://github.com/arsanalabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaGithub className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href="https://www.facebook.com/profile.php?id=61576279468627"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaFacebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://www.instagram.com/arsanalabs/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <FaInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          {/* Links - Right Side */}
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
            <div className="space-y-4 min-w-[180px]">
              <h3 className="text-lg font-medium">Products</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="https://ui.arsanalabs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Arsana UI
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://easyer.arsanalabs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Arsana Easyer
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://sowa.arsanalabs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Arsana Sowa
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4 min-w-[180px]">
              <h3 className="text-lg font-medium">Services</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    App Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    ML & AI Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Web3 & Blockchain
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4 min-w-[180px]">
              <h3 className="text-lg font-medium">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/products"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-muted-foreground md:text-left">
              © {new Date().getFullYear()} Arsana Labs. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link
                href="/legal/terms"
                className="text-muted-foreground hover:text-foreground"
              >
                Terms of Service
              </Link>
              <Link
                href="/legal/privacy"
                className="text-muted-foreground hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/cookies"
                className="text-muted-foreground hover:text-foreground"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
