'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Search, ShieldCheck, X } from 'lucide-react';

interface SearchOverlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SearchItem {
  id: string;
  title: string;
  description: string;
  href: string;
  fullText: string;
  coreTerms: string[];
}

const SEARCHABLE_ITEMS: SearchItem[] = [
  {
    id: 'credit-block',
    title: '여신거래 안심차단 서비스',
    description: '여신거래 안심차단 서비스 안내 · 차단상태 조회',
    href: '/credit-block',
    fullText: '여신거래안심차단서비스안내',
    coreTerms: ['여신', '안심', '차단'],
  },
  {
    id: 'nonface-account-block',
    title: '비대면 계좌개설 안심차단 서비스',
    description: '비대면 계좌개설 안심차단 안내 · 차단 서비스 조회',
    href: '/nonface-account-block',
    fullText: '비대면계좌개설안심차단서비스안내',
    coreTerms: ['비대면', '계좌개설', '안심', '차단'],
  },
  {
    id: 'openbanking-block',
    title: '오픈뱅킹 안심차단 서비스',
    description: '오픈뱅킹 안심차단 서비스 안내 · 차단내역 조회',
    href: '/openbanking-block',
    fullText: '오픈뱅킹안심차단서비스안내',
    coreTerms: ['오픈', '오픈뱅킹', '뱅킹', '안심', '차단'],
  },
];

function matchesSearchItem(item: SearchItem, rawQuery: string): boolean {
  const trimmed = rawQuery.trim();
  if (!trimmed) return false;

  const compact = trimmed.replace(/\s+/g, '');
  if (compact.length < 2) {
    return false;
  }

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const hasCoreTerm = item.coreTerms.some(
    (term) => compact.includes(term) || term.includes(compact)
  );

  if (!hasCoreTerm) {
    return false;
  }

  if (item.fullText.includes(compact)) {
    return true;
  }

  return tokens.every((token) => item.fullText.includes(token));
}

export function SearchOverlay({ open, onOpenChange }: SearchOverlayProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  const trimmedQuery = query.trim();
  const results = trimmedQuery
    ? SEARCHABLE_ITEMS.filter((item) => matchesSearchItem(item, trimmedQuery))
    : [];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmedQuery) {
      inputRef.current?.focus();
      return;
    }
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  const handleSelectItem = (item: SearchItem) => {
    onOpenChange(false);
    router.push(item.href);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/20 flex justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="통합 검색"
    >
      <div className="w-full max-w-[430px] h-full bg-white flex flex-col">
        {/* Search Header */}
        <div className="px-3 py-3 border-b border-[#E7EDF6] bg-white flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="뒤로가기"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#0E1014] hover:bg-gray-100 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <form onSubmit={handleSubmit} className="flex-1 min-w-0">
            <div className="bg-[#F5F8FD] focus-within:bg-white rounded-2xl border border-[rgb(153,161,173)] focus-within:border-[rgb(25,118,243)] px-3.5 py-2.5 flex items-center gap-2 transition-colors">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="상품, 메뉴, 혜택 등을 검색해보세요."
                className="flex-1 min-w-0 bg-transparent text-sm text-[#0E1014] placeholder:text-[#7A8699] outline-none"
                enterKeyHint="search"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="검색어 지우기"
                  className="w-5 h-5 rounded-full bg-[#CBD5E1] text-white flex items-center justify-center shrink-0 hover:bg-[#94A3B8] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                aria-label="검색"
                className="text-[#7A8699] hover:text-[#1976F3] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>

        {/* Search Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 bg-white">
          {trimmedQuery ? (
            results.length > 0 ? (
              <div>
                <div className="text-xs font-semibold text-[#7A8699] mb-3">
                  메뉴 <span className="text-[#1976F3]">{results.length}</span>
                </div>
                <div className="space-y-2.5">
                  {results.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectItem(item)}
                      className="w-full bg-[#F5F8FD] hover:bg-[#EBF2FC] border border-[#E7EDF6] rounded-2xl px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#E3F2FD] flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-5 h-5 text-[#1976F3]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[15px] font-semibold text-[#0E1014] truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#7A8699] mt-0.5 truncate">
                            {item.description}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#9AA6B2] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-full bg-[#F1F5FB] flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-[#9AA6B2]" />
                </div>
                <p className="text-base font-semibold text-[#0E1014]">검색 결과가 없습니다.</p>
                <p className="mt-1.5 text-sm text-[#7A8699] break-all">
                  &lsquo;{trimmedQuery}&rsquo;에 대한 검색 결과를 찾지 못했습니다.
                </p>
                <p className="mt-1 text-xs text-[#9AA6B2]">다른 검색어로 다시 검색해보세요.</p>
              </div>
            )
          ) : (
            <div className="pt-8 text-center">
              <p className="text-sm text-[#7A8699]">상품, 메뉴, 혜택 등을 검색해보세요.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
