import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Home, CheckSquare, Dumbbell, Utensils, Target, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/',         label: 'Home',     Icon: Home },
  { path: '/habits',   label: 'Habits',   Icon: CheckSquare },
  { path: '/workouts', label: 'Workout',  Icon: Dumbbell },
  { path: '/calories', label: 'Calories', Icon: Utensils },
  { path: '/goals',    label: 'Goals',    Icon: Target },
  { path: '/settings', label: 'Settings', Icon: Settings },
]

export const BottomNavigation: React.FC = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav
      style={{
        display: 'flex',
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(13,17,23,0.97)',
        backdropFilter: 'blur(12px)',
        flexShrink: 0,
        height: 'var(--bottom-nav-height)',
      }}
    >
      {NAV_ITEMS.map(({ path, label, Icon }) => {
        const active = pathname === path
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              background: 'transparent',
              border: 'none',
              color: active ? 'var(--accent-green)' : 'var(--text-dim)',
              fontSize: 10,
              fontFamily: 'var(--font-sans)',
              fontWeight: active ? 700 : 400,
              cursor: 'pointer',
              transition: 'color 0.15s',
              padding: '6px 2px',
              position: 'relative',
            }}
            onMouseEnter={(e) => !active && (e.currentTarget.style.color = 'var(--text-muted)')}
            onMouseLeave={(e) => !active && (e.currentTarget.style.color = 'var(--text-dim)')}
          >
            {/* Active indicator */}
            {active && (
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 20,
                  height: 2,
                  background: 'linear-gradient(90deg, #00d4c8, #00d26a)',
                  borderRadius: '0 0 3px 3px',
                  boxShadow: '0 0 8px rgba(0,210,106,0.6)',
                }}
              />
            )}
            <Icon
              size={active ? 20 : 19}
              strokeWidth={active ? 2.2 : 1.7}
            />
            <span style={{ lineHeight: 1 }}>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
