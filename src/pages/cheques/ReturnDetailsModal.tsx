import { useState } from 'react';
import { Select, Text } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { FormModal } from '@/components/FormModal';
import { toNotify } from '@/hooks/toNotify';
import { useAppDispatch } from '@/store/hooks';
import { type Cheque, setReturnDetails } from '@/store/chequeSlice/chequeSlice';
import { toYmd } from '@/utils/format';
import { RETURN_REASONS } from './returnReasons';

type Props = { cheque: Cheque; onClose: () => void; onSaved: () => void };

export const ReturnDetailsModal = ({ cheque, onClose, onSaved }: Props) => {
  const dispatch = useAppDispatch();
  const [reason, setReason] = useState<string | null>(cheque.returnReason ?? null);
  const [noticeDate, setNoticeDate] = useState<string | null>(
    toYmd(new Date(cheque.returnNoticeDate ?? new Date())),
  );
  const [demandDate, setDemandDate] = useState<string | null>(
    cheque.demandDate ? toYmd(new Date(cheque.demandDate)) : null,
  );
  const [tried, setTried] = useState(false);
  const [loading, setLoading] = useState(false);
  const missing = [...(reason ? [] : ['Reason']), ...(noticeDate ? [] : ['Return notice date'])];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (missing.length) return;
    setLoading(true);
    try {
      await dispatch(
        setReturnDetails({
          id: cheque._id,
          reason: reason!,
          noticeDate: toYmd(new Date(noticeDate!)),
          ...(demandDate && { demandDate: toYmd(new Date(demandDate)) }),
        }),
      ).unwrap();
      toNotify('Return details saved', `Cheque ${cheque.chequeNumber}.`, 'SUCCESS');
      onSaved();
    } catch (err) {
      toNotify("Couldn't save the return details", err as string, 'ERROR');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormModal
      opened
      title="Return details"
      subject={cheque.chequeNumber}
      submitLabel="Save"
      loading={loading}
      dirty={false}
      errorLabels={tried ? missing : []}
      onSubmit={submit}
      onClose={onClose}
    >
      <Select
        label="Reason on the bank's memo"
        withAsterisk
        placeholder="Select reason"
        comboboxProps={{ withinPortal: false }}
        data={RETURN_REASONS}
        value={reason}
        onChange={setReason}
        error={tried && !reason && 'Select a reason'}
      />
      <DateInput
        label="Bank's return notice date"
        withAsterisk
        maxDate={new Date()}
        value={noticeDate}
        onChange={setNoticeDate}
        error={tried && !noticeDate && 'Select the date'}
      />
      <DateInput
        label="Written demand sent on"
        placeholder="Not sent yet"
        clearable
        minDate={noticeDate ?? undefined}
        maxDate={new Date()}
        value={demandDate}
        onChange={setDemandDate}
      />
      <Text size="sm" c="dimmed">
        Send the demand within 90 days of the notice. The drawer then has 90 days to pay, and a
        complaint must be filed within 30 days after that. Confirm the dates with your lawyer.
      </Text>
    </FormModal>
  );
};
