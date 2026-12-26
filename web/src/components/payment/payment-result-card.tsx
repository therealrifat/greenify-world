import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Home,
  Mail,
  RotateCcw,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  hasPaymentResultDetails,
  type PaymentResultDetails,
} from "@/lib/payment-result-params";

type PaymentStatus = "success" | "failure" | "cancel";

type StatusCopy = {
  icon: LucideIcon;
  badge: string;
  title: string;
  description: string;
  iconClassName: string;
};

const STATUS_COPY: Record<PaymentStatus, StatusCopy> = {
  success: {
    icon: CheckCircle2,
    badge: "Payment complete",
    title: "Payment successful",
    description:
      "Thank you! Your collection fee has been received and your pickup request is moving forward.",
    iconClassName:
      "bg-emerald-100 text-emerald-700 ring-emerald-200",
  },
  failure: {
    icon: XCircle,
    badge: "Payment unsuccessful",
    title: "Payment failed",
    description:
      "We couldn't complete this payment. You can retry from your request details or contact our support team if the issue continues.",
    iconClassName: "bg-rose-100 text-rose-700 ring-rose-200",
  },
  cancel: {
    icon: CircleAlert,
    badge: "Payment cancelled",
    title: "Payment cancelled",
    description:
      "You cancelled the payment before completion. Your request is still waiting for payment whenever you are ready.",
    iconClassName: "bg-amber-100 text-amber-700 ring-amber-200",
  },
};

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="break-all text-right font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

export function PaymentResultCard({
  status,
  details,
}: {
  status: PaymentStatus;
  details?: PaymentResultDetails;
}) {
  const { icon: Icon, badge, title, description, iconClassName } =
    STATUS_COPY[status];
  const showDetails = Boolean(details && hasPaymentResultDetails(details));

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-linear-to-br from-emerald-50/70 via-white to-lime-50/60 px-4 py-14 sm:px-6">
      <div className="w-full max-w-lg rounded-3xl bg-card p-8 text-center shadow-xl shadow-emerald-950/10 ring-1 ring-foreground/10 sm:p-10">
        <div className="relative mx-auto w-fit">
          <div
            aria-hidden="true"
            className={cn(
              "animate-pulse-glow absolute inset-0 rounded-full opacity-40 blur-2xl",
              status === "success" ? "bg-emerald-400" : status === "failure" ? "bg-rose-400" : "bg-amber-400",
            )}
          />
          <div
            className={cn(
              "relative flex size-20 items-center justify-center rounded-full ring-4",
              iconClassName,
            )}
          >
            <Icon className="size-10" strokeWidth={1.8} />
          </div>
        </div>

        <p className="mt-6 text-xs font-semibold tracking-widest text-emerald-700 uppercase">
          {badge}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
          {description}
        </p>

        {showDetails && details ? (
          <div className="mt-7 space-y-2.5 rounded-2xl border bg-muted/30 px-5 py-4 text-left">
            {details.transactionId ? (
              <DetailRow label="Transaction ID" value={details.transactionId} />
            ) : null}
            {details.bankTransactionId ? (
              <DetailRow
                label="Bank reference"
                value={details.bankTransactionId}
              />
            ) : null}
            {details.amount ? (
              <DetailRow label="Amount" value={`৳ ${details.amount}`} />
            ) : null}
            {details.reason ? (
              <DetailRow label="Reason" value={details.reason} />
            ) : null}
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {status === "success" ? (
            <Button size="lg" render={<Link href="/dashboard/requests" />}>
              <CheckCircle2 />
              View My Requests
            </Button>
          ) : (
            <Button size="lg" render={<Link href="/dashboard/requests" />}>
              <RotateCcw />
              {status === "failure" ? "Try Again" : "Back to My Requests"}
            </Button>
          )}

          <Button
            size="lg"
            variant="outline"
            render={<Link href="/dashboard/payments" />}
          >
            <CreditCard />
            Payment History
          </Button>

          {status === "failure" ? (
            <Button
              size="lg"
              variant="ghost"
              render={<a href="mailto:hello@greenify.world" />}
            >
              <Mail />
              Contact Support
            </Button>
          ) : (
            <Button
              size="lg"
              variant="ghost"
              render={<Link href="/" />}
            >
              <Home />
              Back to Home
            </Button>
          )}
        </div>

        {status === "cancel" ? (
          <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowLeft className="size-3.5" />
            Need help? Email hello@greenify.world
          </p>
        ) : null}
      </div>
    </div>
  );
}
