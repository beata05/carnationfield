'use client'

interface CarnationSVGProps {
  color: string
  size?: number
}

export default function CarnationSVG({ color, size = 52 }: CarnationSVGProps) {
  // Derive slightly darker shade for inner petals
  const id = `c-${color.replace('#', '')}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.18))' }}
    >
      {/* Stem */}
      <path
        d="M26 48 Q24 54 22 58"
        stroke="#5a9e4a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Leaf left */}
      <path
        d="M25 50 Q18 46 16 50 Q20 54 25 52Z"
        fill="#6dbc58"
        opacity="0.9"
      />
      {/* Leaf right */}
      <path
        d="M26 51 Q33 47 35 51 Q31 55 26 53Z"
        fill="#6dbc58"
        opacity="0.9"
      />

      {/* Sepal */}
      <ellipse cx="26" cy="44" rx="5" ry="4" fill="#6dbc58" />

      {/* Outer petals ring — 8 petals */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const cx = 26 + 13 * Math.cos(angle)
        const cy = 22 + 13 * Math.sin(angle)
        return (
          <ellipse
            key={`op-${i}`}
            cx={cx}
            cy={cy}
            rx="8"
            ry="5"
            fill={color}
            opacity="0.85"
            transform={`rotate(${i * 45} ${cx} ${cy})`}
          />
        )
      })}

      {/* Mid petals ring — 8 petals, offset 22.5° */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = ((i * 45 + 22.5) * Math.PI) / 180
        const cx = 26 + 8 * Math.cos(angle)
        const cy = 22 + 8 * Math.sin(angle)
        return (
          <ellipse
            key={`mp-${i}`}
            cx={cx}
            cy={cy}
            rx="7"
            ry="4.2"
            fill={color}
            opacity="0.9"
            transform={`rotate(${i * 45 + 22.5} ${cx} ${cy})`}
          />
        )
      })}

      {/* Inner petals ring — 6 petals */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i * 60 * Math.PI) / 180
        const cx = 26 + 5 * Math.cos(angle)
        const cy = 22 + 5 * Math.sin(angle)
        return (
          <ellipse
            key={`ip-${i}`}
            cx={cx}
            cy={cy}
            rx="5.5"
            ry="3.5"
            fill={color}
            transform={`rotate(${i * 60} ${cx} ${cy})`}
          />
        )
      })}

      {/* Center highlight */}
      <circle cx="26" cy="22" r="4.5" fill={color} />
      <circle cx="25" cy="21" r="2" fill="white" opacity="0.35" />

      {/* Ruffled edge dots for texture */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        return (
          <circle
            key={`d-${i}`}
            cx={26 + 16 * Math.cos(angle)}
            cy={22 + 16 * Math.sin(angle)}
            r="2.5"
            fill={color}
            opacity="0.6"
          />
        )
      })}
    </svg>
  )
}
