'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, PieChart, ShoppingBag, Gift, Search, Menu } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { RestrictedModal } from '@/components/restricted-modal';
import { TransferBlockedModal } from '@/components/transfer-blocked-modal';
import { SearchOverlay } from '@/components/search-overlay';
import {
  getAppMode,
  isRestrictedMode,
  setAdminUnlocked,
  setAppMode,
  type AppMode,
} from '@/lib/account-data';

type ViewState = 'idle' | 'loading' | 'error';

export default function MenuPage() {
  const router = useRouter();
  const [view, setView] = useState<ViewState>('idle');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [restrictedModalOpen, setRestrictedModalOpen] = useState(false);
  const [transferBlockedModalOpen, setTransferBlockedModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appMode, setAppModeState] = useState<AppMode>('v1');
  const ideaTapCountRef = useRef(0);
  const ideaTapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setAppModeState(getAppMode());
    setAdminUnlocked(false);
    return () => {
      if (ideaTapTimerRef.current !== null) {
        window.clearTimeout(ideaTapTimerRef.current);
      }
    };
  }, []);

  function resetIdeaTapCount() {
    ideaTapCountRef.current = 0;
    if (ideaTapTimerRef.current !== null) {
      window.clearTimeout(ideaTapTimerRef.current);
      ideaTapTimerRef.current = null;
    }
  }

  function handleSelectMode(mode: AppMode) {
    setAppMode(mode);
    setAppModeState(mode);
  }

  const handleTransferClick = () => {
    resetIdeaTapCount();
    if (isRestrictedMode()) {
      setRestrictedModalOpen(true);
    } else {
      setTransferBlockedModalOpen(true);
    }
  };

  const quickMenus = useMemo(
    () => [
      { id: 'all-accounts', label: '전체계좌 조회', href: '/accounts' },
      { id: 'transfer', label: '계좌이체' },
      { id: 'auto-transfer', label: '자동이체' },
      { id: 'settings', label: '설정/인증' },
      { id: 'call', label: '전화상담' },
      { id: 'security', label: '보안게시판' },
      { id: 'join', label: '참여마당' },
      { id: 'idea', label: '칭찬/불만/제안 아이디어' },
    ],
    []
  );

  function handleUnavailableClick() {
    resetIdeaTapCount();
    setView('loading');
    window.setTimeout(() => {
      setView('error');
    }, 900);
  }

  function handleIdeaClick() {
    ideaTapCountRef.current += 1;
    if (ideaTapTimerRef.current !== null) {
      window.clearTimeout(ideaTapTimerRef.current);
    }
    if (ideaTapCountRef.current >= 5) {
      resetIdeaTapCount();
      handleOpenSettings();
      return;
    }
    ideaTapTimerRef.current = window.setTimeout(() => {
      ideaTapCountRef.current = 0;
      ideaTapTimerRef.current = null;
    }, 2500);
  }

  function handleOpenSettings() {
    setAdminUnlocked(false);
    setUnlocked(false);
    setPassword('');
    setPasswordError(false);
    setAppModeState(getAppMode());
    setSettingsOpen(true);
  }

  function handleSubmitPassword() {
    if (password === '58326248') {
      setUnlocked(true);
      setPassword('');
      setPasswordError(false);
      return;
    }

    setPasswordError(true);
  }

  function handleSettingsOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setAdminUnlocked(false);
      setUnlocked(false);
      setPassword('');
      setPasswordError(false);
    }
    setSettingsOpen(nextOpen);
  }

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
        <p className="text-base font-medium text-text-primary text-center">서비스 연결이 불안정합니다.</p>
        <p className="mt-2 text-base font-medium text-text-primary text-center">인터넷 연결을 확인해주세요.</p>
        <Button
          className="mt-8 w-full h-12 rounded-xl text-sm font-semibold"
          style={{ backgroundColor: 'rgb(25,118,243)', color: 'rgb(255,255,255)' }}
          onClick={() => router.push('/')}
        >
          확인
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-[430px] mx-auto relative pb-20 bg-[rgb(245,248,253)]">
      <div className="px-4 pt-6 pb-5 bg-[rgb(245,248,253)]">
        <div className="flex items-center justify-between">
          <div className="text-[22px] font-bold text-text-primary leading-tight">
            정훈영님 <span className="font-bold">&gt;</span>
          </div>
          <button type="button" className="text-sm font-semibold text-brand" onClick={handleUnavailableClick}>
            설정/인증
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-text-secondary">최근접속 2026.02.06 16:07:09</div>
          <Button variant="outline" className="h-8 px-3 text-xs text-text-secondary border-line bg-white rounded-lg">
            로그아웃
          </Button>
        </div>

        <button
          type="button"
          onClick={() => {
            resetIdeaTapCount();
            setSearchOpen(true);
          }}
          className="mt-5 w-full bg-white rounded-2xl border border-[rgb(153,161,173)] px-4 py-3 flex items-center gap-2 text-left cursor-pointer"
        >
          <span className="text-sm text-text-secondary flex-1">상품, 메뉴, 혜택 등을 검색해보세요.</span>
          <Search className="w-5 h-5 text-text-secondary" />
        </button>
      </div>

      <div className="px-4 py-4">
        <div className="text-sm font-semibold text-text-secondary mb-3">새로 나온 메뉴</div>
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleUnavailableClick}
            className="w-full bg-[rgb(238,243,249)] rounded-2xl py-4 px-4 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="text-base font-semibold text-text-primary">고용산재보험료 과납금 찾기</div>
              <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">NEW</span>
            </div>
          </button>
          <button
            type="button"
            onClick={handleUnavailableClick}
            className="w-full bg-[rgb(238,243,249)] rounded-2xl py-4 px-4 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="text-base font-semibold text-text-primary">신한 20+ 뛰어요</div>
              <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">NEW</span>
            </div>
          </button>
        </div>

        <div className="mt-7 text-sm font-semibold text-text-secondary mb-3">최근 이용 메뉴</div>
        <button
          type="button"
          onClick={handleUnavailableClick}
          className="w-full bg-[rgb(238,243,249)] rounded-2xl py-4 px-4 text-left"
        >
          <div className="flex items-center justify-between">
            <div className="text-base font-semibold text-text-primary">고용산재보험료 과납금 찾기</div>
            <span className="text-text-muted">☆</span>
          </div>
        </button>
      </div>

      <div className="h-3 bg-[rgb(235,240,246)]" />

      <div className="px-4 py-5 bg-white">
        <div className="text-sm font-semibold text-text-secondary mb-4">자주쓰는 메뉴</div>
        <div className="space-y-6">
          {quickMenus.map((m) => {
            const common = 'block w-full text-left text-[18px] font-semibold text-text-primary';

            if ('href' in m && m.href) {
              return (
                <Link key={m.id} href={m.href} className={common}>
                  {m.label}
                </Link>
              );
            }

            if (m.id === 'transfer' || m.id === 'auto-transfer') {
              return (
                <button key={m.id} type="button" onClick={handleTransferClick} className={common}>
                  {m.label}
                </button>
              );
            }

            if (m.id === 'idea') {
              return (
                <button key={m.id} type="button" onClick={handleIdeaClick} className={common}>
                  {m.label}
                </button>
              );
            }

            return (
              <button key={m.id} type="button" onClick={handleUnavailableClick} className={common}>
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[430px] border-t border-line py-2"
        style={{ backgroundColor: 'rgb(245, 248, 253)' }}
      >
        <div className="grid grid-cols-5 text-center text-xs">
          <Link href="/" className="flex flex-col items-center gap-0.5 text-text-secondary">
            <Home className="w-5 h-5" />
            <span>홈</span>
          </Link>
          <Link href="/accounts" className="flex flex-col items-center gap-0.5 text-text-secondary">
            <PieChart className="w-5 h-5" />
            <span>자산관리</span>
          </Link>
          <button type="button" onClick={handleUnavailableClick} className="flex flex-col items-center gap-0.5 text-text-secondary">
            <ShoppingBag className="w-5 h-5" />
            <span>상품</span>
          </button>
          <button type="button" onClick={handleUnavailableClick} className="flex flex-col items-center gap-0.5 text-text-secondary">
            <Gift className="w-5 h-5" />
            <span>혜택</span>
          </button>
          <div className="flex flex-col items-center gap-0.5 text-brand">
            <Menu className="w-5 h-5" />
            <span>전체메뉴</span>
          </div>
        </div>
      </nav>

      <Dialog open={settingsOpen} onOpenChange={handleSettingsOpenChange}>
        <DialogContent className="rounded-2xl" showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-text-primary">설정/인증</DialogTitle>
          </DialogHeader>

          {unlocked ? (
            <div className="space-y-3">
              <div className="text-sm font-semibold text-text-primary text-center">기본 버전 / 모드 선택</div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={appMode === 'v1' ? 'default' : 'outline'}
                  className="h-11 rounded-xl text-xs font-semibold"
                  style={appMode === 'v1' ? { backgroundColor: 'rgb(25,118,243)', color: 'rgb(255,255,255)' } : undefined}
                  onClick={() => handleSelectMode('v1')}
                >
                  {appMode === 'v1' ? '버전 1 (기본 적용중)' : '버전 1 (기본)'}
                </Button>
                <Button
                  type="button"
                  variant={appMode === 'restricted' ? 'default' : 'outline'}
                  className="h-11 rounded-xl text-xs font-semibold"
                  style={appMode === 'restricted' ? { backgroundColor: 'rgb(225, 29, 72)', color: 'rgb(255,255,255)' } : undefined}
                  onClick={() => handleSelectMode('restricted')}
                >
                  {appMode === 'restricted' ? '지급정지 버전 (적용중)' : '지급정지 버전'}
                </Button>
              </div>
              <div className="text-xs text-text-secondary text-center">
                {appMode === 'v1' && '현재: [버전 1 · 정상 이체 가능 (기본)]'}
                {appMode === 'restricted' && '현재: [지급정지 버전 · 사고신고 계좌 팝업 표출]'}
              </div>

              <div className="pt-2 border-t border-line">
                <Button
                  className="w-full h-11 rounded-xl text-sm font-semibold bg-gray-800 text-white"
                  onClick={() => {
                    setAdminUnlocked(true);
                    setUnlocked(false);
                    setSettingsOpen(false);
                    router.push('/admin');
                  }}
                >
                  거래내역 관리로 이동
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmitPassword();
                  }
                }}
                placeholder="비밀번호 입력"
              />
              {passwordError && (
                <div className="text-xs" style={{ color: 'rgb(225, 29, 72)' }}>
                  비밀번호가 올바르지 않습니다.
                </div>
              )}
              <Button
                className="w-full h-11 rounded-xl text-sm font-semibold"
                style={{ backgroundColor: 'rgb(25,118,243)', color: 'rgb(255,255,255)' }}
                onClick={handleSubmitPassword}
              >
                확인
              </Button>
            </div>
          )}

          <Button
            variant="ghost"
            className="w-full h-11 rounded-xl text-sm font-semibold text-text-secondary"
            onClick={() => handleSettingsOpenChange(false)}
          >
            닫기
          </Button>
        </DialogContent>
      </Dialog>

      {/* Restricted Modal */}
      <RestrictedModal open={restrictedModalOpen} onOpenChange={setRestrictedModalOpen} />
      {/* Transfer Blocked Modal */}
      <TransferBlockedModal open={transferBlockedModalOpen} onOpenChange={setTransferBlockedModalOpen} />
      {/* Search Overlay */}
      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
