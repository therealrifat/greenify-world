import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, Phone, Recycle } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { categoryAnchorId } from "@/components/categories/collection-category";
import { getDashboardHref, type AppRole } from "@/lib/dashboard";
import { DEMO_ACTIVE_CATEGORIES } from "@/lib/demo-categories";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Waste Categories", href: "/waste-categories" },
  { label: "Request Pickup", href: "/dashboard/request-pickup" },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.2V13h2.7v8h3.6Z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm5-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM19.2 8.4c-.1-1.5-.5-2.8-1.6-3.9-1.1-1.1-2.4-1.5-3.9-1.6-1.5-.1-6.1-.1-7.6 0-1.5.1-2.8.5-3.9 1.6-1.1 1.1-1.5 2.4-1.6 3.9-.1 1.5-.1 6.1 0 7.6.1 1.5.5 2.8 1.6 3.9 1.1 1.1 2.4 1.5 3.9 1.6 1.5.1 6.1.1 7.6 0 1.5-.1 2.8-.5 3.9-1.6 1.1-1.1 1.5-2.4 1.6-3.9.1-1.5.1-6.1 0-7.6Zm-1.8 9.2c-.4 1-1.2 1.8-2.2 2.2-1.3.5-4.3.4-5.2.4s-3.9.1-5.2-.4c-1-.4-1.8-1.2-2.2-2.2-.5-1.3-.4-4.3-.4-5.2s-.1-3.9.4-5.2c.4-1 1.2-1.8 2.2-2.2 1.3-.5 4.3-.4 5.2-.4s3.9-.1 5.2.4c1 .4 1.8 1.2 2.2 2.2.5 1.3.4 4.3.4 5.2s.1 3.9-.4 5.2Z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M6.9 8.5H3.8V20h3.1V8.5ZM5.4 3.3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.2 13.4c0-3.4-1.8-5-4.2-5-1.9 0-2.8 1.1-3.3 1.8V8.5H9.6V20h3.1v-6.3c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V20h3V13.4Z",
  },
  {
    label: "X",
    href: "https://x.com",
    path: "M17.8 3.5h2.7l-5.9 6.8L21.5 20h-5.4l-4.2-5.6L7.1 20H4.4l6.3-7.2L3.5 3.5h5.5l3.8 5.1 5-5.1Zm-1 14.8h1.5L8 5.1H6.4l10.4 13.2Z",
  },
];

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
      {children}
    </h2>
  );
}

export function Footer({ role }: { role?: AppRole | null }) {
  const year = new Date().getFullYear();
  const quickLinks = [
    ...QUICK_LINKS,
    { label: "Dashboard", href: getDashboardHref(role) },
  ];

  return (
    <footer className="relative overflow-hidden bg-emerald-950 text-emerald-50">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-linear-to-r from-emerald-500 via-lime-400 to-teal-400"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Greenify World home">
              <BrandLogo className="size-11 rounded-xl bg-white/95 p-1" />
              <span className="text-lg font-semibold tracking-tight text-white">
                Greenify World
              </span>
            </Link>
            <p className="text-sm leading-6 text-emerald-100/75">
              Greenify World connects homes and businesses with dependable waste
              pickup, transparent collection weights, and responsible recycling
              - all from one easy platform.
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-lime-300">
              <Recycle className="size-4" />
              Simple to request. Easy to track. Better for the planet.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-emerald-100 transition-colors hover:border-lime-300/50 hover:bg-emerald-800 hover:text-lime-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="size-4"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-emerald-100/75 transition-colors hover:text-lime-300"
                  >
                    {label}
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <FooterHeading>Waste Categories</FooterHeading>
            <ul className="space-y-2.5 text-sm">
              {DEMO_ACTIVE_CATEGORIES.map((category) => (
                <li key={category._id}>
                  <Link
                    href={`/waste-categories#${categoryAnchorId(category.name)}`}
                    className="text-emerald-100/75 transition-colors hover:text-lime-300"
                  >
                    {category.name} Collection
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <FooterHeading>Contact Us</FooterHeading>
            <ul className="space-y-3 text-sm text-emerald-100/75">
              <li>
                <a
                  href="mailto:hello@greenify.world"
                  className="flex items-start gap-2.5 transition-colors hover:text-lime-300"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-lime-300" />
                  <span>hello@greenify.world</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801712345678"
                  className="flex items-start gap-2.5 transition-colors hover:text-lime-300"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-lime-300" />
                  <span>+880 1712-345678</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-lime-300" />
                <span>Daily, 8:00 AM - 8:00 PM</span>
              </li>
            </ul>
            <p className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-xs leading-5 text-emerald-100/65">
              Need help with a pickup or payment? Reach out and our team will
              guide you through your request.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-emerald-100/65 sm:flex-row">
          <p>&copy; {year} Greenify World. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-lime-300"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-lime-300">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
