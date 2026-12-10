'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Home,
  Link2,
  Mail,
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
        fill="url(#nfShieldGrad)"
      />
      <path
        d="M14.8 20.1L18.4 23.7L25.6 16.5"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="nfShieldGrad" x1="10" y1="5" x2="30" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F8BFF" />
          <stop offset="1" stopColor="#1976F3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function NonFaceHeroIllustration() {
  return (
    <div className="mt-7 flex justify-center">
      <div className="relative w-[240px] h-[165px] flex items-center justify-center">
        {/* Outer soft shield */}
        <svg
          viewBox="0 0 140 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[144px] h-[152px] drop-shadow-[0_10px_22px_rgba(37,99,235,0.16)]"
          aria-hidden="true"
        >
          <path
            d="M70 8L18 28V68C18 104 41 131 70 142C99 131 122 104 122 68V28L70 8Z"
            fill="url(#outerShield)"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <path
            d="M70 28L36 41V67C36 91 51 110 70 118C89 110 104 91 104 67V41L70 28Z"
            fill="url(#innerShield)"
          />
          <text
            x="70"
            y="84"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="36"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            S
          </text>
          <defs>
            <linearGradient id="outerShield" x1="25" y1="12" x2="115" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6F0FF" />
              <stop offset="1" stopColor="#BDD4FB" />
            </linearGradient>
            <linearGradient id="innerShield" x1="40" y1="30" x2="100" y2="115" gradientUnits="userSpaceOnUse">
              <stop stopColor="#5B95FF" />
              <stop offset="1" stopColor="#1D6BF3" />
            </linearGradient>
          </defs>
        </svg>

        {/* Bottom-left Shinhan Bankbook Card */}
        <div className="absolute left-2 bottom-4 w-[94px] h-[60px] rounded-xl bg-gradient-to-br from-[#C8E0FF] to-[#87B9FF] border border-white/80 shadow-[0_8px_18px_rgba(25,118,243,0.2)] px-2.5 py-2 flex flex-col justify-between">
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 rounded-full bg-[#1976F3] flex items-center justify-center overflow-hidden p-0.5">
              <Image
                src="/icons/home/s-logo.png"
                alt="신한"
                width={10}
                height={10}
                className="object-contain"
              />
            </span>
            <span className="text-[10px] font-bold text-[#1D4ED8]">신한은행</span>
          </div>
          <div className="text-right text-[10px] font-extrabold tracking-wider text-white/95">
            BANK
          </div>
        </div>

        {/* Bottom-right Masked Password Bubble */}
        <div className="absolute right-1 bottom-9 bg-gradient-to-b from-[#EDF5FF] to-[#CFE3FF] border border-white shadow-[0_8px_18px_rgba(25,118,243,0.18)] rounded-xl px-3.5 py-1.5">
          <span className="text-[15px] font-extrabold tracking-[0.2em] text-[#1D6BF3]">
            ****
          </span>
        </div>
      </div>
    </div>
  );
}

