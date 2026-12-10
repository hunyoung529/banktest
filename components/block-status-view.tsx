'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, ChevronDown, ChevronUp, Home, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlockStatusViewProps {
  headerTitle: string;
  serviceTitle: string;
  subtitleLine1: string;
  subtitleLine2: string;
  notices?: string[];
}

const DEFAULT_NOTICES = [
  '한국신용정보원에서 제공한 실시간 정보조회 결과입니다.',
  "가장 마지막 상태가 '해제' 인 경우 해제일자로부터 3개월 후 모든 이력은 자동으로 삭제됩니다.",
];

function formatTodayDotDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

function ChatSmileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[22px] h-[22px]"
      aria-hidden="true"
    >
      <path
        d="M5 4.5H19C20.1 4.5 21 5.4 21 6.5V15.5C21 16.6 20.1 17.5 19 17.5H11L7 20.5V17.5H5C3.9 17.5 3 16.6 3 15.5V6.5C3 5.4 3.9 4.5 5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.25" cy="10" r="1" fill="currentColor" />
      <circle cx="14.75" cy="10" r="1" fill="currentColor" />
      <path
        d="M9.5 13C10.2 13.8 11.05 14.15 12 14.15C12.95 14.15 13.8 13.8 14.5 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BlockStatusView({
  headerTitle,
  serviceTitle,
  subtitleLine1,
  subtitleLine2,
  notices = DEFAULT_NOTICES,
}: BlockStatusViewProps) {
  const router = useRouter();
  const [noticeOpen, setNoticeOpen] = useState(true);
  const [registeredDate, setRegisteredDate] = useState<string>('');

  useEffect(() => {
    setRegisteredDate(formatTodayDotDate());
  }, []);

  return (
    <div className="min-h-screen max-w-[430px] mx-auto bg-white relative flex flex-col pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white px-4 h-14 flex items-center justify-between">
        <h1 className="text-[17px] font-bold text-[#0E1014] truncate pr-2">
          {headerTitle}
        </h1>

        <div className="flex items-center gap-2 shrink-0 text-[#0E1014]">
          <button
            type="button"
            aria-label="챗봇"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
          >
            <ChatSmileIcon />
          </button>
          <button
            type="button"
            aria-label="음성 검색"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
          >
            <Mic className="w-[21px] h-[21px] stroke-[1.75]" />
          </button>
          <Link
            href="/"
            aria-label="홈으로 이동"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100"
          >
            <Home className="w-[21px] h-[21px] stroke-[1.75]" />
          </Link>
        </div>
      </header>

      {/* Main Summary */}
      <main className="flex-1">
        <section className="px-6 pt-10 pb-8 bg-white">
          <div className="flex flex-col items-center text-center">
            <div className="w-15 h-15 rounded-full bg-[#1976F3] shadow-[0_8px_20px_rgba(25,118,243,0.3)] flex items-center justify-center">
              <Check className="w-7 h-7 text-white stroke-[2.75]" />
            </div>

            <h2 className="mt-6 text-[22px] font-bold text-[#0E1014] leading-[1.35] tracking-tight">
              {serviceTitle}
              <br />
              조회 완료
            </h2>

            <p className="mt-3 text-[15px] text-[#7A8699] leading-[1.55]">
              {subtitleLine1}
              <br />
              {subtitleLine2}
            </p>
          </div>

          {/* Horizontal Divider */}
          <div className="border-t border-[#D6DCE5] mt-9 mb-6" />

          {/* Registration Info */}
          <dl className="space-y-4 text-[15px]">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#7A8699]">등록일자</dt>
              <dd className="font-medium text-[#0E1014] tabular-nums">
                {registeredDate || '\u00A0'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#7A8699]">등록기관</dt>
              <dd className="font-medium text-[#0E1014]">신한은행 디지털금융센터</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#7A8699]">최종상태</dt>
              <dd className="font-medium text-[#0E1014]">신청</dd>
            </div>
          </dl>
        </section>

        {/* Thick Divider */}
        <div className="h-3 bg-[#F5F8FD]" />

        {/* 알아두세요. */}
        <section className="bg-white">
          <button
            type="button"
            onClick={() => setNoticeOpen((prev) => !prev)}
            className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="text-[16px] font-bold text-[#0E1014]">알아두세요.</span>
            {noticeOpen ? (
              <ChevronUp className="w-5 h-5 text-[#4B5563]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#4B5563]" />
            )}
          </button>

          {noticeOpen && (
            <ul className="px-6 pb-8 space-y-2.5 text-[13.5px] leading-[1.6] text-[#6B7280]">
              {notices.map((notice) => (
                <li key={notice} className="flex items-start gap-2">
                  <span className="text-[#9AA6B2] mt-0.5">•</span>
                  <span>{notice}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {/* Bottom Fixed Confirm Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white px-5 py-3.5 z-30">
        <Button
          type="button"
          onClick={() => router.push('/')}
          className="w-full h-[52px] rounded-xl text-[16px] font-semibold text-white cursor-pointer"
          style={{ backgroundColor: 'rgb(25,118,243)' }}
        >
          확인
        </Button>
      </div>
    </div>
  );
}
