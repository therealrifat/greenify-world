import { CustomerPaymentsTable } from "@/components/dashboard/customer-payments-table";
import { DEMO_CUSTOMER_PAYMENTS } from "./demo-data";

const PaymentsPage = () => {
  const payments = DEMO_CUSTOMER_PAYMENTS;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">My Payments</h1>
        <p className="text-muted-foreground">
          Review your payment history and transaction details.
        </p>
      </div>

      <CustomerPaymentsTable payments={payments} />
    </div>
  );
};

export default PaymentsPage;
