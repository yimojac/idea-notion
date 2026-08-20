import Link from 'next/link'
import { Lightbulb } from 'lucide-react'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold text-lg">
      <Lightbulb className="h-5 w-5" />
      <span>아이디어랩</span>
    </Link>
  )
}
