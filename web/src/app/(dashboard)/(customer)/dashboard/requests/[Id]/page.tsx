import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { CustomerRequestPaymentDialog } from "@/components/dashboard/customer-request-payment-dialog";
import { RecycleSummaryCard } from "@/components/dashboard/recycle-summary-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { formatCurrency } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";
import { recycleDetails, requestPickupDetails } from "@/lib/api/customer";

import { formatDates, formatId } from "../page";

const REQUEST_STATUS_FLOW = [
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
] as const;

type RequestStatus = (typeof REQUEST_STATUS_FLOW)[number];

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value.includes("T") ? value : `${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}



function formatStatusLabel(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getEstimatedWeightKg(items: PickupRequestRecord["items"]) {
  return items.reduce((sum, item) => sum + item.quantityKg, 0);
}

function getWasteCategories(items: PickupRequestRecord["items"]) {
  return Array.from(new Set(items.map((item) => item.name))).join(", ");
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}

function RequestTimeline({ currentStatus }: { currentStatus: string }) {
  const currentIndex = REQUEST_STATUS_FLOW.indexOf(
    currentStatus as RequestStatus,
  );
  const isKnownStatus = currentIndex >= 0;

  if (!isKnownStatus) {
    return (
      <div className="space-y-2">
        <p className="text-sm font-medium">Request timeline</p>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-500" />
          <span className="text-sm text-muted-foreground">
            Current status: {formatStatusLabel(currentStatus)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Request timeline</p>
      <ol className="grid gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {REQUEST_STATUS_FLOW.map((status, index) => {
          const isComplete = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li key={status} className="flex items-start gap-3 sm:block sm:space-y-2">
              <div className="flex items-center sm:w-full">
                <span
                  className={[
                    "flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-medium",
                    isComplete || isCurrent
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground",
                  ].join(" ")}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                {index < REQUEST_STATUS_FLOW.length - 1 ? (
                  <span
                    className={[
                      "ml-3 hidden h-px flex-1 sm:block",
                      isComplete ? "bg-primary" : "bg-border",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <p
                className={[
                  "text-xs leading-5",
                  isCurrent
                    ? "font-medium text-foreground"
                    : isComplete
                      ? "text-foreground"
                      : "text-muted-foreground",
                ].join(" ")}
              >
                {formatStatusLabel(status)}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function RequestNotFound() {
  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        className="w-fit px-0"
        render={<Link href="/dashboard/requests" />}
      >
        <ArrowLeft />
        Back to requests
      </Button>
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-lg font-medium">Request not found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            The pickup request you are looking for does not exist in the demo
            data.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function PickupDetailsCard({ request }: { request: PickupRequestRecord }) {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Pickup details</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <dl className="grid gap-6 sm:grid-cols-2">
          <DetailItem label="Request number" value={formatId(request._id)} />
          <DetailItem label="Requested on" value={formatDates(request.createdAt)} />
          <DetailItem
            label="Pickup address"
            value={`${request.address}, ${request.areaName}`}
          />
          <DetailItem
            label="Scheduled pickup date"
            value={`${formatDate(request.pickupDate)} (${request.timeSlot})`}
          />
          <DetailItem
            label="Assigned operator information"
            value={
              request.assignedOperator ? (
                <div className="space-y-0.5">
                  <p>{request.assignedOperator.name}</p>
                  <p className="text-muted-foreground">
                    {request.assignedOperator.phone}
                  </p>
                </div>
              ) : (
                "Not assigned"
              )
            }
          />
          <div className="sm:col-span-2">
            <DetailItem
              label="Pickup instructions"
              value={request.instructions || "No pickup instructions"}
            />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

function WasteBreakdownCard({ request }: { request: PickupRequestRecord }) {
  const estimatedWeightKg = getEstimatedWeightKg(request.items);
  const wasteCategories = getWasteCategories(request.items);

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Waste details breakdown</CardTitle>
        <p className="text-sm text-muted-foreground">
          Waste categories: {wasteCategories}
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead className="text-right">Estimated</TableHead>
              <TableHead className="text-right">Actual</TableHead>
              <TableHead className="text-right">Price / kg</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {request.items.map((item, index) => (
              <TableRow key={`${item.categoryId}-${index}`}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-right">
                  {(item.quantityKg)}
                </TableCell>
                <TableCell className="text-right">
                  {item.actualWeightKg === null
                    ? "—"
                    : (item.actualWeightKg)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(item.unitPrice)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(item.estimatedFee)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell className="text-right">
                {(estimatedWeightKg)}
              </TableCell>
              <TableCell className="text-right">
                {request.actualCollectedWeightKg === null
                  ? "Not collected yet"
                  : (request.actualCollectedWeightKg)}
              </TableCell>
              <TableCell className="text-right text-muted-foreground">—</TableCell>
              <TableCell className="text-right">
                {formatCurrency(request.estimatedCollectionFee)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  );
}

function ActionsCard({ request }: { request: PickupRequestRecord }) {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        <dl className="grid gap-6 sm:grid-cols-2">
          <DetailItem
            label="Collection status"
            value={<StatusBadge status={request.request} kind="request" />}
          />
          <DetailItem
            label="Payment status"
            value={<StatusBadge status={request.payment} kind="payment" />}
          />
          <DetailItem
            label="Estimated collection fee"
            value={formatCurrency(request.estimatedCollectionFee)}
          />
          <DetailItem
            label="Final collection fee"
            value={
              request.finalCollectionFee === null
                ? "Not finalized"
                : formatCurrency(request.finalCollectionFee)
            }
          />
          <div className="sm:col-span-2">
            <DetailItem
              label="Collection notes"
              value={request.collectionNotes || "No collection notes"}
            />
          </div>
        </dl>

        {request.request === "AWAITING_PAYMENT" ? (
          <div className="border-t pt-6">
            <CustomerRequestPaymentDialog request={request} />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

const RequestDetails = async ({
  params,
}: {
  params: Promise<{ Id: string }>;
}) => {
  const { Id } = await params;

  let request: PickupRequestRecord | null = null;
  try {
    const result = await requestPickupDetails(Id);
    request =
      result && typeof result === "object" && "data" in result && result.data
        ? (result.data as PickupRequestRecord)
        : ((result as PickupRequestRecord | null) ?? null);
  } catch {
    request = null;
  }

  if (!request || !request._id) {
    return <RequestNotFound />;
  }

  const recycleSummary =
    request.request === "COMPLETED"
      ? await recycleDetails(request._id)
      : undefined;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Button
          variant="ghost"
          className="w-fit px-0"
          render={<Link href="/dashboard/requests" />}
        >
          <ArrowLeft />
          Back to requests
        </Button>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              {request.requestNumber}
            </p>
            <h1 className="text-2xl font-semibold">Request details</h1>
            <p className="text-muted-foreground">
              Review the pickup and collection information for this request.
            </p>
          </div>
          <Button render={<Link href="/dashboard/request-pickup" />}>
            <Plus />
            Request pickup
          </Button>
        </div>

        <RequestTimeline currentStatus={request.request} />
      </div>

      <PickupDetailsCard request={request} />
      <WasteBreakdownCard request={request} />
      {recycleSummary ? <RecycleSummaryCard summary={recycleSummary} /> : null}
      <div className="flex justify-end">
        <div className="w-full lg:max-w-xl">
          <ActionsCard request={request} />
        </div>
      </div>
    </div>
  );
};

export default RequestDetails;
