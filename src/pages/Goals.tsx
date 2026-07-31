import React, { useState } from 'react'
import { useGoalStore } from '@/store/goalStore'
import { GoalCard } from '@/components/goals/GoalCard'
import { CreateGoalModal } from '@/modals/CreateGoalModal'
import { NeonButton } from '@/components/shared/NeonButton'
import { EmptyState } from '@/components/shared/GlowBackground'

export default function Goals() {
  const { goals, removeGoal, updateProgress } = useGoalStore()
  const [showCreate, setShowCreate] = useState(false)

  const active = goals.filter((g) => !g.completedAt)
  const completed = goals.filter((g) => g.completedAt)

  return (
    <div className="page-enter" style={{ padding: '24px var(--page-padding)', maxWidth: 'var(--page-max-width)', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Goals</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>Track your fitness goals</p>
        </div>
        <NeonButton variant="primary" onClick={() => setShowCreate(true)}>+ Create Goal</NeonButton>
      </div>

      {goals.length === 0 ? (
        <EmptyState
          icon="🎯"
          title="No goals yet"
          description="Set your first fitness goal to stay motivated and track your progress."
          action={<NeonButton variant="primary" onClick={() => setShowCreate(true)}>Create Your First Goal</NeonButton>}
        />
      ) : (
        <>
          {/* Active goals */}
          {active.length > 0 && (
            <>
              <h2 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
                Active ({active.length})
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 24 }}>
                {active.map((g) => (
                  <GoalCard
                    key={g.id}
                    goal={g}
                    onDelete={removeGoal}
                    onUpdateProgress={updateProgress}
                  />
                ))}
              </div>
            </>
          )}

          {/* Completed goals */}
          {completed.length > 0 && (
            <>
              <h2 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
                Completed ({completed.length})
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                {completed.map((g) => (
                  <GoalCard
                    key={g.id}
                    goal={g}
                    onDelete={removeGoal}
                    onUpdateProgress={updateProgress}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}

      <CreateGoalModal open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  )
}
