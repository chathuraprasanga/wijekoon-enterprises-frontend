import type { Customer } from '@/store/customerSlice/customerSlice';
import type { SalePaymentMethod } from '@/store/saleSlice/saleSlice';

export const PAYMENT_LABELS: Record<SalePaymentMethod, string> = {
  cash: 'Cash',
  credit: 'Credit',
  cheque: 'Cheque',
  split: 'Split',
};

export const customerName = (c?: Customer) =>
  c ? `${c.firstName} ${c.lastName ?? ''}`.trim() : 'Unknown customer';

/** The credit part of the sale. What the customer owes in all is `saleUnpaid`. */
export const saleOutstanding = (s: { payments?: { method: string; amount: number }[] }) =>
  s.payments?.find((p) => p.method === 'credit')?.amount ?? 0;

type WithCheques = {
  cheques?: { chequeNumber: string; amount: number; settledAmount?: number; status?: string }[];
};

/** Cheques of the sale that came back returned: that money is unpaid again. */
export const returnedCheques = (s: WithCheques) =>
  (s.cheques ?? []).filter((c) => c.status === 'RETURNED');

/** What is still unpaid: credit plus returned cheque money not paid again (same as the server). */
export const saleUnpaid = (
  s: Parameters<typeof saleOutstanding>[0] & WithCheques & { netTotal: number },
) => {
  const open = returnedCheques(s).reduce((sum, c) => sum + c.amount - (c.settledAmount ?? 0), 0);
  const chequePart = s.payments?.find((p) => p.method === 'cheque')?.amount ?? 0;
  const bounced = s.payments?.length ? Math.min(open, chequePart) : open;
  return Math.min(s.netTotal, Math.round((saleOutstanding(s) + bounced) * 100) / 100);
};

/** The cheque a payment-history line belongs to (by number, else by amount). */
export const chequeOfPayment = (
  s: WithCheques,
  p: { method: string; amount: number; reference?: string },
) =>
  p.method === 'cheque'
    ? (s.cheques ?? []).find((c) =>
        p.reference ? c.chequeNumber === p.reference : c.amount === p.amount,
      )
    : undefined;
