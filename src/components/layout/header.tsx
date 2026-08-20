'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { Logo } from '@/components/common/logo'
import { Container } from './container'
import { MobileNav } from './mobile-nav'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header className="border-b border-border bg-background sticky top-0 z-40">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Logo />

            {/* 홈 링크는 로고에 포함되므로 별도 내비게이션 항목 불필요 */}

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">메뉴</span>
              </Button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />
    </>
  )
}
