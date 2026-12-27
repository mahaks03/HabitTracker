import { addDays, dateKey, isScheduled } from '../data/date'

// Unscheduled days do not break a streak.
export function calculateStreak(habit, today = new Date()) {
  const completed = new Set(habit.completions || [])
  const todayKey = dateKey(today)

  let cursor = new Date(today)
  cursor.setHours(0, 0, 0, 0)

  // If today is not completed, start checking from yesterday.
  if (isScheduled(habit, cursor) && !completed.has(todayKey)) {
    cursor = addDays(cursor, -1)
  }

  let current = 0

  for (let i = 0; i < 4000; i++) {
    const key = dateKey(cursor)

    if (isScheduled(habit, cursor)) {
      if (!completed.has(key)) {
        break
      }

      current++
    }

    cursor = addDays(cursor, -1)
  }

  let best = 0
  let run = 0

  const dates = [...completed].sort()

  if (dates.length > 0) {
    const start = new Date(dates[0] + 'T12:00:00')
    const end = new Date(dates[dates.length - 1] + 'T12:00:00')

    for (let day = new Date(start); day <= end; day = addDays(day, 1)) {
      if (!isScheduled(habit, day)) {
        continue
      }

      if (completed.has(dateKey(day))) {
        run++
        best = Math.max(best, run)
      } else {
        run = 0
      }
    }
  }

  return { current, best }
}

// Calculates completion percentage for the selected days.
export function completionRate(habit, days) {
  const today = new Date()
  const completed = new Set(habit.completions || [])

  let scheduled = 0
  let done = 0

  for (let i = days - 1; i >= 0; i--) {
    const day = addDays(today, -i)

    if (isScheduled(habit, day)) {
      scheduled++

      if (completed.has(dateKey(day))) {
        done++
      }
    }
  }

  if (scheduled === 0) {
    return 0
  }

  return Math.round((done / scheduled) * 100)
}
