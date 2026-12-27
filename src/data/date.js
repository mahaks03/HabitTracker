export const dateKey = (date = new Date()) => {
  const d = new Date(date)

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Converts a date string into a Date object.
export const fromKey = (key) => {
  const [year, month, day] = key.split('-').map(Number)

  return new Date(year, month - 1, day)
}

// Adds or subtracts days from a date.
export const addDays = (date, amount) => {
  const d = new Date(date)
  d.setDate(d.getDate() + amount)

  return d
}

// Checks whether a habit is scheduled on a particular day.
export const isScheduled = (habit, date) => {
  if (habit.frequency === 'daily') {
    return true
  }

  const day = fromKey(dateKey(date)).getDay()

  return (habit.weekdays || []).includes(day)
}

// Returns the last given number of days.
export const lastDays = (count, end = new Date()) => {
  return Array.from(
    { length: count },
    (_, i) => addDays(end, i - count + 1)
  )
}

// Formats a date for display.
export const prettyDate = (date) => {
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}