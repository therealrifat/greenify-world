import { OperatorRecyclingPanel } from "@/components/dashboard/operator-recycling-panel";
import { DEMO_RECYCLING_CENTERS, DEMO_RECYCLING_RECORDS } from "./demo-data";

const RecyclingPage = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Recycling</h1>
        <p className="text-muted-foreground">
          Review collected waste and actual weights from completed pickups.
        </p>
      </div>

      <OperatorRecyclingPanel
        records={DEMO_RECYCLING_RECORDS}
        centers={DEMO_RECYCLING_CENTERS}
      />
    </div>
  );
};

export default RecyclingPage;
