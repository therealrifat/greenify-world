import { OperatorRecyclingPanel } from "@/components/dashboard/operator-recycling-panel";
import { getRecycleRequest } from "@/lib/api/operator";
import { getLoggedInUserId } from "@/lib/user";
import { DEMO_RECYCLING_CENTERS } from "./demo-data";

const RecyclingPage = async () => {
  const loggedUserId = await getLoggedInUserId();
  const recycleRecord = loggedUserId
    ? await getRecycleRequest(loggedUserId)
    : [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Recycling</h1>
        <p className="text-muted-foreground">
          Review collected waste and actual weights from completed pickups.
        </p>
      </div>

      <OperatorRecyclingPanel
        records={recycleRecord}
        centers={DEMO_RECYCLING_CENTERS}
      />
    </div>
  );
};

export default RecyclingPage;
