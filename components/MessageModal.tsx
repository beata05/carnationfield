'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = [
  { label: '진분홍', value: '#E91E8C' },
  { label: '빨강', value: '#D32F2F' },
  { label: '연분홍', value: '#F48FB1' },
  { label: '코랄', value: '#FF6B6B' },
  { label: '라벤더', value: '#CE93D8' },
]

interface Props {
  open: boolean
  onClose: () => void
  onSubmit: (nickname: string, message: string, color: string) => Promise<void>
}

export default function MessageModal({ open, onClose, onSubmit }: Props) {
  const [nickname, setNickname] = useState('')
  const [message, setMessage] = useState('')
  const [color, setColor] = useState(COLORS[0].value)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nickname.trim() || !message.trim()) return
    setLoading(true)
    await onSubmit(nickname.trim(), message.trim(), color)
    setLoading(false)
    setNickname('')
    setMessage('')
    setColor(COLORS[0].value)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed z-50 inset-0 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-sm p-7"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-rose-500 mb-1 text-center">
                🌸 카네이션 한 송이 전하기
              </h2>
              <p className="text-sm text-gray-400 text-center mb-5">
                소중한 분께 따뜻한 마음을 전해보세요
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Nickname */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1 block">
                    닉네임
                  </label>
                  <input
                    type="text"
                    maxLength={12}
                    placeholder="예: 둘째 딸"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full rounded-xl border border-rose-100 bg-rose-50/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 placeholder-gray-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-1 block">
                    메시지
                  </label>
                  <textarea
                    maxLength={300}
                    rows={4}
                    placeholder="사랑해요, 엄마 아빠 ♥"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-rose-100 bg-rose-50/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 placeholder-gray-300 resize-none"
                  />
                  <p className="text-right text-xs text-gray-300 mt-0.5">
                    <span className={message.length >= 270 ? 'text-rose-400' : ''}>
                      {message.length}
                    </span>
                    /300
                  </p>
                </div>

                {/* Color picker */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 mb-2 block">
                    카네이션 색상
                  </label>
                  <div className="flex gap-2">
                    {COLORS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setColor(c.value)}
                        className="w-8 h-8 rounded-full border-2 transition-all"
                        style={{
                          backgroundColor: c.value,
                          borderColor: color === c.value ? '#374151' : 'transparent',
                          transform: color === c.value ? 'scale(1.2)' : 'scale(1)',
                        }}
                        title={c.label}
                      />
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm text-gray-400 hover:bg-gray-50 transition-colors"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !nickname.trim() || !message.trim()}
                    className="flex-1 rounded-xl bg-gradient-to-r from-rose-400 to-pink-500 py-2.5 text-sm font-semibold text-white shadow-md hover:from-rose-500 hover:to-pink-600 disabled:opacity-50 transition-all"
                  >
                    {loading ? '심는 중…' : '꽃 심기 🌸'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
