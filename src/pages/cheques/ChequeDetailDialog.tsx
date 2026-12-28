import { useState } from 'react';
import { Box, Button, Stack, Text } from '@mantine/core';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { DetailList } from '@/components/DetailList';
import { DetailDialog } from '@/components/DetailDialog';
import { ChequeLifecycleBadge } from '@/components/StatusBadge';
import { toNotify } from '@/hooks/toNotify';
import { useBusinessRules, ymdPlusDays } from '@/hooks/useBusinessRules';
import { useAppDispatch } from '@/store/hooks';
import { type Cheque, setChequeStatus } from '@/store/chequeSlice/chequeSlice';
import { bankDisplay, branchDisplay } from '@/utils/bankData';
import { formatDate, formatLkr } from '@/utils/format';
import { useCan } from '@/utils/permissions';
import { ReturnDetailsModal } from './ReturnDetailsModal';
import { RETURN_REASONS } from './returnReasons';

// The moves the backend allows from each status. TRANSFERRED is handled from the supplier payment.
const ACTIONS: Record<string, { status: string; label: string; destructive?: boolean }[]> = {
  RECEIVED: [{ status: 'DEPOSITED', label: 'Deposit' }],
  // Deposited cheques clear by themselves after the clearing date; "Mark cleared" is only to do it sooner.
  DEPOSITED: [
    { status: 'CLEARED', label: 'Mark cleared' },
    { status: 'RETURNED', label: 'Mark returned', destructive: true },
  ],
  // A return notice can still arrive after the cheque has cleared.
  CLEARED: [{ status: 'RETURNED', label: 'Mark returned', destructive: true }],
  // The customer asked for it to be deposited again.
  RETURNED: [{ status: 'DEPOSITED', label: 'Deposit again' }],
};

type Props = {
  cheque: Cheque | null;
  customerName: string;
  /** The sale's number, for a customer's cheque. */
  saleNo?: string;
  onClose: () => void;
  onChanged: () => void;
};

