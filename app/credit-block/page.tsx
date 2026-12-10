'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Home,
  Mail,
  Link2,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

function BlueShieldBadge({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3.5L7.5 8.5V18.8C7.5 27.1 12.9 33.9 20 36.5C27.1 33.9 32.5 27.1 32.5 18.8V8.5L20 3.5Z"
        fill="url(#shieldGrad)"
      />
      <path
        d="M14.8 20.1L18.4 23.7L25.6 16.5"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="shieldGrad" x1="10" y1="5" x2="30" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F8BFF" />
          <stop offset="1" stopColor="#1976F3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function CreditBlockGuidePage() {
  const router = useRouter();
  const [faqOpen, setFaqOpen] = useState(true);
  const [noticeOpen, setNoticeOpen] = useState(true);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2200);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('링크가 복사되었습니다.');
    } catch {
      showToast('링크가 복사되었습니다.');
    }
  };

  const handleShareChannel = (channel: string) => {
    showToast(`${channel} 공유를 준비하고 있습니다.`);
  };

  return (
    <div className="min-h-screen max-w-[430px] mx-auto bg-white relative pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#EEF2F7] px-3 h-14 flex items-center justify-between">
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="뒤로가기"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0E1014] hover:bg-gray-100 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[17px] font-bold text-[#0E1014] truncate">
            여신거래 안심차단 서비스 안내
          </h1>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => showToast('안심차단 서비스가 정상 적용 중입니다.')}
            aria-label="AI 안내"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0E1014] hover:bg-gray-100 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 stroke-[1.75]" />
          </button>
          <Link
            href="/"
            aria-label="홈으로 이동"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0E1014] hover:bg-gray-100"
          >
            <Home className="w-5 h-5 stroke-[1.75]" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Section 1: 서비스 소개 */}
        <section className="px-5 pt-7 pb-8 bg-white">
          <h2 className="text-[21px] font-bold text-[#0E1014] tracking-tight leading-snug">
            여신거래 안심 차단 서비스란?
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
            보이스피싱을 통한 불법 대출 피해를 예방하기 위해 금융위원회와 금융감독원이 주관하여
            신규 여신거래를 사전에 차단하는 서비스를 만들었어요.
          </p>

          {/* Info Sharing Diagram Card (Light Theme) */}
          <div className="mt-6 bg-[#EAF1FB] border border-[#DCE7F7] rounded-[28px] px-4 pt-6 pb-5">
            {/* Top Pills */}
            <div className="flex justify-center gap-3">
              <span className="bg-[#3B6EF6] text-white text-[13px] font-semibold px-5 py-2 rounded-full shadow-sm">
                카드사
              </span>
              <span className="bg-[#3B6EF6] text-white text-[13px] font-semibold px-5 py-2 rounded-full shadow-sm">
                보험사
              </span>
            </div>

            {/* Middle Row: 은행 - Center Circle - 우체국 */}
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="bg-[#3B6EF6] text-white text-[13px] font-semibold px-5 py-2 rounded-full shadow-sm -mt-8 shrink-0">
                은행
              </span>

              <div className="relative w-[132px] h-[132px] rounded-full bg-white shadow-[0_8px_24px_rgba(25,118,243,0.16)] border-2 border-[#DBEAFE] flex flex-col items-center justify-center shrink-0">
                {/* Orbit arrow accents */}
                <span
                  className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[5px] border-y-transparent border-r-[7px] border-r-[#3B6EF6]"
                  aria-hidden="true"
                />
                <span
                  className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[5px] border-y-transparent border-l-[7px] border-l-[#3B6EF6]"
                  aria-hidden="true"
                />
                <BlueShieldBadge className="w-10 h-10" />
                <div className="mt-1 text-[13.5px] font-bold text-[#1D4ED8] leading-tight text-center">
                  안심 차단
                  <br />
                  정보공유
                </div>
              </div>

              <span className="bg-[#3B6EF6] text-white text-[13px] font-semibold px-4 py-2 rounded-full shadow-sm -mt-8 shrink-0">
                우체국
              </span>
            </div>

            {/* Bottom White Pills */}
            <div className="mt-4 flex justify-center gap-2.5">
              <span className="bg-white text-[#1D4ED8] text-[13px] font-bold px-4 py-2.5 rounded-full shadow-[0_4px_14px_rgba(25,118,243,0.12)] border border-[#DBEAFE]">
                한국신용정보원
              </span>
              <span className="bg-white text-[#1D4ED8] text-[13px] font-bold px-4 py-2.5 rounded-full shadow-[0_4px_14px_rgba(25,118,243,0.12)] border border-[#DBEAFE]">
                신용정보 회사
              </span>
            </div>
          </div>

          {/* Floating Tilted Threat Pills */}
          <div className="mt-4 flex items-center justify-center gap-1.5 px-1 flex-wrap">
            <span className="inline-block bg-[#FFF0F1] border border-[#FFD6D9] text-[#E11D48] text-[13px] font-bold px-3.5 py-1.5 rounded-full shadow-xs rotate-[8deg] translate-y-1">
              직원사칭
            </span>
            <span className="inline-block bg-[#FFF0F1] border border-[#FFD6D9] text-[#E11D48] text-[13px] font-bold px-3.5 py-1.5 rounded-full shadow-xs -rotate-[10deg] -translate-y-1.5">
              보이스피싱
            </span>
            <span className="inline-block bg-[#FFF0F1] border border-[#FFD6D9] text-[#E11D48] text-[13px] font-bold px-3.5 py-1.5 rounded-full shadow-xs rotate-[7deg]">
              정보유출
            </span>
            <span className="inline-block bg-[#FFF0F1] border border-[#FFD6D9] text-[#E11D48] text-[13px] font-bold px-3.5 py-1.5 rounded-full shadow-xs -rotate-[8deg] translate-y-1">
              명의도용
            </span>
          </div>
        </section>

        {/* Section 2: 타 금융기관 일괄 차단 */}
        <section className="px-5 pt-4 pb-9 bg-white">
          <h2 className="text-[21px] font-bold text-[#0E1014] tracking-tight leading-[1.35]">
            신청 한번으로 다른 금융기관에서의
            <br />
            불법 대출 거래도 안심 차단
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
            신한 슈퍼SOL에서 여신거래 안심차단 서비스를 신청하면 이 정보를{' '}
            <strong className="font-bold text-[#0E1014]">
              다른 금융기관(은행, 카드사, 보험사, 우체국, 캐피탈, 증권사, 저축은행 등)
            </strong>
            과 공유하기 때문에, 신한은행이 아닌 다른 금융기관에서의 여신거래도 한꺼번에 막을 수 있어요.
          </p>

          {/* Phone + Shield Illustration */}
          <div className="mt-9 flex justify-center">
            <div className="relative pl-6">
              <div className="w-[82px] h-[124px] rounded-[18px] bg-gradient-to-b from-[#3B82F6] to-[#1D6BF3] border-[4px] border-[#DBEAFE] shadow-[0_10px_24px_rgba(25,118,243,0.18)]" />
              <div className="w-[58px] h-[58px] rounded-[16px] bg-white border border-[#E7EDF6] shadow-[0_8px_20px_rgba(15,23,42,0.12)] flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2">
                <BlueShieldBadge className="w-9 h-9" />
              </div>
            </div>
          </div>

          {/* Financial Institution Pills Strip */}
          <div className="mt-7 -mx-5 overflow-hidden">
            <div className="flex items-center justify-center gap-2.5 px-2">
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#16A34A] text-white text-[10px] font-bold flex items-center justify-center">
                  NH
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">농협</span>
              </div>
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#DC2626] text-[11px] font-extrabold">
                  〒
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">우체국</span>
              </div>
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#111827] text-white text-[10px] font-bold flex items-center justify-center">
                  H
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">현대카드</span>
              </div>
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#1976F3] flex items-center justify-center overflow-hidden p-1">
                  <Image
                    src="/icons/home/s-logo.png"
                    alt="신한"
                    width={18}
                    height={18}
                    className="object-contain"
                  />
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">신한</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: 부모님께 공유하기 */}
        <section className="px-5 py-8 border-t border-[#EEF2F7] bg-white text-center">
          <h3 className="text-[17px] font-bold text-[#0E1014] leading-snug">
            &lsquo;여신거래 안심차단 서비스&rsquo;
            <br />
            부모님께 공유하기
          </h3>

          <div className="mt-6 flex items-center justify-center gap-10">
            <button
              type="button"
              onClick={() => handleShareChannel('카카오톡')}
              className="flex flex-col items-center gap-2 cursor-pointer"
            >
              <span className="w-13 h-13 rounded-full bg-[#F1F5FB] hover:bg-[#E5EEF9] flex items-center justify-center transition-colors">
                <span className="w-7 h-6 rounded-full bg-[#1976F3] text-white text-[8px] font-extrabold flex items-center justify-center tracking-tighter">
                  TALK
                </span>
              </span>
              <span className="text-xs font-medium text-[#4B5563]">카카오톡</span>
            </button>

            <button
              type="button"
              onClick={() => handleShareChannel('문자')}
              className="flex flex-col items-center gap-2 cursor-pointer"
            >
              <span className="w-13 h-13 rounded-full bg-[#F1F5FB] hover:bg-[#E5EEF9] text-[#1976F3] flex items-center justify-center transition-colors">
                <Mail className="w-5 h-5" />
              </span>
              <span className="text-xs font-medium text-[#4B5563]">문자</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="flex flex-col items-center gap-2 cursor-pointer"
            >
              <span className="w-13 h-13 rounded-full bg-[#F1F5FB] hover:bg-[#E5EEF9] text-[#1976F3] flex items-center justify-center transition-colors">
                <Link2 className="w-5 h-5" />
              </span>
              <span className="text-xs font-medium text-[#4B5563]">링크복사</span>
            </button>
          </div>
        </section>

        {/* Thick Divider */}
        <div className="h-2.5 bg-[#F5F8FD]" />

        {/* Section 4: 자주하는 질문 */}
        <section className="bg-white">
          <button
            type="button"
            onClick={() => setFaqOpen((prev) => !prev)}
            className="w-full px-5 py-5 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="text-[17px] font-bold text-[#0E1014]">자주하는 질문</span>
            {faqOpen ? (
              <ChevronUp className="w-5 h-5 text-[#4B5563]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#4B5563]" />
            )}
          </button>

          {faqOpen && (
            <div className="px-5 pb-6 space-y-6">
              {/* Q1 */}
              <div className="pb-6 border-b border-[#EEF2F7]">
                <div className="flex items-start gap-2">
                  <span className="text-[16px] font-bold text-[#1976F3] shrink-0">Q1</span>
                  <h4 className="text-[15.5px] font-bold text-[#0E1014] leading-snug">
                    어떤 거래가 차단되나요?
                  </h4>
                </div>

                <div className="mt-4 pl-7 space-y-4 text-[14px] leading-[1.6] text-[#4B5563]">
                  <div>
                    <div className="font-semibold text-[#1F2937]">1. 개인대출 및 카드론</div>
                    <p className="mt-1">
                      전 금융기관(은행, 카드사, 보험사, 우체국)에서 개인신용대출, 담보대출,
                      전월세보증금대출 등 새로운 대출을 실행할 수 없어요. 카드사의 카드론 또한
                      신청이 제한됩니다.
                    </p>
                  </div>

                  <div>
                    <div className="font-semibold text-[#1F2937]">2. 신용카드</div>
                    <p className="mt-1">
                      여신거래 안심차단 신청구분에 따라 신용카드와 신용형 직불카드 신규 발급이
                      제한됩니다. (대출+신용카드 발급 차단, 대출한정 차단 선택 가능)
                    </p>
                  </div>

                  <div>
                    <div className="font-semibold text-[#1F2937]">3. 자동차대출</div>
                    <p className="mt-1">
                      신차 할부금융, 중고차 할부금융 거래가 제한됩니다.
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1 text-[13.5px] text-[#5A6577]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1976F3] mt-0.5">•</span>
                      <span>
                        서비스 신청 즉시 신청인 명의의 신규 여신성 금융거래의 심사 및 실행이
                        차단됩니다.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#1976F3] mt-0.5">•</span>
                      <span>
                        대출신청 후 심사는 완료됐지만 실행되지 않은 대출에도 즉시 차단이
                        적용됩니다. (일부 금융상품에는 적용되지 않을 수 있습니다.)
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Q2 */}
              <div className="pb-6 border-b border-[#EEF2F7]">
                <div className="flex items-start gap-2">
                  <span className="text-[16px] font-bold text-[#1976F3] shrink-0">Q2</span>
                  <h4 className="text-[15.5px] font-bold text-[#0E1014] leading-snug">
                    부모님 대신 서비스를 신청할 수 있나요?
                  </h4>
                </div>
                <p className="mt-3 pl-7 text-[14px] leading-[1.6] text-[#4B5563]">
                  현재 신한 슈퍼SOL에서는 이용자 본인의 신청만 가능해요. 가까운 영업점에서는
                  이용자 본인 및 대리인(법정 및 임의)에 한해 신청을 할 수 있습니다.
                </p>
              </div>

              {/* Q3 */}
              <div>
                <div className="flex items-start gap-2">
                  <span className="text-[16px] font-bold text-[#1976F3] shrink-0">Q3</span>
                  <h4 className="text-[15.5px] font-bold text-[#0E1014] leading-snug">
                    서비스 해제는 어떻게 하나요?
                  </h4>
                </div>
                <p className="mt-3 pl-7 text-[14px] leading-[1.6] text-[#4B5563]">
                  가까운 금융기관에 방문하여 해제할 수 있습니다. 이용자 본인 및 법정대리인에 한해
                  해제가 가능하고, 대출이 필요할 때는 잠시 안심차단을 해제했다가 대출을 받은 이후
                  다시 안심차단 서비스를 신청할 수 있어요.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Thick Divider */}
        <div className="h-2.5 bg-[#F5F8FD]" />

        {/* Section 5: 유의사항 */}
        <section className="bg-white">
          <button
            type="button"
            onClick={() => setNoticeOpen((prev) => !prev)}
            className="w-full px-5 py-5 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="text-[17px] font-bold text-[#0E1014]">유의사항</span>
            {noticeOpen ? (
              <ChevronUp className="w-5 h-5 text-[#4B5563]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#4B5563]" />
            )}
          </button>

          {noticeOpen && (
            <ul className="px-5 pb-8 space-y-3 text-[13.5px] leading-[1.6] text-[#5A6577]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  신청내역 통지 동의 시 신한은행은 연 2회(상 · 하반기) 안심차단 신청 상태를
                  통지합니다. (단, 신한은행과의 금융거래 등 상거래 관계 모두 종료된 경우(개인정보
                  분리보관 조치 등) 신한은행은 안심차단 신청 상태를 통지하지 않습니다. 신청내역
                  통지를 계속 희망하실 경우 거래 중인 타 금융기관에 안심차단 서비스를 신청하시기
                  바랍니다.)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  신청인 정보가 변경된 경우 반드시 신한은행에 변경 내역을 알려야 합니다.
                </span>
              </li>
            </ul>
          )}
        </section>
      </main>

      {/* Bottom Fixed Action Buttons */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[#E7EDF6] px-4 py-3 z-30">
        <div className="flex gap-2.5">
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push('/credit-block/status')}
            className="flex-1 h-12 rounded-xl bg-[#EEF2F7] hover:bg-[#E2E8F0] text-[#1F2937] text-[15px] font-semibold cursor-pointer"
          >
            차단상태 조회
          </Button>
          <Button
            type="button"
            onClick={() => setApplyModalOpen(true)}
            className="flex-1 h-12 rounded-xl text-white text-[15px] font-semibold cursor-pointer"
            style={{ backgroundColor: 'rgb(25,118,243)' }}
          >
            차단 서비스 신청
          </Button>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#0E1014]/90 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap">
          {toastMessage}
        </div>
      )}

      {/* Already Registered Modal */}
      <Dialog open={applyModalOpen} onOpenChange={setApplyModalOpen}>
        <DialogContent className="sm:max-w-[340px] rounded-2xl p-6 text-center" showCloseButton={false}>
          <DialogHeader className="pt-1">
            <DialogTitle className="text-base font-bold text-[#0E1014] text-center">
              안내
            </DialogTitle>
          </DialogHeader>
          <p className="py-3 text-sm text-[#4B5563] leading-relaxed">
            이미 여신거래 안심차단 서비스가 신청되어 있습니다.
            <br />
            차단상태 조회 화면에서 등록 내역을 확인하실 수 있습니다.
          </p>
          <div className="mt-2 flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1 h-11 rounded-xl text-sm font-semibold text-[#4B5563]"
              onClick={() => setApplyModalOpen(false)}
            >
              닫기
            </Button>
            <Button
              type="button"
              className="flex-1 h-11 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: 'rgb(25,118,243)' }}
              onClick={() => {
                setApplyModalOpen(false);
                router.push('/credit-block/status');
              }}
            >
              차단상태 조회
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
