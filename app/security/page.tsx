'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type ViewState = 'idle' | 'loading' | 'error';

interface SecurityMenuItem {
  id: string;
  label: string;
  href?: string;
  chevron?: 'right' | 'down';
}

const SECURITY_MENUS: SecurityMenuItem[] = [
  { id: 'mobile-otp', label: '모바일 OTP 안심 서비스' },
  { id: 'phishing-setting', label: '피싱방지 보안설정' },
  { id: 'delayed-transfer', label: '지연이체', chevron: 'down' },
  { id: 'designated-account', label: '입금계좌 지정' },
  { id: 'block-specific-account', label: '특정계좌 거래금지' },
  { id: 'device-register', label: '이용기기 등록' },
  { id: 'overseas-ip', label: '해외IP차단 신청' },
  { id: 'openbanking-guard', label: '오픈뱅킹 지킴이' },
  { id: 'id-safe-use', label: '신분증 안심사용 서비스' },
  { id: 'credit-block', label: '여신거래 안심차단 서비스', href: '/credit-block' },
  {
    id: 'nonface-account-block',
    label: '비대면 계좌개설 안심차단 서비스',
    href: '/nonface-account-block',
  },
  {
    id: 'openbanking-block',
    label: '오픈뱅킹 안심차단 서비스',
    href: '/openbanking-block',
  },
];

function SecurityHeroIllustration() {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[104px] h-[96px] shrink-0"
      aria-hidden="true"
    >
      {/* Tilted phone base */}
      <path
        d="M28 84L67 66C70 64.6 73.6 65.1 76.2 66.8L97 79.5C99.5 81 99.2 84.6 96.5 85.9L57.5 103.5C54.5 104.9 51 104.4 48.3 102.7L27.5 90.2C25 88.7 25.3 85.2 28 84Z"
        fill="#DCE7F7"
      />
      <path
        d="M28 80.5L67 62.5C70 61.1 73.6 61.6 76.2 63.3L97 76C99.5 77.5 99.2 81.1 96.5 82.4L57.5 100C54.5 101.4 51 100.9 48.3 99.2L27.5 86.7C25 85.2 25.3 81.7 28 80.5Z"
        fill="#FFFFFF"
        stroke="#C7D9F3"
        strokeWidth="1.5"
      />
      {/* Floating blue card / document */}
      <path
        d="M44 21C44 16.5 47.9 13.5 52.3 14.5L83.5 21.8C86.7 22.5 89 25.4 89 28.7V74C89 78.4 85.1 81.4 80.8 80.5L49.5 73.5C46.3 72.8 44 69.9 44 66.6V21Z"
        fill="#FFFFFF"
        stroke="#DBE7FA"
        strokeWidth="1.5"
      />
      <path
        d="M44 21C44 16.5 47.9 13.5 52.3 14.5L83.5 21.8C86.7 22.5 89 25.4 89 28.7V53L44 43V21Z"
        fill="url(#secCardGrad)"
      />
      <rect x="52" y="55" width="24" height="3.5" rx="1.75" fill="#DCE7F7" />
      <rect x="52" y="62" width="16" height="3.5" rx="1.75" fill="#E8F0FC" />

      {/* Shield with S */}
      <path
        d="M46 27L24 34.5V51.5C24 63.5 32.5 73.8 46 78C59.5 73.8 68 63.5 68 51.5V34.5L46 27Z"
        fill="url(#secShieldGrad)"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      <text
        x="46"
        y="59"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        S
      </text>
      <defs>
        <linearGradient id="secCardGrad" x1="44" y1="14" x2="89" y2="53" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1976F3" />
        </linearGradient>
        <linearGradient id="secShieldGrad" x1="26" y1="29" x2="66" y2="76" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#1D6BF3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SecurityServicePage() {
  const router = useRouter();
  const [view, setView] = useState<ViewState>('idle');

  const handleUnavailableClick = () => {
    setView('loading');
    window.setTimeout(() => {
      setView('error');
    }, 900);
  };

  if (view === 'loading') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-white flex items-center justify-center">
        <div
          className="w-14 h-14 rounded-full border-4 border-gray-200 border-t-gray-500 animate-spin"
          aria-label="로딩"
        />
      </div>
    );
  }

  if (view === 'error') {
    return (
      <div className="min-h-screen max-w-[430px] mx-auto bg-white flex flex-col items-center justify-center px-6">
        <p className="text-base font-medium text-text-primary text-center">
          서비스 연결이 불안정합니다.
        </p>
        <p className="mt-2 text-base font-medium text-text-primary text-center">
          인터넷 연결을 확인해주세요.
        </p>
        <Button
          type="button"
          className="mt-8 w-full h-12 rounded-xl text-sm font-semibold cursor-pointer"
          style={{ backgroundColor: 'rgb(25,118,243)', color: 'rgb(255,255,255)' }}
          onClick={() => setView('idle')}
        >
          확인
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-[430px] mx-auto bg-white relative pb-8">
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
          <h1 className="text-[17px] font-bold text-[#0E1014] truncate">보안 서비스</h1>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleUnavailableClick}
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

      {/* Hero Banner (Light Theme matching app) */}
      <section className="px-6 py-7 bg-[rgb(245,248,253)] flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-bold text-[#0E1014] leading-[1.35] tracking-tight">
            보안 서비스로
            <br />
            안심하고
            <br />
            거래해보세요.
          </h2>
          <p className="mt-3 text-[13.5px] text-[#6B7280] leading-[1.5]">
            피싱부터 정보유출까지
            <br />
            피해를 예방할 수 있습니다.
          </p>
        </div>
        <SecurityHeroIllustration />
      </section>

      {/* Security Menu List */}
      <section className="bg-white divide-y divide-[#EEF2F7]">
        {SECURITY_MENUS.map((item) => {
          const rowClass =
            'w-full px-6 py-[18px] flex items-center justify-between text-left hover:bg-[#F8FAFD] active:bg-[#F1F5FB] transition-colors cursor-pointer';
          const icon =
            item.chevron === 'down' ? (
              <ChevronDown className="w-5 h-5 text-[#9AA6B2] shrink-0" />
            ) : (
              <ChevronRight className="w-5 h-5 text-[#9AA6B2] shrink-0" />
            );

          if (item.href) {
            return (
              <Link key={item.id} href={item.href} className={rowClass}>
                <span className="text-[16px] font-semibold text-[#0E1014]">{item.label}</span>
                {icon}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={handleUnavailableClick}
              className={rowClass}
            >
              <span className="text-[16px] font-semibold text-[#0E1014]">{item.label}</span>
              {icon}
            </button>
          );
        })}
      </section>
    </div>
  );
}
