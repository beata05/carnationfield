import type { Metadata } from 'next'
import { Jua } from 'next/font/google'
import './globals.css'

const jua = Jua({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-jua',
})

export const metadata: Metadata = {
  title: '어버이날 카네이션 꽃밭 🌸',
  description: '소중한 분께 카네이션 한 송이를 전하세요',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${jua.variable} font-sans`}>{children}</body>
    </html>
  )
}
