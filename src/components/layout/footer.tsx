import { Container } from './container'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="py-8 md:py-12">
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p className="mb-2">
              좋은 아이디어를 공유하고 함께 검증해보세요.
            </p>
            <p>&copy; {currentYear} 아이디어랩. 모든 권리 보유.</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