export default function NonFaceAccountBlockPage() {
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
      {/* Sticky Header */}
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
            비대면 계좌개설 안심차단 서비스
          </h1>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => showToast('비대면 계좌개설 안심차단이 적용 중입니다.')}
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

      <main>
        {/* Section 1 */}
        <section className="px-5 pt-7 pb-6 bg-white">
          <h2 className="text-[21px] font-bold text-[#0E1014] tracking-tight leading-snug">
            &lsquo;비대면 계좌개설 안심차단&rsquo; 이란?
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
            보이스피싱을 통한{' '}
            <strong className="font-bold text-[#0E1014]">
              비대면 금융사고, 명의도용 거래
            </strong>{' '}
            등으로부터{' '}
            <strong className="font-bold text-[#0E1014]">소비자 피해를 예방</strong>하기 위해
            금융위원회와 금융감독원이 주관하여{' '}
            <strong className="font-semibold text-[#1976F3]">
              비대면 계좌개설을 사전에 차단
            </strong>
            할 수 있는 서비스를 만들었어요.
          </p>

          <NonFaceHeroIllustration />
        </section>

        {/* Section 2 */}
        <section className="px-5 pt-4 pb-9 bg-white">
          <h2 className="text-[21px] font-bold text-[#0E1014] tracking-tight leading-[1.35]">
            신청 한 번으로 다른 금융기관에서의
            <br />
            비대면 계좌개설도 안심 차단
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
            신한 슈퍼SOL에서 비대면 계좌개설 안심차단 서비스를 신청하면 이 정보를 다른
            금융기관(은행, 저축은행, 상호금융, 우체국, 증권사)과 공유하기 때문에, 신한은행이 아닌
            다른 금융기관 비대면에서의{' '}
            <strong className="font-bold text-[#0E1014]">
              원화 및 외화 수시입출식 계좌 개설
            </strong>
            도 한번에 막을 수 있어요.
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

          {/* Bank Pills Strip */}
          <div className="mt-7 -mx-5 overflow-hidden">
            <div className="flex items-center justify-center gap-2.5 px-2">
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#1D4ED8] text-white text-[11px] font-extrabold flex items-center justify-center">
                  K
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">케이뱅크</span>
              </div>
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-[10px] font-bold flex items-center justify-center">
                  우리
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">우리은행</span>
              </div>
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-[10px] font-bold flex items-center justify-center">
                  하나
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">하나은행</span>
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

        {/* Section 3: 공유하기 */}
        <section className="px-5 py-8 border-t border-[#EEF2F7] bg-white text-center">
          <h3 className="text-[17px] font-bold text-[#0E1014] leading-snug">
            &lsquo;비대면 계좌개설 안심차단&rsquo;
            <br />
            공유하기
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
                    서비스 신청 시 차단되는 계좌의 종류는 무엇인가요?
                  </h4>
                </div>
                <div className="mt-3 pl-7 space-y-3 text-[14px] leading-[1.6] text-[#4B5563]">
                  <p>
                    비대면으로 신규 개설되는 모든 금융기관의 원화 및 외화 수시입출식 계좌가 차단
                    대상입니다. 또한, 개인사업자용 계좌와 증권사 연계 계좌도 포함됩니다. 단, 본인
                    계좌로만 입출금 거래가 가능한 계좌는 차단 대상에서 제외됩니다.
                  </p>
                  <ul className="space-y-1.5 text-[13.5px] text-[#5A6577]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#1976F3] mt-0.5">•</span>
                      <span>서비스 신청 후에도 영업점을 방문하면 계좌 개설이 가능합니다.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Q2 */}
              <div className="pb-6 border-b border-[#EEF2F7]">
                <div className="flex items-start gap-2">
                  <span className="text-[16px] font-bold text-[#1976F3] shrink-0">Q2</span>
                  <h4 className="text-[15.5px] font-bold text-[#0E1014] leading-snug">
                    미성년자도 비대면 계좌개설 안심차단 서비스를 신청할 수 있나요?
                  </h4>
                </div>
                <ul className="mt-3 pl-7 space-y-2.5 text-[14px] leading-[1.6] text-[#4B5563]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#1976F3] mt-0.5">•</span>
                    <span>
                      영업점 신청 : 법정대리인(부모 · 후견인)이 관련 서류를 지참하거나 만 14세 이상
                      미성년자 본인이 신분증을 지참하면 신청이 가능합니다.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#1976F3] mt-0.5">•</span>
                    <span>
                      신한 슈퍼SOL 신청 : 만 14세 이상이며 본인 명의의 인증서를 보유한 경우 신청이
                      가능합니다.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Q3 */}
              <div className="pb-6 border-b border-[#EEF2F7]">
                <div className="flex items-start gap-2">
                  <span className="text-[16px] font-bold text-[#1976F3] shrink-0">Q3</span>
                  <h4 className="text-[15.5px] font-bold text-[#0E1014] leading-snug">
                    안심차단정보 조회 시 신용점수가 하락하나요?
                  </h4>
                </div>
                <p className="mt-3 pl-7 text-[14px] leading-[1.6] text-[#4B5563]">
                  아니요, 안심차단 정보 조회는 신용평점에 영향을 미치지 않습니다.
                </p>
              </div>

              {/* Q4 */}
              <div>
                <div className="flex items-start gap-2">
                  <span className="text-[16px] font-bold text-[#1976F3] shrink-0">Q4</span>
                  <h4 className="text-[15.5px] font-bold text-[#0E1014] leading-snug">
                    서비스 해제는 어떻게 하나요?
                  </h4>
                </div>
                <p className="mt-3 pl-7 text-[14px] leading-[1.6] text-[#4B5563]">
                  비대면으로 계좌 개설이 필요할 경우, 신청인 본인 또는 법정대리인이 가까운 금융회사
                  영업점을 방문해야합니다. 안심차단을 신청한 금융회사가 아닌 다른 금융회사를
                  방문하더라도 해제가 가능합니다.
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
                  통지합니다. 단, 신한은행과의 금융거래 등 상거래 관계 모두 종료된 경우(개인정보
                  분리보관 조치 등) 신한은행은 안심차단 신청 상태를 통지하지 않습니다. 신청내역
                  통지를 계속 희망하실 경우 거래 중인 금융기관에 안심차단 서비스를 신청하시기
                  바랍니다.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  개명, 주민등록번호 변경 등 신청인 정보가 변경된 경우 반드시 기존 신청 건 해제 후
                  다시 신청하셔야 합니다.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  해제는 은행 영업점에서만 가능하며, 차단상태 조회는 신용정보원
                  홈페이지(Credit4u.or.kr)에서도 가능합니다.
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
            onClick={() => router.push('/nonface-account-block/status')}
            className="flex-1 h-12 rounded-xl bg-[#EEF2F7] hover:bg-[#E2E8F0] text-[#1F2937] text-[15px] font-semibold cursor-pointer"
          >
            차단 서비스 조회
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
            이미 비대면 계좌개설 안심차단 서비스가 신청되어 있습니다.
            <br />
            차단 서비스 조회 화면에서 등록 내역을 확인하실 수 있습니다.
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
                router.push('/nonface-account-block/status');
              }}
            >
              차단 서비스 조회
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
