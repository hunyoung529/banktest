import { BlockStatusView } from '@/components/block-status-view';

export default function OpenBankingBlockStatusPage() {
  return (
    <BlockStatusView
      headerTitle="오픈뱅킹 안심차단 서비스 조회 완료"
      serviceTitle="오픈뱅킹 안심차단 서비스"
      subtitleLine1="오픈뱅킹 거래가"
      subtitleLine2="안전하게 차단되고 있어요."
      notices={[
        '금융결제원 오픈뱅킹 공동업무 시스템을 통해 조회된 실시간 결과입니다.',
        "가장 마지막 상태가 '해제' 인 경우 해제일자로부터 3개월 후 모든 이력은 자동으로 삭제됩니다.",
      ]}
    />
  );
}
