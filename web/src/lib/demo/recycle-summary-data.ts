export type RecycleSummaryRecord = {
  _id: string;
  loggedUserId: string;
  processingStatus: string;
  recyclingCenter: string;
  recyclingNote: string;
  request: "COMPLETED";
  totalNonRecycleWeight: number;
  totalRecycleWeight: number;
};

