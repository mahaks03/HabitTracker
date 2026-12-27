import { useEffect, useState } from 'react'
import { Sparkles, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useHabits } from '../context/HabitContext'
import { dateKey, isScheduled } from '../data/date'
import { HabitCard } from '../components/HabitCard'
import { Card, EmptyState, PageHeader } from '../components/UI'

export function Today() {

  const { habits, toggleHabit } = useHabits()

  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const today = dateKey()

  const activeHabits = habits.filter(
    habit => !habit.archived && isScheduled(habit, new Date())
  )

  const completedHabits = activeHabits.filter(
    habit => (habit.completions || []).includes(today)
  )

  const totalHabits = activeHabits.length
  const completedCount = completedHabits.length

  const progress = totalHabits
    ? Math.round((completedCount / totalHabits) * 100)
    : 0

  // Fetch daily motivational quote
  useEffect(() => {

    let isMounted = true

    async function getQuote() {
      try {
        const response = await fetch('https://dummyjson.com/quotes/random')

        if (!response.ok) {
          throw new Error('Unable to fetch quote')
        }

        const data = await response.json()

        if (isMounted) {
          setQuote(data)
          setError(false)
        }

      } catch (err) {
        if (isMounted) {
          setError(true)
        }

      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    getQuote()

    return () => {
      isMounted = false
    }

  }, [])

  const allDone = totalHabits > 0 && completedCount === totalHabits

  return (
    <>
      <PageHeader
        eyebrow="YOUR DAILY CHECK-IN"
        title="Today"
        description="Show up for yourself. Every checkmark counts."
      />

      {/* Daily Quote */}

      <Card className="quote-card">

        <div className="quote-icon">
          <Sparkles size={18} />
        </div>

        <div className="quote-copy">

          {loading ? (
            <div className="skeleton quote-skeleton"></div>
          ) : error ? (
            <>
              <b>
                "Great things are done by a series of small things brought together."
              </b>
              <small>— Vincent van Gogh</small>
            </>
          ) : (
            <>
              <b>"{quote.quote}"</b>
              <small>— {quote.author}</small>
            </>
          )}

        </div>

        <span className="quote-tag">DAILY THOUGHT</span>

      </Card>

      {/* Daily Progress */}

      <div className="today-overview">

        <div>
          <div className="eyebrow">DAILY PROGRESS</div>

          <h2>
            {completedCount} <span>/ {totalHabits}</span>
          </h2>

          <p>habits completed</p>
        </div>

        <div
          className="progress-ring"
          style={{ '--progress': `${progress * 3.6}deg` }}
        >
          <div>
            <strong>{progress}%</strong>
            <small>complete</small>
          </div>
        </div>

      </div>

      {/* Celebration Message */}

      {allDone && (
        <div className="celebration">

          <div className="celebration-icon">
            <Trophy size={23} />
          </div>

          <div>
            <b>You showed up for yourself!</b>
            <p>
              All habits completed. Come back tomorrow and keep the momentum.
            </p>
          </div>

          <span>🎉</span>

        </div>
      )}

      {/* Habit List */}

      <div className="section-heading">

        <div>
          <h2>Your habits</h2>

          <p>
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        <span className="muted-count">
          {completedCount} OF {totalHabits} DONE
        </span>

      </div>

      {activeHabits.length > 0 ? (

        <div className="habit-list">

          {activeHabits.map(habit => (

            <HabitCard
              key={habit.id}
              habit={habit}
              done={(habit.completions || []).includes(today)}
              onToggle={() => toggleHabit(habit.id, today)}
            />

          ))}

        </div>

      ) : (

        <EmptyState
          title="Your day is wide open"
          description="Add your first habit and start building a better routine."
          action={
            <Link className="primary-btn" to="/habits/new">
              Create a habit
            </Link>
          }
        />

      )}

    </>
  )
}