import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { dateKey } from '../data/date'

const HabitContext = createContext(null)

// Default habits for new users
const starter = [
  {
    id: 'read',
    name: 'Read 10 pages',
    icon: '📚',
    color: '#8B7CF6',
    frequency: 'daily',
    weekdays: [],
    completions: [],
    archived: false
  },
  {
    id: 'move',
    name: 'Move your body',
    icon: '🏃',
    color: '#F59E0B',
    frequency: 'daily',
    weekdays: [],
    completions: [],
    archived: false
  },
  {
    id: 'water',
    name: 'Drink 8 glasses of water',
    icon: '💧',
    color: '#38BDF8',
    frequency: 'specific',
    weekdays: [1, 2, 3, 4, 5, 6, 0],
    completions: [],
    archived: false
  }
]

export function HabitProvider({ children }) {
  const [habits, setHabits] = useLocalStorage('habitflow-habits', starter)

  // Add a new habit
  const addHabit = (data) => {
    setHabits(oldHabits => [
      ...oldHabits,
      {
        ...data,
        id: crypto.randomUUID(),
        completions: [],
        archived: false
      }
    ])
  }

  // Update an existing habit
  const updateHabit = (id, data) => {
    setHabits(oldHabits =>
      oldHabits.map(habit =>
        habit.id === id ? { ...habit, ...data } : habit
      )
    )
  }

  // Delete a habit
  const deleteHabit = (id) => {
    setHabits(oldHabits =>
      oldHabits.filter(habit => habit.id !== id)
    )
  }

  // Mark a habit as completed or undo completion
  const toggleHabit = (id, date = dateKey()) => {
    setHabits(oldHabits =>
      oldHabits.map(habit => {
        if (habit.id !== id) {
          return habit
        }

        const completions = habit.completions || []

        if (completions.includes(date)) {
          return {
            ...habit,
            completions: completions.filter(day => day !== date)
          }
        }

        return {
          ...habit,
          completions: [...completions, date]
        }
      })
    )
  }

  const value = {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabit
  }

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  )
}

export const useHabits = () => useContext(HabitContext)
