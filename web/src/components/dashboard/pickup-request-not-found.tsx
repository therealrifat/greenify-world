import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type PickupRequestNotFoundProps = {
  backHref: string;
  backLabel?: string;
  title?: string;
  message: string;
};

export function PickupRequestNotFound({
  backHref,
  backLabel = "Back to requests",
  title = "Request not found",
  message,
}: PickupRequestNotFoundProps) {
  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        className="w-fit px-0"
        render={<Link href={backHref} />}
      >
        <ArrowLeft />
        {backLabel}
      </Button>
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-lg font-medium">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}
