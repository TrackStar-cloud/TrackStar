import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckSquare, Dumbbell, Utensils, Target, Flame, CalendarDays, TrendingUp } from 'lucide-react'
import { useHabitStore }   from '@/store/habitStore'
import { useCalorieStore } from '@/store/calorieStore'
import { useGoalStore }    from '@/store/goalStore'
import { useWorkoutStore } from '@/store/workoutStore'
import { useUIStore }      from '@/store/uiStore'
import { RANKS }           from '@/data/mockData'
import { StatsCard, ProgressCard, WeeklySummary, ActivityChart } from '@/components/dashboard/StatsCard'

function getTodayKey() { return new Date().toISOString().slice(0, 10) }

function getGreeting(name: string) {
  const h = new Date().getHours()
  const word = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  return name ? `${word}, ${name}` : word
}

function getRank(xp: number) {
  let rank = RANKS[0]
  for (const r of RANKS) { if (xp >= r.minXP) rank = r }
  return rank
}

const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Dashboard() {
  const navigate = useNavigate()
  const habits                                      = useHabitStore((s) => s.habits)
  const { getDayTotals, getWeekCalories, calorieGoal } = useCalorieStore()
  const goals                                       = useGoalStore((s) => s.goals)
  const sessions                                    = useWorkoutStore((s) => s.sessions)
  const profile                                     = useUIStore((s) => s.profile)

  const today      = getTodayKey()
  const todayDate  = new Date()
  const dayOfWeek  = todayDate.getDay()
  const monday     = new Date(todayDate)
  monday.setDate(todayDate.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1))

  const weekKeys = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday); d.setDate(monday.getDate() + i)
    return d.toISOString().slice(0, 10)
  })

  const todayDone  = habits.filter((h) => h.completions[today]).length
  const habitRate  = habits.length > 0 ? todayDone / habits.length : 0
  const todayTotals = getDayTotals(today)
  const weekCals   = getWeekCalories(weekKeys[0])
  const avgCals    = Math.round(weekCals.reduce((a, b) => a + b, 0) / 7)

  const weekSessions = sessions.filter((s) => weekKeys.includes(s.dayKey))
  const weekDone     = weekSessions.filter((s) => s.completed).length
  const weekTotal    = weekSessions.length

  const totalXP = 0
  const rank    = getRank(totalXP)

  const weekChartData = WEEK_LABELS.map((label, i) => ({
    label, value: weekCals[i] ?? 0,
    isToday: i === (dayOfWeek === 0 ? 6 : dayOfWeek - 1),
  }))

  const navCards = [
    { label: 'Habits',   Icon: CheckSquare, path: '/habits',   color: 'var(--accent-green)',  stat: `${Math.round(habitRate * 100)}%`,       sub: habits.length === 0 ? 'No habits yet' : `${todayDone} of ${habits.length} done today` },
    { label: 'Workout',  Icon: Dumbbell,    path: '/workouts', color: 'var(--accent-blue)',   stat: `${weekDone}/${weekTotal || 4}`,           sub: `sessions this week` },
    { label: 'Calories', Icon: Utensils,    path: '/calories', color: 'var(--accent-yellow)', stat: todayTotals.calories === 0 ? '—' : `${todayTotals.calories}`, sub: todayTotals.calories === 0 ? 'Nothing logged today' : `of ${calorieGoal} kcal goal` },
    { label: 'Goals',    Icon: Target,      path: '/goals',    color: 'var(--accent-purple)', stat: `${goals.length}`,                          sub: goals.length === 0 ? 'Set your first goal' : `active goal${goals.length !== 1 ? 's' : ''}` },
  ]

  return (
    <div className="page-enter" style={{ padding: '24px var(--page-padding) 32px', maxWidth: 'var(--page-max-width)', margin: '0 auto' }}>

      {/* Hero */}
      <div style={{ marginBottom: 24, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 4 }}>
            {getGreeting(profile.name)}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            {todayDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div
          onClick={() => navigate('/leaderboard')}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 14px', background: `${rank.color}15`, border: `1px solid ${rank.color}35`, borderRadius: 'var(--radius-full)', cursor: 'pointer', transition: 'all 0.15s' }}
          onMouseEnter={(e) => (e.currentTarget.style.background = `${rank.color}25`)}
          onMouseLeave={(e) => (e.currentTarget.style.background = `${rank.color}15`)}
        >
          <span style={{ fontSize: 16 }}>{rank.emoji}</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: rank.color }}>{rank.name}</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{totalXP} XP</span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
        <ProgressCard label="Habits Today" progress={habitRate} detail={habits.length === 0 ? 'Add your first habit' : `${todayDone} / ${habits.length} done`} color="var(--accent-green)" />
        <StatsCard label="Calories Today" value={todayTotals.calories === 0 ? '—' : todayTotals.calories} sub={todayTotals.calories > 0 ? `/ ${calorieGoal}` : undefined} color="var(--accent-yellow)" onClick={() => navigate('/calories')} />
        <StatsCard label="Workouts" value={`${weekDone}/${weekTotal || 4}`} sub="this week" color="var(--accent-blue)" onClick={() => navigate('/workouts')} />
      </div>

      {/* Bottom grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 310px', gap: 16, alignItems: 'start' }}>
        <div>
          {/* Nav section label */}
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 10 }}>
            Navigate
          </div>

          {/* Nav cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 16 }}>
            {navCards.map(({ label, Icon, path, color, stat, sub }) => (
              <div
                key={path}
                onClick={() => navigate(path)}
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px', cursor: 'pointer', transition: 'all 0.18s', position: 'relative', overflow: 'hidden' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = color; e.currentTarget.style.background = 'var(--bg-card-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 6px 20px ${color}18` }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: color, opacity: 0.7 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={17} color={color} strokeWidth={1.8} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 19, fontWeight: 700, color }}>{stat}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>
                <div style={{ fontSize: 11, color, marginTop: 8, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                  Open <TrendingUp size={11} />
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Flame size={15} color="var(--accent-yellow)" />
              <span style={{ fontSize: 13, fontWeight: 700 }}>Weekly Calories</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto' }}>avg {avgCals} kcal</span>
            </div>
            <ActivityChart data={weekChartData} color="var(--accent-yellow)" height={90} unit=" kcal" />
          </div>
        </div>

        {/* Right col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <WeeklySummary habitsRate={habitRate} workoutsDone={weekDone} workoutsTotal={weekTotal || 4} avgCalories={avgCals} calorieGoal={calorieGoal} />

          {goals.length > 0 ? (
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, flex: 1 }}>
                  <Target size={14} color="var(--accent-purple)" />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>Active Goals</span>
                </div>
                <button onClick={() => navigate('/goals')} style={{ background: 'none', border: 'none', color: 'var(--accent-green)', fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 700 }}>
                  View all
                </button>
              </div>
              {goals.slice(0, 3).map((g) => {
                const pct = g.target > 0 ? Math.min(1, g.current / g.target) : 0
                return (
                  <div key={g.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12, fontWeight: 500 }}>{g.title}</span>
                      <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: g.color, fontWeight: 700 }}>{Math.round(pct * 100)}%</span>
                    </div>
                    <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 3 }}>
                      <div style={{ height: '100%', width: `${pct * 100}%`, background: g.color, borderRadius: 3, transition: 'width 0.6s', boxShadow: `0 0 6px ${g.color}80` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div onClick={() => navigate('/goals')} style={{ background: 'var(--bg-card)', border: '1px dashed var(--border-muted)', borderRadius: 'var(--radius-lg)', padding: '20px 16px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.15s' }} onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-purple)')} onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-muted)')}>
              <Target size={24} color="var(--accent-purple)" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>No goals yet</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Set your first goal</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
