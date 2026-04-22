'use client'

import { motion, AnimatePresence } from 'framer-motion'
import type { Carnation } from '@/lib/supabase'
import CarnationSVG from './CarnationSVG'

interface Props {
  carnation: Carnation
  onClick: (c: Carnation) => void
  size?: number
  isHighlighted?: boolean
}

export default function CarnationFlower({ carnation, onClick, size = 52, isHighlighted = false }: Props) {
  return (
    <motion.button
      className="absolute cursor-pointer select-none focus:outline-none"
      style={{ left: `${carnation.x}%`, top: `${carnation.y}%` }}
      initial={{ scale: 0, rotate: -15, opacity: 0 }}
      animate={{
        scale: [0, 1.18, 0.95, 1.06, 0.98, 1],
        rotate: [-15, 4, -3, 2, -1, 0],
        opacity: [0, 1, 1, 1, 1, 1],
      }}
      transition={{
        duration: 1.1,
        times: [0, 0.38, 0.55, 0.70, 0.85, 1],
        ease: 'easeOut',
      }}
      whileHover={{ scale: 1.2, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => onClick(carnation)}
      title={`${carnation.nickname}의 카네이션`}
    >
      {/* 하이라이트 링 — 내 꽃일 때만 표시 */}
      <AnimatePresence>
        {isHighlighted && (
          <>
            {/* 외부 파동 링 */}
            <motion.span
              key="ring-outer"
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                margin: '-8px',
                border: `2.5px solid ${carnation.color}`,
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.7, 1], opacity: [0.9, 0, 0.9] }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
            />
            {/* 내부 글로우 링 */}
            <motion.span
              key="ring-inner"
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                margin: '-4px',
                boxShadow: `0 0 0 2px ${carnation.color}, 0 0 14px 4px ${carnation.color}88`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [1, 0.5, 1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}
      </AnimatePresence>

      <CarnationSVG color={carnation.color} size={size} />
    </motion.button>
  )
}
