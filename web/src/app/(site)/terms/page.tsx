import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";

const SECTIONS = [
  {
    title: "Service overview",
    body: "Greenify World provides an online platform for booking waste collection in supported service areas. Pickup availability depends on active areas, active waste categories, and operator scheduling.",
  },
  {
    title: "Estimates and final pricing",
    body: "Before submitting a request, you see an estimated fee based on the category rate per kilogram and your estimated quantity. The final collection fee is calculated from the actual weight recorded at collection and is payable before the request is completed.",
  },
  {
    title: "Customer responsibilities",
    body: "Please select the correct categories, provide accurate pickup details, and prepare materials according to the accepted items listed for each category. Keep dry recyclables clean and separate food scraps and e-waste into their own categories.",
  },
  {
    title: "Cancellations and support",
    body: "If you need to change or cancel a scheduled pickup, contact our team as early as possible at hello@greenify.world or +880 1712-345678 so we can coordinate with your assigned operator.",
  },
];

export default function TermsPage() {
  return (
    <main className="bg-linear-to-b from-emerald-50/70 via-white to-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm">
            <FileText className="size-3.5 text-emerald-600" />
            Legal
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            These terms describe how collection requests, pricing, payments, and
            recycling handling work on Greenify World.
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
