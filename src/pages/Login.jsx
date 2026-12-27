import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Login() {

  const [name, setName] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Handle login form
  function submit(e) {

    e.preventDefault()

    if (name.trim()) {

      login(name)

      const previousPage = location.state?.from?.pathname || '/'

      navigate(previousPage, { replace: true })

    }
  }

  return (

    <div className="login-page">

      <div className="login-card">

        <div className="brand login-brand">
          ✦ habit<span>flow</span>
        </div>

        <div className="eyebrow">
          A FRESH START
        </div>

        <h1>
          Make room for<br />
          <em>better habits.</em>
        </h1>

        <p>
          Build consistency, one small win at a time.
        </p>

        <form onSubmit={submit}>

          <label className="form-field">

            <span>What should we call you?</span>

            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              maxLength={32}
            />

          </label>

          <button className="primary-btn full-btn" type="submit">

            Enter your space <span>→</span>

          </button>

        </form>

      </div>

    </div>

  )
}