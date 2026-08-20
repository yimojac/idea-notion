'use client'

import {
  Sheet,
  SheetContent,
  SheetHeader,
} from '@/components/ui/sheet'
import { Logo } from '@/components/common/logo'

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-72">
        <SheetHeader className="mb-6">
          <Logo />
        </SheetHeader>
        {/* 모바일에서도 로고 클릭으로 홈으로 이동 가능 */}
      </SheetContent>
    </Sheet>
  )
}
