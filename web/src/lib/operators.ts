export type OperatorStatus = "active" | "deactive";

export type Operator = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  assignedCollections: number;
  status: OperatorStatus;
};



export const DEMO_OPERATORS: Operator[] = [
  {
    _id: "op-1001",
    name: "Rahim Uddin",
    email: "rahim.uddin@greenify.world",
    phone: "+880 1711-000101",
    assignedCollections: 12,
    status: "active",
  },
  {
    _id: "op-1002",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@greenify.world",
    phone: "+880 1712-000202",
    assignedCollections: 8,
    status: "active",
  },
  {
    _id: "op-1003",
    name: "Kamal Hossain",
    email: "kamal.hossain@greenify.world",
    phone: "+880 1713-000303",
    assignedCollections: 5,
    status: "deactive",
  },
  {
    _id: "op-1004",
    name: "Farzana Akter",
    email: "farzana.akter@greenify.world",
    phone: "+880 1714-000404",
    assignedCollections: 0,
    status: "active",
  },
  {
    _id: "op-1005",
    name: "Sajib Ahmed",
    email: "sajib.ahmed@greenify.world",
    phone: "+880 1715-000505",
    assignedCollections: 3,
    status: "deactive",
  },
];
