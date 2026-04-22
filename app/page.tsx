'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { supabase, type Carnation } from '@/lib/supabase'
import CarnationFlower from '@/components/CarnationFlower'
import MessageModal from '@/components/MessageModal'
import MessageCard from '@/components/MessageCard'

/* ─── deterministic size from id hash ─────────────────────────────────── */
function idToSize(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) & 0xffffffff
  }
  return Math.round(40 + (Math.abs(hash) / 0xffffffff) * 28) // 40–68px
}

/* ─── floating petal decoration ───────────────────────────────────────── */
const PETAL_COLORS = ['#f9a8d4', '#fda4af', '#e879f9', '#c084fc', '#fb7185']

function FloatingPetal({ index }: { index: number }) {
  const left = `${(index * 17 + 5) % 95}%`
  const delay = (index * 0.7) % 6
  const duration = 8 + (index % 5)
  const color = PETAL_COLORS[index % PETAL_COLORS.length]
  const size = 8 + (index % 4) * 4

  return (
    <motion.div
      className="pointer-events-none fixed"
      style={{ left, top: '-40px', zIndex: 1 }}
      animate={{ y: '110vh', rotate: 360, x: [0, 30, -20, 10, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 20 20">
        <ellipse cx="10" cy="10" rx="6" ry="10" fill={color} opacity="0.7" transform="rotate(30 10 10)" />
        <ellipse cx="10" cy="10" rx="6" ry="10" fill={color} opacity="0.5" transform="rotate(-30 10 10)" />
      </svg>
    </motion.div>
  )
}

/* ─── main page ────────────────────────────────────────────────────────── */
export default function Home() {
  const [carnations, setCarnations] = useState<Carnation[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<Carnation | null>(null)
  const [highlightedId, setHighlightedId] = useState<string | null>(null)

  // count는 별도 state 없이 항상 carnations와 동기화
  const count = carnations.length

  // Realtime 콜백은 stale closure → ref로 최신 pending ID 공유
  const pendingMyIdRef = useRef<string | null>(null)

  /* ── initial fetch ── */
  useEffect(() => {
    const fetchAll = async () => {
      const { data } = await supabase
        .from('carnations')
        .select('*')
        .order('created_at', { ascending: true })
      if (data) setCarnations(data as Carnation[])
    }
    fetchAll()
  }, [])

  /* ── realtime subscription ── */
  useEffect(() => {
    const channel = supabase
      .channel('carnations-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'carnations' },
        (payload) => {
          const newFlower = payload.new as Carnation
          setCarnations((prev) => {
            if (prev.some((c) => c.id === newFlower.id)) return prev
            return [...prev, newFlower]
          })
          // 내가 심은 꽃이면 자동으로 카드 팝업 + 하이라이트
          if (pendingMyIdRef.current === newFlower.id) {
            pendingMyIdRef.current = null
            setSelectedCard(newFlower)
            setHighlightedId(newFlower.id)
            setTimeout(() => setHighlightedId(null), 6000)
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  /* ── submit handler ── */
  const handleSubmit = useCallback(
    async (nickname: string, message: string, color: string) => {
      const x = Math.random() * 85 + 2
      const y = Math.random() * 78 + 2

      // .select().single()으로 삽입된 행의 실제 ID를 받아옴
      const { data, error } = await supabase
        .from('carnations')
        .insert([{ nickname, message, color, x, y }])
        .select()
        .single()

      if (error) { console.error('Supabase error:', error.message); return }

      // ref에 저장 → Realtime 콜백에서 읽어 자동 팝업 + 하이라이트 처리
      pendingMyIdRef.current = (data as Carnation).id
    },
    []
  )

  return (
    <main className="paper-bg relative w-screen h-screen overflow-hidden select-none">
      {/* ── Floating petals ── */}
      {Array.from({ length: 12 }).map((_, i) => (
        <FloatingPetal key={i} index={i} />
      ))}

      {/* ── Header ── */}
      <motion.header
        className="absolute top-0 left-0 right-0 z-10 flex flex-col items-center pt-8 gap-1 pointer-events-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-rose-500 drop-shadow-sm">
          어버이날 카네이션 꽃밭
        </h1>
        <p className="text-sm text-rose-300 font-medium">
          {count > 0
            ? `벌써 ${count}송이의 카네이션이 피었어요 🌸`
            : '첫 번째 카네이션을 심어보세요 🌱'}
        </p>
      </motion.header>

      {/* ── Carnation flowers ── */}
      <div className="absolute inset-0 z-20">
        {carnations.map((c) => (
          <CarnationFlower
            key={c.id}
            carnation={c}
            onClick={setSelectedCard}
            size={idToSize(c.id)}
            isHighlighted={c.id === highlightedId}
          />
        ))}
      </div>

      {/* ── Ground grass decoration ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20">
          <path
            d="M0,40 Q120,10 240,40 Q360,70 480,35 Q600,5 720,40 Q840,70 960,35 Q1080,5 1200,40 Q1320,70 1440,40 L1440,80 L0,80 Z"
            fill="#d1fae5"
            opacity="0.6"
          />
          <path
            d="M0,55 Q180,30 360,55 Q540,78 720,50 Q900,25 1080,55 Q1260,78 1440,55 L1440,80 L0,80 Z"
            fill="#a7f3d0"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* ── CTA button ── */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 z-30 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
      >
        <motion.button
          onClick={() => setModalOpen(true)}
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-fuchsia-400 text-white font-bold text-base shadow-lg shadow-pink-300/50"
          whileHover={{ scale: 1.06, boxShadow: '0 8px 30px rgba(244,114,182,0.45)' }}
          whileTap={{ scale: 0.95 }}
        >
          🌸 마음 전하기
        </motion.button>
        <p className="text-xs text-rose-300">꽃을 클릭하면 메시지를 볼 수 있어요</p>
      </motion.div>

      {/* ── Modals ── */}
      <MessageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
      <MessageCard
        carnation={selectedCard}
        onClose={() => setSelectedCard(null)}
      />
    </main>
  )
}
