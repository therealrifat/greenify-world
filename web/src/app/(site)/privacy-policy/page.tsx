import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

const SECTIONS = [
  {
    title: "Information we collect",
    body: "When you create an account or request a pickup, we collect the details needed to provide the service, including your name, email address, phone number, service area, pickup address, waste categories, and estimated quantities.",
  },
  {
    title: "How we use your information",
    body: "We use your details to review and schedule collection requests, assign operators, record actual collection weights, issue invoices, and keep you updated on request status. We do not sell your personal information.",
  },
  {
    title: "Collection and payment records",
    body: "Request history, weight records, recycling notes, and payment status are stored against your account so you can review past collections and support can resolve any questions about a fee or pickup.",
  },
  {
    title: "Contact us",
    body: "For questions about your data or to request account updates, email hello@greenify.world or call +880 1712-345678.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-linear-to-b from-emerald-50/70 via-white to-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm">
            <ShieldCheck className="size-3.5 text-emerald-600" />
            Legal
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            This page explains how Greenify World handles the information you
            share while using our waste collection and recycling platform.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {SECTIONS.map(({ title, body }) => (
            <section
              key={title}
              className="rounded-2xl border border-emerald-100 bg-card p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-foreground">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-8">
          <Button variant="outline" render={<Link href="/" />}>
            <ArrowLeft />
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}
