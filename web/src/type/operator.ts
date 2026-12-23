export type OperatorStatus = "active" | "deactive";

export type Operator = {
  _id: string;
  name: string;
  phone: string;
  status: OperatorStatus;
};

export type ActiveOperatorOption = {
  _id: string;
  name: string;
  phone: string;
};
