'use client';

import { AlertTriangle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface TransferBlockedModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TransferBlockedModal({ open, onOpenChange }: TransferBlockedModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[340px] rounded-2xl p-6 text-center" showCloseButton={false}>
        <div className="flex justify-center pt-1">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
        </div>
        <DialogHeader className="pt-1">
          <DialogTitle className="text-base font-bold text-text-primary text-center">
            이체 거래 제한 안내
          </DialogTitle>
        </DialogHeader>
        <div className="py-2 text-sm font-medium text-text-primary leading-relaxed text-center break-keep space-y-2.5">
          <p>
            이상금융거래가 감지되어 전자금융 이체 거래가 제한되었습니다.
          </p>
          <p className="text-text-secondary font-normal">
            거래 소명 및 제한 해제를 위해 신분증과 관련 증빙자료를 지참하시어{' '}
            <span className="font-semibold text-text-primary">신한은행 오금동지점</span>으로
            방문해 주시기 바랍니다.
          </p>
        </div>
        <div className="rounded-xl bg-[rgb(245,248,253)] px-3.5 py-2.5 text-left text-xs text-text-secondary space-y-1">
          <div className="flex justify-between gap-2">
            <span className="text-text-muted shrink-0">방문 영업점</span>
            <span className="font-semibold text-text-primary">신한은행 오금동지점</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-text-muted shrink-0">구비 서류</span>
            <span className="font-semibold text-text-primary">신분증, 소명 증빙자료</span>
          </div>
        </div>
        <div className="mt-2">
          <Button
            className="w-full h-11 rounded-xl text-sm font-semibold text-white"
            style={{ backgroundColor: 'rgb(25,118,243)' }}
            onClick={() => onOpenChange(false)}
          >
            확인
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
