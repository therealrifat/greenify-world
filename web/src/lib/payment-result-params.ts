export type PaymentResultDetails = {
  transactionId?: string;
  bankTransactionId?: string;
  amount?: string;
  reason?: string;
};

type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  return trimmed ? trimmed.slice(0, 120) : undefined;
}

export function getPaymentResultDetails(
  params: RawSearchParams,
): PaymentResultDetails {
  return {
    transactionId:
      firstValue(params.tran_id) ?? firstValue(params.transactionId),
    bankTransactionId: firstValue(params.bank_tran_id),
    amount: firstValue(params.amount) ?? firstValue(params.total_amount),
    reason: firstValue(params.error) ?? firstValue(params.reason),
  };
}

export function hasPaymentResultDetails(
  details: PaymentResultDetails,
): boolean {
  return Object.values(details).some((value) => Boolean(value));
}
