import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { useHabits } from '../context/HabitContext'
import { FormField, PageHeader } from '../components/UI'

// Available weekdays
const days = [
  ['Sun', 0],
  ['Mon', 1],
  ['Tue', 2],
  ['Wed', 3],
  ['Thu', 4],
  ['Fri', 5],
  ['Sat', 6]
]

// Available colors
const colors = [
  '#8B7CF6',
  '#F59E0B',
  '#38BDF8',
  '#F472B6',
  '#34D399',
  '#FB7185',
  '#A3A3A3'
]

// Available icons
const icons = [
  '📚', '💧', '🏃', '🧘', '✍️', '🎯',
  '🥗', '💤', '🎨', '💻', '🌱', '🧠'
]

export function HabitForm() {

  const { id } = useParams()
  const navigate = useNavigate()

  const { habits, addHabit, updateHabit } = useHabits()

  const editing = Boolean(id)

  const existingHabit = habits.find(
    habit => habit.id === id
  )

  const [form, setForm] = useState({
    name: '',
    icon: '📚',
    color: colors[0],
    frequency: 'daily',
    weekdays: [1, 2, 3, 4, 5, 6, 0]
  })

  // Load existing habit when editing
  useEffect(() => {

    if (existingHabit) {

      setForm({
        name: existingHabit.name,
        icon: existingHabit.icon,
        color: existingHabit.color,
        frequency: existingHabit.frequency,
        weekdays: existingHabit.weekdays || []
      })

    }

  }, [id, existingHabit])

  // Update form values
  function handleChange(e) {

    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value
    })

  }

  // Select or remove a weekday
  function handleWeekday(day) {

    const selectedDays = form.weekdays.includes(day)
      ? form.weekdays.filter(item => item !== day)
      : [...form.weekdays, day]

    setForm({
      ...form,
      weekdays: selectedDays
    })

  }

  // Save habit
  function submit(e) {

    e.preventDefault()

    if (!form.name.trim()) {
      return
    }

    if (form.frequency === 'specific' && !form.weekdays.length) {
      return
    }

    const habitData = {
      ...form,
      name: form.name.trim()
    }

    if (editing) {
      updateHabit(id, habitData)
    } else {
      addHabit(habitData)
    }

    navigate('/habits')

  }

  // Show message if habit does not exist
  if (editing && !existingHabit) {

    return (
      <div className="empty-state">
        <h3>Habit not found</h3>
        <Link to="/habits">Back to habits</Link>
      </div>
    )

  }

  return (
    <>

      <Link to="/habits" className="back-link">
        <ArrowLeft size={16} />
        Back to My Habits
      </Link>

      <PageHeader
        eyebrow={editing ? 'REFINE YOUR ROUTINE' : 'CREATE A ROUTINE'}
        title={editing ? 'Edit habit' : 'Add a habit'}
        description="Make it clear, achievable, and easy to repeat."
      />

      <form className="habit-form card" onSubmit={submit}>

        {/* Habit Name */}

        <FormField label="Habit name">

          <input
            autoFocus
            name="name"
            maxLength={60}
            placeholder="e.g. Read 10 pages"
            value={form.name}
            onChange={handleChange}
            required
          />

        </FormField>

        {/* Select Icon */}

        <FormField label="Choose an icon">

          <div className="icon-picker">

            {icons.map(icon => (

              <button
                type="button"
                key={icon}
                className={form.icon === icon ? 'chosen' : ''}
                onClick={() => setForm({ ...form, icon })}
              >
                {icon}
              </button>

            ))}

          </div>

        </FormField>

        {/* Select Color */}

        <FormField label="Choose a color">

          <div className="color-picker">

            {colors.map(color => (

              <button
                type="button"
                key={color}
                aria-label={color}
                className={form.color === color ? 'chosen' : ''}
                style={{ background: color }}
                onClick={() => setForm({ ...form, color })}
              />

            ))}

          </div>

        </FormField>

        {/* Select Frequency */}

        <FormField label="Frequency">

          <div className="frequency-options">

            <button
              type="button"
              className={form.frequency === 'daily' ? 'chosen' : ''}
              onClick={() => setForm({ ...form, frequency: 'daily' })}
            >
              Every day
            </button>

            <button
              type="button"
              className={form.frequency === 'specific' ? 'chosen' : ''}
              onClick={() => setForm({ ...form, frequency: 'specific' })}
            >
              Specific weekdays
            </button>

          </div>

        </FormField>

        {/* Select Weekdays */}

        {form.frequency === 'specific' && (

          <FormField
            label="Repeat on"
            hint="Choose at least one day."
          >

            <div className="weekday-picker">

              {days.map(([label, value]) => (

                <button
                  type="button"
                  key={value}
                  className={
                    form.weekdays.includes(value) ? 'chosen' : ''
                  }
                  onClick={() => handleWeekday(value)}
                >
                  {label}
                </button>

              ))}

            </div>

          </FormField>

        )}

        {/* Form Buttons */}

        <div className="form-actions">

          <Link className="secondary-btn" to="/habits">
            Cancel
          </Link>

          <button
            className="primary-btn"
            type="submit"
            disabled={
              !form.name.trim() ||
              (form.frequency === 'specific' && !form.weekdays.length)
            }
          >

            {editing ? 'Save changes' : 'Create habit'}
            <span>→</span>

          </button>

        </div>

      </form>

    </>
  )
}