import React from 'react'
import { RANKS } from '@/data/mockData'
import { StatBadge } from '@/components/shared/GlowBackground'

function getRank(xp: number) {
  let rank = RANKS[0]
  for (const r of RANKS) { if (xp >= r.minXP) rank = r }
  return rank
}

/* ─── UserRow ─────────────────────────────────────────────────────── */
interface UserRowProps {
  position: number
  name: string
  initials: string
  avatarColor: string
  xp: number
  isMe?: boolean
}

export const UserRow: React.FC<UserRowProps> = ({
  position, name, initials, avatarColor, xp, isMe,
}) => {
  const rank = getRank(xp)
  const medals = ['🥇', '🥈', '🥉']

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 14px',
        borderRadius: 8,
        background: isMe ? 'rgba(0,210,106,0.05)' : 'var(--bg-card)',
        border: `1px solid ${isMe ? 'rgba(0,210,106,0.3)' : 'var(--border-default)'}`,
        transition: 'border-color 0.15s',
      }}
    >
      {/* Position */}
      <div
        style={{
          width: 28,
          textAlign: 'center',
          fontSize: position <= 3 ? 20 : 16,
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          color: position === 1 ? 'var(--accent-yellow)' : position === 2 ? '#c0c0c0' : position === 3 ? '#cd7f32' : 'var(--text-muted)',
          flexShrink: 0,
        }}
      >
        {position <= 3 ? medals[position - 1] : position}
      </div>

      {/* Avatar */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: `${avatarColor}20`,
          border: `2px solid ${avatarColor}60`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 13,
          fontWeight: 700,
          color: avatarColor,
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
        }}
      >
        {initials}
      </div>

      {/* Name + rank */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>{name}</span>
          {isMe && <StatBadge color="green" style={{ fontSize: 10 }}>YOU</StatBadge>}
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            padding: '1px 7px',
            borderRadius: 4,
            background: `${rank.color}15`,
            border: `1px solid ${rank.color}30`,
            fontSize: 11,
            fontWeight: 600,
            color: rank.color,
          }}
        >
          {rank.emoji} {rank.name}
        </div>
      </div>

      {/* XP */}
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: avatarColor, fontSize: 16 }}>
          {xp.toLocaleString()}
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>XP</div>
      </div>
    </div>
  )
}

/* ─── RankCard (tier display) ─────────────────────────────────────── */
interface RankCardProps {
  rank: typeof RANKS[0]
  isCurrentRank: boolean
  xp: number
}

export const RankCard: React.FC<RankCardProps> = ({ rank, isCurrentRank, xp }) => (
  <div
    style={{
      padding: '5px 10px',
      borderRadius: 6,
      border: `1px solid ${isCurrentRank ? rank.color : rank.color + '30'}`,
      background: isCurrentRank ? `${rank.color}15` : `${rank.color}08`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      transition: 'all 0.15s',
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{ fontSize: 13, fontWeight: 700, color: rank.color }}>
      {rank.emoji} {rank.name}
    </span>
    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
      {rank.minXP === 0 ? '0' : rank.minXP >= 1000 ? `${rank.minXP / 1000}k` : rank.minXP} XP
    </span>
    {isCurrentRank && (
      <span style={{ fontSize: 10, color: rank.color, fontWeight: 600 }}>← You</span>
    )}
  </div>
)