export const ChequeDetailDialog = ({ cheque, customerName, saleNo, onClose, onChanged }: Props) => {
  const can = useCan();
  const dispatch = useAppDispatch();
  const rules = useBusinessRules();
  const [action, setAction] = useState<{ status: string; label: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [returnForm, setReturnForm] = useState(false);

  const status = cheque?.status ?? 'RECEIVED';
  // A returned cheque already paid another way can't go to the bank again.
  const moves =
    can('received-cheque:update') && !cheque?.settledAmount ? (ACTIONS[status] ?? []) : [];

  const run = async () => {
    if (!cheque || !action) return;
    setLoading(true);
    try {
      await dispatch(
        setChequeStatus({
          id: cheque._id,
          status: action.status,
        }),
      ).unwrap();
      toNotify(
        'Cheque updated',
        `Cheque ${cheque.chequeNumber}: ${action.label.toLowerCase()}.`,
        'SUCCESS',
      );
      setAction(null);
      // A return goes straight on to its reason and date; the dialog closes after that.
      if (action.status === 'RETURNED') return setReturnForm(true);
      onClose();
      onChanged();
    } catch (e) {
      toNotify("Couldn't update the cheque", e as string, 'ERROR');
    } finally {
      setLoading(false);
    }
  };

  const closeReturnForm = () => {
    setReturnForm(false);
    onClose();
    onChanged();
  };
  const canUpdate = can('received-cheque:update');

  return (
    <>
      {cheque && returnForm && (
        <ReturnDetailsModal cheque={cheque} onClose={closeReturnForm} onSaved={closeReturnForm} />
      )}
      <DetailDialog
        opened={!!cheque && !action && !returnForm}
        onClose={onClose}
        title="Cheque details"
        subtitle={cheque ? `${cheque.chequeNumber} · ${formatLkr(cheque.amount)}` : undefined}
        actions={moves.map((m, i) => (
          <Button
            key={m.status}
            variant={i === 0 ? 'filled' : 'default'}
            color={m.destructive && i > 0 ? 'red' : undefined}
            onClick={() => {
              setAction(m);
            }}
          >
            {m.label}
          </Button>
        ))}
      >
        {cheque && (
          <Stack gap="md">
            <Box>
              <Text size="sm" c="dimmed">
                Status
              </Text>
              <Stack gap={6} mt={4} align="flex-start">
                <ChequeLifecycleBadge status={status} />
              </Stack>
              {status === 'TRANSFERRED' && (
                <Text size="sm" c="dimmed" mt={6}>
                  With a supplier. Clear, return or take it back from that order&apos;s payments.
                </Text>
              )}
            </Box>
            <DetailList
              groups={[
                [
                  {
                    label: cheque.partyType === 'other' ? 'Payer' : 'Customer',
                    value: customerName,
                  },
                  { label: 'Amount', value: formatLkr(cheque.amount) },
                  ...(cheque.partyType === 'other'
                    ? []
                    : [{ label: 'Sale', value: <span className="mono">{saleNo ?? '—'}</span> }]),
                  { label: 'Bank', value: bankDisplay(cheque.bankCode) },
                  { label: 'Branch', value: branchDisplay(cheque.bankCode, cheque.branchCode) },
                  {
                    label: 'Cheque date',
                    value: <span className="num">{formatDate(cheque.depositDate)}</span>,
                  },
                  {
                    label: 'Received on',
                    value: <span className="num">{formatDate(cheque.createdAt)}</span>,
                  },
                  {
                    label: 'Expected clearing',
                    value: <span className="num">{formatDate(cheque.expectedClearingDate)}</span>,
                  },
                ],
              ]}
            />
            {status === 'RETURNED' && (
              <Box>
                <Text className="eyebrow" mb="xs">
                  Return
                </Text>
                <Stack gap={2} align="flex-start">
                  <Text size="sm">
                    Reason:{' '}
                    {RETURN_REASONS.find((r) => r.value === cheque.returnReason)?.label ??
                      'not recorded'}
                  </Text>
                  <Text size="sm">
                    Bank&apos;s notice:{' '}
                    <span className="num">{formatDate(cheque.returnNoticeDate)}</span>
                  </Text>
                  <Text size="sm">
                    Written demand:{' '}
                    <span className="num">
                      {cheque.demandDate ? formatDate(cheque.demandDate) : 'not sent'}
                    </span>
                  </Text>
                  {canUpdate && (
                    <Button size="xs" variant="default" mt={4} onClick={() => setReturnForm(true)}>
                      Edit return details
                    </Button>
                  )}
                </Stack>
              </Box>
            )}
            {!!cheque.statusHistory?.length && (
              <Box>
                <Text className="eyebrow" mb="xs">
                  History
                </Text>
                <Stack gap={2}>
                  {[...cheque.statusHistory].reverse().map((h, i) => (
                    <Text key={i} size="sm">
                      {h.status.charAt(0) + h.status.slice(1).toLowerCase()} ·{' '}
                      <span className="num">{formatDate(h.at)}</span>
                      {h.byName ? ` · ${h.byName}` : ''}
                    </Text>
                  ))}
                </Stack>
              </Box>
            )}
          </Stack>
        )}
      </DetailDialog>

      <ConfirmDialog
        opened={!!cheque && !!action}
        title={action?.label ?? ''}
        confirmLabel={action?.label ?? 'Confirm'}
        destructive={action?.status === 'RETURNED'}
        trashIcon={false}
        loading={loading}
        onConfirm={run}
        onClose={() => setAction(null)}
      >
        Cheque <strong className="mono">{cheque?.chequeNumber}</strong> for{' '}
        <strong>{formatLkr(cheque?.amount)}</strong>: {action?.label.toLowerCase()}? This is
        recorded in the cheque&apos;s history.
        {action?.status === 'DEPOSITED' &&
          ` Expected to clear ${formatDate(ymdPlusDays(rules.depositClearingDays))}.`}
      </ConfirmDialog>
    </>
  );
};
