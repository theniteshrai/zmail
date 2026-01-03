import Link from "next/link";
import { Mail, Phone, MapPin, Twitter, Facebook, Linkedin, Instagram } from "lucide-react";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-light">
                <span className="text-xl font-bold text-white">Z</span>
              </div>
              <span className="text-2xl font-bold">ZenMail</span>
            </div>
            <p className="text-text-light text-sm mb-4">
              Enterprise-grade business email hosting with advanced security
              and 24/7 support.
            </p>
            <div className="flex space-x-4">
              <a
                href={SOCIAL_LINKS.TWITTER}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/startup"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  Email for Startups
                </Link>
              </li>
              <li>
                <Link
                  href="/business"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  Email for Business
                </Link>
              </li>
              <li>
                <Link
                  href="/enterprise"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  Enterprise Email
                </Link>
              </li>
              <li>
                <Link
                  href="/domains"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  Domain Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/resellers"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  Reseller Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Security Tools</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/tools/dmarc"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  DMARC Analyzer
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/spf"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  SPF Checker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/dkim"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  DKIM Validator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/mx"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  MX Lookup
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/blacklist"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  Blacklist Checker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/whois"
                  className="text-text-light hover:text-primary transition-colors"
                >
                  WHOIS Lookup
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${CONTACT_INFO.EMAIL}`}
                  className="text-text-light hover:text-primary transition-colors"
                >
                  {CONTACT_INFO.EMAIL}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <a
                  href={`tel:${CONTACT_INFO.PHONE}`}
                  className="text-text-light hover:text-primary transition-colors"
                >
                  {CONTACT_INFO.PHONE}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-text-light">{CONTACT_INFO.ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-text-light">
              © {currentYear} Zen TechSystems. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link
                href="/privacy"
                className="text-text-light hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-text-light hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-text-light hover:text-primary transition-colors"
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
