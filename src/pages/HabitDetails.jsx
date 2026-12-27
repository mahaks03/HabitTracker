import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Flame, Pencil } from 'lucide-react'
import { useHabits } from '../context/HabitContext'
import { calculateStreak } from '../hooks/useStreak'
import { addDays, dateKey, isScheduled } from '../data/date'
import { Card, PageHeader, StatBox } from '../components/UI'

export function HabitDetails() {
  const { id } = useParams()
  const { habits } = useHabits()

  const habit = habits.find(h => h.id === id)

  if (!habit) {
    return (
      <div className="empty-state">
        <h3>Habit not found</h3>
        <Link to="/habits">Back to habits</Link>
      </div>
    )
  }

  const streak = calculateStreak(habit)

  const days = Array.from(
    { length: 7 },
    (_, i) => addDays(new Date(), i - 6)
  )

  return (
    <>
      <Link to="/habits" className="back-link">
        <ArrowLeft size={16} />
        Back to My Habits
      </Link>

      <PageHeader
        eyebrow="HABIT OVERVIEW"
        title={`${habit.icon} ${habit.name}`}
        action={
          <Link className="secondary-btn" to={`/habits/${id}/edit`}>
            <Pencil size={15} />
            Edit habit
          </Link>
        }
      />

      <div className="stats-grid">
        <StatBox
          label="Current streak"
          value={`${streak.current} days`}
          icon={<Flame size={18} />}
        />

        <StatBox
          label="Best streak"
          value={`${streak.best} days`}
          icon="🏆"
        />

        <StatBox
          label="Total check-ins"
          value={(habit.completions || []).length}
          icon="✓"
        />
      </div>

      <Card>
        <h3 className="card-title">Last 7 days</h3>

        <div className="week-grid detail-week">
          {days.map(day => {
            const key = dateKey(day)
            const scheduled = isScheduled(habit, day)
            const done = (habit.completions || []).includes(key)

            return (
              <div className="week-day" key={key}>
                <small>
                  {day.toLocaleDateString(undefined, {
                    weekday: 'short'
                  })}
                </small>

                <span
                  className={`week-dot ${
                    !scheduled
                      ? 'unscheduled'
                      : done
                      ? 'completed'
                      : 'missed'
                  }`}
                >
                  {!scheduled ? '—' : done ? '✓' : '×'}
                </span>

                <small>{day.getDate()}</small>
              </div>
            )
          })}
        </div>
      </Card>
    </>
  )
}
