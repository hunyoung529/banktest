import { BlockStatusView } from '@/components/block-status-view';

export default function CreditBlockStatusPage() {
  return (
    <BlockStatusView
      headerTitle="여신거래 안심차단 서비스 조회 완료"
      serviceTitle="여신거래 안심차단 서비스"
      subtitleLine1="불법 여신거래가"
      subtitleLine2="안전하게 차단되고 있어요."
    />
  );
}
