import {
  REQUEST_STATUS_FLOW,
  formatPickupStatusLabel,
  type RequestStatus,
} from "@/lib/pickup-request-format";

type RequestTimelineProps = {
  currentStatus: string;
};

export function RequestTimeline({ currentStatus }: RequestTimelineProps) {
  const currentIndex = REQUEST_STATUS_FLOW.indexOf(currentStatus as RequestStatus);
  const isKnownStatus = currentIndex >= 0;

  if (!isKnownStatus) {
    return (
      <div className="space-y-2">
        <p className="text-sm font-medium">Request timeline</p>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-500" />
          <span className="text-sm text-muted-foreground">
            Current status: {formatPickupStatusLabel(currentStatus)}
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
                {formatPickupStatusLabel(status)}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
