'use client';

import { useState } from 'react';
import Link from 'next/link';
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
        fill="url(#obShieldGrad)"
      />
      <path
        d="M14.8 20.1L18.4 23.7L25.6 16.5"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="obShieldGrad" x1="10" y1="5" x2="30" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5B95FF" />
          <stop offset="1" stopColor="#1976F3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function OpenBankingBlockPage() {
  const router = useRouter();
  const [noticeOpen, setNoticeOpen] = useState(false);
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
            오픈뱅킹 안심차단 서비스
          </h1>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => showToast('오픈뱅킹 안심차단 서비스가 적용 중입니다.')}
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
        {/* Section 1: 서비스 소개 + 안심차단 다이어그램 */}
        <section className="px-5 pt-7 pb-6 bg-white">
          <h2 className="text-[21px] font-bold text-[#0E1014] tracking-tight leading-snug">
            오픈뱅킹 안심차단 서비스란?
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
            오픈뱅킹 등록 및 거래를 사전에 차단하여 금융사기 피해를 예방할 수 있어요.
          </p>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563]">
            계좌를 보유한 금융회사의 계좌정보를 통합 조회 후, 신청한 금융회사의 오픈뱅킹을 한 번에
            차단할 수 있어요.
          </p>

          {/* Diagram Card */}
          <div className="mt-6 bg-[#F4F7FD] border border-[#E2EBF8] rounded-[24px] px-4 pt-6 pb-5">
            <div className="text-center text-[17px] font-extrabold text-[#1D4ED8]">안심차단</div>

            {/* Pedestal + Shield */}
            <div className="mt-3 relative flex flex-col items-center">
              <div className="relative z-10">
                <BlueShieldBadge className="w-[74px] h-[74px] drop-shadow-[0_8px_16px_rgba(25,118,243,0.28)]" />
              </div>
              <div className="w-[150px] h-7 -mt-3 rounded-full bg-white border border-[#E2EBF8] shadow-[0_8px_18px_rgba(37,99,235,0.12)]" />
              {/* Subtle floating accents */}
              <span
                className="w-3.5 h-3.5 rounded-full bg-[#DDD6FE]/70 absolute left-10 top-6"
                aria-hidden="true"
              />
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#BFDBFE] absolute left-14 top-1"
                aria-hidden="true"
              />
              <span
                className="w-4 h-4 rounded-full bg-[#E0E7FF] absolute right-10 top-5"
                aria-hidden="true"
              />
            </div>

            {/* Dashed arrows */}
            <svg
              viewBox="0 0 300 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-11 mt-1"
              aria-hidden="true"
            >
              {/* Left curved dashed arrow */}
              <path
                d="M78 4 C54 6, 48 16, 48 34"
                stroke="#60A5FA"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path d="M43 31L48 38L53 31H43Z" fill="#60A5FA" />

              {/* Center straight dashed arrow */}
              <path
                d="M150 6 V34"
                stroke="#60A5FA"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path d="M145 31L150 38L155 31H145Z" fill="#60A5FA" />

              {/* Right curved dashed arrow */}
              <path
                d="M222 4 C246 6, 252 16, 252 34"
                stroke="#60A5FA"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path d="M247 31L252 38L257 31H247Z" fill="#60A5FA" />
            </svg>

            {/* 3 Target Pill Boxes */}
            <div className="grid grid-cols-3 gap-2.5 mt-1">
              <div className="bg-white border-2 border-[#60A5FA] rounded-2xl py-2.5 px-1 text-center shadow-xs">
                <div className="text-[12.5px] font-bold text-[#1D4ED8] leading-snug">
                  오픈뱅킹
                  <br />
                  계좌등록
                </div>
              </div>
              <div className="bg-white border-2 border-[#60A5FA] rounded-2xl py-2.5 px-1 text-center shadow-xs">
                <div className="text-[12.5px] font-bold text-[#1D4ED8] leading-snug">
                  오픈뱅킹
                  <br />
                  조회
                </div>
              </div>
              <div className="bg-white border-2 border-[#60A5FA] rounded-2xl py-2.5 px-1 text-center shadow-xs">
                <div className="text-[12.5px] font-bold text-[#1D4ED8] leading-snug">
                  오픈뱅킹
                  <br />
                  출금이체
                </div>
              </div>
            </div>
          </div>

          {/* Bullets below card */}
          <ul className="mt-5 space-y-2 text-[14px] leading-[1.6] text-[#4B5563]">
            <li className="flex items-start gap-2">
              <span className="text-[#9AA6B2] mt-0.5">•</span>
              <span>차단을 신청한 금융회사의 모든 계좌에서 오픈뱅킹이 차단돼요.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#9AA6B2] mt-0.5">•</span>
              <span>차단 해제가 필요하면, 거래 중인 금융회사에 직접 방문해야 해요.</span>
            </li>
          </ul>
        </section>

        {/* Section 2: Phone + 오픈뱅킹 Speech Bubble + Banks */}
        <section className="px-5 pt-4 pb-8 bg-white">
          <div className="flex justify-center">
            <div className="relative w-[196px] h-[142px] flex items-center justify-center">
              {/* Gold coin top-left */}
              <div
                className="w-7 h-3.5 rounded-full bg-gradient-to-b from-[#FDE047] to-[#EAB308] shadow-xs absolute left-3 top-5 rotate-[32deg]"
                aria-hidden="true"
              />
              {/* Phone body */}
              <div className="w-[78px] h-[120px] rounded-[18px] bg-gradient-to-b from-[#3B82F6] to-[#1D6BF3] border-[4px] border-[#DBEAFE] shadow-[0_10px_24px_rgba(25,118,243,0.18)]" />
              {/* Shield badge overlapping left */}
              <div className="w-[54px] h-[54px] rounded-[15px] bg-white border border-[#E7EDF6] shadow-[0_8px_18px_rgba(15,23,42,0.12)] flex items-center justify-center absolute left-7 top-1/2 -translate-y-1/2">
                <BlueShieldBadge className="w-8 h-8" />
              </div>
              {/* Speech bubble "오픈뱅킹" top-right */}
              <div className="absolute right-1 top-2 bg-white border border-[#DCE7F7] shadow-[0_6px_18px_rgba(25,118,243,0.16)] rounded-full px-4 py-2">
                <span className="text-[13px] font-extrabold text-[#1D4ED8]">오픈뱅킹</span>
              </div>
              {/* Gold coin bottom-right */}
              <div
                className="w-9 h-4.5 rounded-full bg-gradient-to-b from-[#FDE047] to-[#EAB308] shadow-xs absolute right-8 bottom-6 -rotate-[32deg]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Bank Pills Strip */}
          <div className="mt-5 -mx-5 overflow-hidden">
            <div className="flex items-center justify-center gap-2.5 px-2">
              <div className="bg-[#F3F6FA] border border-[#E7EDF6] rounded-full px-3.5 py-2 flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center">
                  T
                </span>
                <span className="text-[13px] font-semibold text-[#1F2937]">토스뱅크</span>
              </div>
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
            </div>
          </div>
        </section>

        {/* Section 3: 공유하기 */}
        <section className="px-5 py-8 border-t border-[#EEF2F7] bg-white text-center">
          <h3 className="text-[17px] font-bold text-[#0E1014] leading-snug">
            &lsquo;오픈뱅킹 안심차단 서비스&rsquo;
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

        {/* Section 4: 상세 서비스 내용 */}
        <section className="px-5 py-7 bg-white space-y-6">
          <h3 className="text-[19px] font-bold text-[#0E1014]">상세 서비스 내용</h3>

          {/* 서비스 개요 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">서비스 개요</h4>
            <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  다수 금융기관을 방문하지 않고 본인이 계좌를 보유한 금융기관 및 계좌정보를
                  통합조회 후, 오픈뱅킹 계좌 등록 및 거래를 사전차단
                </span>
              </li>
            </ul>
          </div>

          {/* 차단 대상거래 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">차단 대상거래</h4>
            <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>오픈뱅킹 계좌 등록, 오픈뱅킹 기반 출금 이체 · 잔액조회 · 거래내역조회</span>
              </li>
              <li className="pl-3.5 flex items-start gap-2 text-[#5A6577]">
                <span className="shrink-0">-</span>
                <span>오픈뱅킹 등록안된 계좌 : 계좌등록 차단</span>
              </li>
              <li className="pl-3.5 flex items-start gap-2 text-[#5A6577]">
                <span className="shrink-0">-</span>
                <span>
                  오픈뱅킹 등록된 계좌 : 신규 이용기관 계좌 추가등록 차단 및 등록된 기관 거래 차단
                </span>
              </li>
            </ul>
            <p className="mt-2.5 pl-3.5 text-[12.5px] leading-[1.55] text-[#7A8699]">
              * 오픈뱅킹과 유사한 조회기능의 마이데이터 서비스와 펌뱅킹 출금이체 서비스는 차단되지
              않습니다.
            </p>
          </div>

          {/* 차단 대상계좌 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">차단 대상계좌</h4>
            <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  본인명의 오픈뱅킹 출금이체 · 조회 업무 이용 대상 계좌(입출금, 예적금, 수익증권,
                  투자자예탁금)
                </span>
              </li>
            </ul>
          </div>

          {/* 신청 가능 고객 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">신청 가능 고객</h4>
            <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>만 19세 이상 내국인</span>
              </li>
            </ul>
            <p className="mt-1.5 pl-3.5 text-[12.5px] text-[#7A8699]">
              * 법정대리인은 영업점 내점필요
            </p>
          </div>

          {/* 차단 가능한 금융기관 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">차단 가능한 금융기관</h4>
            <ul className="mt-2.5 space-y-2.5 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  은행(19개) : 산업, 기업, 국민, 신한, 하나, 우리, 농협, 수협, SC제일, 씨티, 아이엠,
                  부산, 경남, 광주, 전북, 제주, 케이, 카카오, 토스
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  서민금융(7개) : 농협중앙회, 수협중앙회, 저축은행중앙회, 산림조합중앙회,
                  새마을금고중앙회, 신협중앙회, 우체국
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  증권사(21개) : KB, NH투자, SK, 교보, 대신, DB금융투자, 메리츠, 미래에셋, 삼성,
                  신한투자, 유진투자, 엘에스, 키움, 하나, 아이엠, 한국투자, 한화투자, 현대차, 다올,
                  토스, 유안타
                </span>
              </li>
            </ul>
          </div>

          {/* 안심차단 신청 채널 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">안심차단 신청 채널</h4>
            <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>영업점, 신한 슈퍼SOL</span>
              </li>
            </ul>
          </div>

          {/* 안심차단 해제 채널 */}
          <div>
            <h4 className="text-[15.5px] font-bold text-[#0E1014]">안심차단 해제 채널</h4>
            <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#4B5563]">
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>영업점</span>
              </li>
            </ul>
            <p className="mt-1.5 pl-3.5 text-[12.5px] text-[#7A8699]">* 비대면 거래 제외</p>
          </div>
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
                  오픈뱅킹 안심차단 신청 시 해당 금융회사의 모든 오픈뱅킹 계좌등록 및 조회·출금
                  거래가 차단됩니다.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9AA6B2] mt-0.5">•</span>
                <span>
                  차단 해제가 필요한 경우 신분증을 지참하여 거래 중인 금융회사 영업점을 방문해
                  주시기 바랍니다.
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
            onClick={() => router.push('/openbanking-block/status')}
            className="flex-1 h-12 rounded-xl bg-[#EEF2F7] hover:bg-[#E2E8F0] text-[#1F2937] text-[15px] font-semibold cursor-pointer"
          >
            차단내역 조회
          </Button>
          <Button
            type="button"
            onClick={() => setApplyModalOpen(true)}
            className="flex-1 h-12 rounded-xl text-white text-[15px] font-semibold cursor-pointer"
            style={{ backgroundColor: 'rgb(25,118,243)' }}
          >
            신청하기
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
            이미 오픈뱅킹 안심차단 서비스가 신청되어 있습니다.
            <br />
            차단내역 조회 화면에서 등록 내역을 확인하실 수 있습니다.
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
                router.push('/openbanking-block/status');
              }}
            >
              차단내역 조회
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
