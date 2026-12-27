import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Archive, Plus, RotateCcw, Trash2 } from 'lucide-react'

import { useHabits } from '../context/HabitContext'
import { Card, EmptyState, PageHeader, Badge, Modal } from '../components/UI'
import { calculateStreak } from '../hooks/useStreak'

export function Habits() {

  const { habits, updateHabit, deleteHabit } = useHabits()

  const [showArchived, setShowArchived] = useState(false)
  const [target, setTarget] = useState(null)

  // Show active or archived habits
  const visibleHabits = habits.filter(
    habit => Boolean(habit.archived) === showArchived
  )

  // Archive a habit
  function archiveHabit(id) {
    updateHabit(id, { archived: true })
  }

  // Restore an archived habit
  function restoreHabit(id) {
    updateHabit(id, { archived: false })
  }

  // Delete selected habit
  function removeHabit() {
    deleteHabit(target.id)
    setTarget(null)
  }

  return (
    <>

      <PageHeader
        eyebrow="YOUR ROUTINES"
        title="My Habits"
        description="Create routines that make your days meaningful."
        action={
          <Link className="primary-btn" to="/habits/new">
            <Plus size={17} /> Add habit
          </Link>
        }
      />

      {/* Active and Archived Tabs */}

      <div className="tabs">

        <button
          className={!showArchived ? 'selected' : ''}
          onClick={() => setShowArchived(false)}
        >
          Active habits
        </button>

        <button
          className={showArchived ? 'selected' : ''}
          onClick={() => setShowArchived(true)}
        >
          Archived
        </button>

      </div>

      {/* Habit List */}

      {visibleHabits.length > 0 ? (

        <div className="manage-list">

          {visibleHabits.map(habit => {

            const streak = calculateStreak(habit)

            return (

              <Card key={habit.id} className="manage-card">

                <div
                  className="manage-icon"
                  style={{ background: `${habit.color}20` }}
                >
                  {habit.icon}
                </div>

                <div className="manage-main">

                  <Link to={`/habits/${habit.id}`}>
                    <b>{habit.name}</b>
                  </Link>

                  <small>
                    {habit.frequency === 'daily'
                      ? 'Every day'
                      : `${habit.weekdays.length} days a week`
                    }

                    {' '}· Best streak {streak.best} days
                  </small>

                </div>

                <Badge>
                  {habit.archived ? 'Archived' : 'Active'}
                </Badge>

                <div className="manage-actions">

                  {habit.archived ? (

                    <button
                      className="icon-btn"
                      title="Restore"
                      onClick={() => restoreHabit(habit.id)}
                    >
                      <RotateCcw size={17} />
                    </button>

                  ) : (

                    <>
                      <Link
                        className="icon-btn"
                        title="Edit"
                        to={`/habits/${habit.id}/edit`}
                      >
                        ✎
                      </Link>

                      <button
                        className="icon-btn"
                        title="Archive"
                        onClick={() => archiveHabit(habit.id)}
                      >
                        <Archive size={17} />
                      </button>
                    </>

                  )}

                  <button
                    className="icon-btn danger"
                    title="Delete"
                    onClick={() => setTarget(habit)}
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </Card>

            )

          })}

        </div>

      ) : (

        <EmptyState
          icon={showArchived ? '📦' : '🌱'}
          title={showArchived ? 'Nothing archived' : 'No habits yet'}
          description={
            showArchived
              ? 'Archived habits will appear here.'
              : 'Start small. Add one habit you want to make part of your life.'
          }
          action={
            !showArchived && (
              <Link className="primary-btn" to="/habits/new">
                Add your first habit
              </Link>
            )
          }
        />

      )}

      {/* Delete Confirmation Modal */}

      {target && (

        <Modal
          title="Delete this habit?"
          onClose={() => setTarget(null)}
        >

          <p className="modal-text">
            "{target.name}" and its completion history
            will be permanently deleted.
          </p>

          <div className="modal-actions">

            <button
              className="secondary-btn"
              onClick={() => setTarget(null)}
            >
              Cancel
            </button>

            <button
              className="primary-btn danger-btn"
              onClick={removeHabit}
            >
              Delete habit
            </button>

          </div>

        </Modal>

      )}

    </>
  )
}