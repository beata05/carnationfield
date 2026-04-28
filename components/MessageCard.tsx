'use client'

import { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Carnation } from '@/lib/supabase'
import CarnationSVG from './CarnationSVG'

interface Props {
  carnation: Carnation | null
  onClose: () => void
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`
}

export default function MessageCard({ carnation, onClose }: Props) {
  const captureRef = useRef<HTMLDivElement>(null)

  /* ── 카카오톡 공유 (Web Share API) ── */
  const handleShare = async () => {
    if (!carnation) return
    const text = `${carnation.nickname}님의 카네이션 메시지\n\n"${carnation.message}"\n\n어버이날 카네이션 꽃밭에서 마음을 전하세요 🌸`
    if (navigator.share) {
      try {
        await navigator.share({ title: '어버이날 카네이션 🌸', text, url: window.location.href })
      } catch {
        // 공유 취소 시 무시
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`)
        alert('링크가 클립보드에 복사되었어요!')
      } catch {
        alert('공유 기능을 지원하지 않는 환경이에요.')
      }
    }
  }

  /* ── 이미지 저장 ── */
  const handleSaveImage = async () => {
    if (!captureRef.current || !carnation) return
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#faf6f0',
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        width: 600,
        height: 800,
      })
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = '나의카네이션.png'
      link.click()
    } catch (e) {
      console.error('이미지 저장 실패:', e)
    }
  }

  return (
    <>
      {/* ── 화면에 표시되는 카드 UI ── */}
      <AnimatePresence>
        {carnation && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/25 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />

            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative w-full max-w-xs rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  background: `linear-gradient(160deg, ${carnation.color}22 0%, #fff9fb 60%, #fff 100%)`,
                }}
                initial={{ scale: 0.7, rotate: -4 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0.7, rotate: 4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* 카드 본문 */}
                <div>
                  <div className="h-2 w-full" style={{ background: carnation.color }} />

                  <div className="p-7 flex flex-col items-center gap-4">
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.1 }}
                    >
                      <CarnationSVG color={carnation.color} size={72} />
                    </motion.div>

                    <div className="text-center">
                      <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-1">
                        From
                      </p>
                      <p className="text-lg font-bold" style={{ color: carnation.color }}>
                        {carnation.nickname}
                      </p>
                    </div>

                    <div className="w-full rounded-2xl bg-white/70 px-5 py-4 shadow-inner">
                      <p className="text-sm text-gray-600 leading-relaxed text-center whitespace-pre-wrap">
                        {carnation.message}
                      </p>
                    </div>

                    <p className="text-xs text-gray-300">{formatDate(carnation.created_at)}</p>
                  </div>
                </div>

                {/* 버튼 영역 */}
                <div className="px-7 pb-7 flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleShare}
                      className="rounded-xl py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90"
                      style={{ background: carnation.color }}
                    >
                      💬 카카오 공유
                    </button>
                    <button
                      onClick={handleSaveImage}
                      className="rounded-xl py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 bg-stone-400"
                    >
                      🖼 이미지 저장
                    </button>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-full rounded-xl py-2.5 text-sm font-semibold bg-white border transition-all hover:opacity-80"
                    style={{ color: carnation.color, borderColor: `${carnation.color}66` }}
                  >
                    닫기
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── 오프스크린 캡처 전용 div (화면에 보이지 않음) ── */}
      {carnation && (
        <div
          ref={captureRef}
          aria-hidden
          style={{
            position: 'fixed',
            left: '-9999px',
            top: 0,
            width: '600px',
            height: '800px',
            backgroundColor: '#faf6f0',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(180,160,130,0.06) 28px, rgba(180,160,130,0.06) 29px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '40px 48px 36px',
            gap: '16px',
            fontFamily: "'Jua', sans-serif",
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          {/* 코너 장식 꽃 */}
          <div style={{ position: 'absolute', top: 20, left: 20, opacity: 0.35 }}>
            <CarnationSVG color={carnation.color} size={32} />
          </div>
          <div style={{ position: 'absolute', top: 20, right: 20, opacity: 0.35 }}>
            <CarnationSVG color={carnation.color} size={32} />
          </div>
          <div style={{ position: 'absolute', bottom: 52, left: 14, opacity: 0.25 }}>
            <CarnationSVG color={carnation.color} size={24} />
          </div>
          <div style={{ position: 'absolute', bottom: 52, right: 14, opacity: 0.25 }}>
            <CarnationSVG color={carnation.color} size={24} />
          </div>

          {/* 상단 포인트 바 */}
          <div
            style={{
              width: '56px',
              height: '4px',
              borderRadius: '2px',
              background: carnation.color,
              marginTop: '8px',
              flexShrink: 0,
            }}
          />

          {/* 타이틀 */}
          <div
            style={{
              fontSize: '15px',
              fontWeight: 'bold',
              color: '#be185d',
              letterSpacing: '0.5px',
              flexShrink: 0,
            }}
          >
            어버이날 카네이션 꽃밭 🌸
          </div>

          {/* 대형 카네이션 */}
          <div style={{ flexShrink: 0 }}>
            <CarnationSVG color={carnation.color} size={130} />
          </div>

          {/* From / 닉네임 */}
          <div style={{ textAlign: 'center', flexShrink: 0 }}>
            <div
              style={{
                fontSize: '11px',
                color: '#9ca3af',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                marginBottom: '6px',
              }}
            >
              From
            </div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: carnation.color }}>
              {carnation.nickname}
            </div>
          </div>

          {/* 메시지 박스 */}
          <div
            style={{
              width: '100%',
              borderRadius: '18px',
              background: 'rgba(255, 255, 255, 0.88)',
              padding: '22px 26px',
              boxShadow: '0 2px 18px rgba(0,0,0,0.07)',
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <p
              style={{
                fontSize: '15px',
                color: '#4b5563',
                lineHeight: 1.9,
                textAlign: 'center',
                whiteSpace: 'pre-wrap',
                margin: 0,
                wordBreak: 'keep-all',
              }}
            >
              {carnation.message}
            </p>
          </div>

          {/* 날짜 */}
          <div style={{ fontSize: '12px', color: '#c8b8b0', flexShrink: 0 }}>
            {formatDate(carnation.created_at)}
          </div>

          {/* 하단 그라디언트 바 */}
          <div
            style={{
              width: '100%',
              height: '3px',
              borderRadius: '2px',
              background: `linear-gradient(90deg, transparent, ${carnation.color}99, transparent)`,
              flexShrink: 0,
            }}
          />
        </div>
      )}
    </>
  )
}
