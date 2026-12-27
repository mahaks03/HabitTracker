import { useMemo, useState } from 'react'
import { useHabits } from '../context/HabitContext'
import { calculateStreak, completionRate } from '../hooks/useStreak'
import { addDays, dateKey, isScheduled } from '../data/date'
import {
  Card,
  EmptyState,
  PageHeader,
  ProgressBar,
  StatBox
} from '../components/UI'

export function Stats() {
  const { habits } = useHabits()
  const [range, setRange] = useState(7)

  // Get all active habits
  const activeHabits = habits.filter(habit => !habit.archived)

  // Calculate completion rate and streak
  const report = useMemo(() => {
    return activeHabits.map(habit => ({
      habit,
      rate: completionRate(habit, range),
      streak: calculateStreak(habit)
    }))
  }, [habits, range])

  // Calculate average completion percentage
  const total = report.length
    ? Math.round(
        report.reduce((sum, item) => sum + item.rate, 0) / report.length
      )
    : 0

  // Calculate total completed check-ins
  const completed = activeHabits.reduce((total, habit) => {
    const count = (habit.completions || []).filter(date => {
      const day = new Date(date + 'T12:00:00')
      const start = addDays(new Date(), -range + 1)
      const end = new Date()

      start.setHours(0, 0, 0, 0)
      end.setHours(23, 59, 59, 999)

      return day >= start && day <= end
    }).length

    return total + count
  }, 0)

  // Get last 7 days
  const days = Array.from(
    { length: 7 },
    (_, index) => addDays(new Date(), index - 6)
  )

  return (
    <>
      <PageHeader
        eyebrow="YOUR CONSISTENCY"
        title="Statistics"
        description="Progress isn't always loud. Here's the proof you're showing up."
      />

      {/* Statistics Overview */}
      <div className="stats-grid">
        <StatBox
          label="Average completion"
          value={`${total}%`}
          icon="◔"
        />

        <StatBox
          label="Total check-ins"
          value={completed}
          icon="✓"
        />

        <StatBox
          label="Active habits"
          value={activeHabits.length}
          icon="✦"
        />
      </div>

      {/* Habit Completion Report */}
      <Card>
        <div className="card-heading">
          <div>
            <h3>Habit completion</h3>
            <p>Completion rate across your routines</p>
          </div>

          <div className="range-switch">
            <button
              className={range === 7 ? 'selected' : ''}
              onClick={() => setRange(7)}
            >
              7 days
            </button>

            <button
              className={range === 30 ? 'selected' : ''}
              onClick={() => setRange(30)}
            >
              30 days
            </button>
          </div>
        </div>

        {report.length > 0 ? (
          <div className="rate-list">
            {report.map(({ habit, rate, streak }) => (
              <div className="rate-row" key={habit.id}>
                <div
                  className="rate-icon"
                  style={{ background: `${habit.color}20` }}
                >
                  {habit.icon}
                </div>

                <div className="rate-main">
                  <div className="rate-title">
                    <b>{habit.name}</b>
                    <span>{rate}%</span>
                  </div>

                  <ProgressBar
                    value={rate}
                    color={habit.color}
                  />

                  <small>
                    Current streak: {streak.current} days ·
                    Best: {streak.best} days
                  </small>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Your stats will grow here"
            description="Add a habit and complete it to see your progress."
          />
        )}
      </Card>

      {/* 7-Day History for Each Habit */}
      <Card>
        <h3 className="card-title">7-day habit history</h3>

        {activeHabits.length > 0 ? (
          <div className="rate-list">
            {activeHabits.map(habit => (
              <div className="rate-row" key={habit.id}>
                <div
                  className="rate-icon"
                  style={{ background: `${habit.color}20` }}
                >
                  {habit.icon}
                </div>

                <div className="rate-main">
                  <b>{habit.name}</b>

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
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No habits to show"
            description="Add a habit to see its 7-day history."
          />
        )}
      </Card>
    </>
  )
}