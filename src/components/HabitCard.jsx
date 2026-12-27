import { Check, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import { calculateStreak } from '../hooks/useStreak'

export function HabitCard({ habit, done, onToggle, compact = false }) {
  const streak = calculateStreak(habit)

  return (
    <article className={`habit-card ${done ? 'is-done' : ''}`}>

      <button
        className="habit-check"
        style={{ '--habit-color': habit.color }}
        onClick={onToggle}
        aria-label={done ? 'Mark incomplete' : 'Complete habit'}
      >
        {done && <Check size={19} />}
      </button>

      <div
        className="habit-emoji"
        style={{ background: `${habit.color}20` }}
      >
        {habit.icon}
      </div>

      <div className="habit-info">
        <Link to={`/habits/${habit.id}`} className="habit-name">
          {habit.name}
        </Link>

        <div className="habit-meta">
          <span>
            <Flame size={13} />
            {streak.current} day streak
          </span>

          {!compact && (
            <span>
              {habit.frequency === 'daily'
                ? 'Every day'
                : 'Custom schedule'}
            </span>
          )}
        </div>
      </div>

      {done && <span className="done-label">Done</span>}

    </article>
  )
}
