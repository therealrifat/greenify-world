import { CustomerPaymentsTable } from "@/components/dashboard/customer-payments-table";
// import { DEMO_CUSTOMER_PAYMENTS } from "./demo-data";
import { customerPayments } from "@/lib/api/customer";
import { getLoggedInUserId } from "@/lib/user";

const PaymentsPage = async() => {
  const userId = await getLoggedInUserId()
  const payments = await customerPayments(userId)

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
