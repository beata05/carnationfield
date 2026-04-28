import type { Metadata } from 'next'
import { Jua } from 'next/font/google'
import './globals.css'

const jua = Jua({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-jua',
})

export const metadata: Metadata = {
  title: '부모님을 위한 카네이션이 도착했습니다!🌸',
  description: '정성껏 기른 마음을 확인해보세요.',
  openGraph: {
    title: '부모님을 위한 카네이션이 도착했습니다!🌸',
    description: '정성껏 기른 마음을 확인해보세요.',
    images: [
      {
        url: 'https://v1.screenshot.11ty.dev/https%3A%2F%2Fcarnationfield.vercel.app/opengraph/_1200x630',
        width: 1200,
        height: 630,
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${jua.variable} font-sans`}>{children}</body>
    </html>
  )
}
