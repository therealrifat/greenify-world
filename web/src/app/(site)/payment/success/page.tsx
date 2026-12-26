import { PaymentResultCard } from "@/components/payment/payment-result-card";
import { getPaymentResultDetails } from "@/lib/payment-result-params";

type PaymentPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PaymentSuccessPage({
  searchParams,
}: PaymentPageProps) {
  const details = getPaymentResultDetails(await searchParams);

  return <PaymentResultCard status="success" details={details} />;
}
