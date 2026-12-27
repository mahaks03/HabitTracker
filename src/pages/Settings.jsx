import { useState } from 'react'
import { Moon, Sun, Trash2 } from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import { useHabits } from '../context/HabitContext'
import { Card, PageHeader, Modal } from '../components/UI'

export function Settings() {

  const { user } = useAuth()
  const { habits } = useHabits()

  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === 'dark'
  )

  const [confirm, setConfirm] = useState(false)

  // Change application theme
  function changeTheme() {

    const newTheme = !dark

    setDark(newTheme)

    document.documentElement.dataset.theme = newTheme
      ? 'dark'
      : 'light'

    localStorage.setItem(
      'habitflow-theme',
      newTheme ? 'dark' : 'light'
    )
  }

  // Reset application data
  function resetApp() {

    localStorage.removeItem('habitflow-habits')
    localStorage.removeItem('habitflow-user')

    window.location.href = '/login'
  }

  return (
    <>

      <PageHeader
        eyebrow="MAKE IT YOURS"
        title="Settings"
        description="A few details to make HabitFlow feel like home."
      />

      <Card className="settings-card">

        {/* Appearance Settings */}

        <div className="settings-row">

          <div>
            <b>Appearance</b>
            <p>Choose a look that feels right.</p>
          </div>

          <button
            className="secondary-btn"
            onClick={changeTheme}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}

            {dark ? 'Light mode' : 'Dark mode'}
          </button>

        </div>

        {/* User Profile */}

        <div className="settings-row">

          <div>
            <b>Your profile</b>
            <p>Signed in as {user?.name}</p>
          </div>

          <span className="settings-value">
            {user?.name}
          </span>

        </div>

        {/* Application Data */}

        <div className="settings-row">

          <div>
            <b>Your data</b>
            <p>
              {habits.length} habits saved on this device.
              Data persists in your browser.
            </p>
          </div>

          <button
            className="secondary-btn danger"
            onClick={() => setConfirm(true)}
          >
            <Trash2 size={16} />
            Reset app
          </button>

        </div>

      </Card>

      {/* Reset Confirmation Modal */}

      {confirm && (

        <Modal
          title="Reset HabitFlow?"
          onClose={() => setConfirm(false)}
        >

          <p className="modal-text">
            This permanently removes your habits and local
            profile from this browser.
          </p>

          <div className="modal-actions">

            <button
              className="secondary-btn"
              onClick={() => setConfirm(false)}
            >
              Cancel
            </button>

            <button
              className="primary-btn danger-btn"
              onClick={resetApp}
            >
              Reset everything
            </button>

          </div>

        </Modal>

      )}

    </>
  )
}