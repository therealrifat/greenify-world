import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatusOverviewItem = {
  label: string;
  count: number;
};

type CustomerRequestStatusOverviewProps = {
  items: StatusOverviewItem[];
};

export function CustomerRequestStatusOverview({
  items,
}: CustomerRequestStatusOverviewProps) {
  const total = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>Request status overview</CardTitle>
        <p className="text-sm text-muted-foreground">
          See how your requests are progressing.
        </p>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        {items.map((item) => {
          const percentage = total === 0 ? 0 : (item.count / total) * 100;

          return (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium">{item.count}</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className="h-2 rounded-full bg-primary transition-all"
                  style={{ width: `${percentage}%` }}
                  aria-hidden="true"
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
