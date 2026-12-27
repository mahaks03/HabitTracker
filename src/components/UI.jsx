import { X } from 'lucide-react'

// Page heading
export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="page-header">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>

      {action}
    </div>
  )
}

// Reusable card
export function Card({ children, className = '' }) {
  return (
    <section className={`card ${className}`}>
      {children}
    </section>
  )
}

// Small label
export function Badge({ children, tone = 'neutral' }) {
  return (
    <span className={`badge ${tone}`}>
      {children}
    </span>
  )
}

// Message shown when there is no data
export function EmptyState({
  icon = '🌱',
  title,
  description,
  action
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}

// Shows a statistic
export function StatBox({ label, value, detail, icon }) {
  return (
    <div className="stat-box">
      <div className="stat-top">
        <span>{label}</span>
        <span>{icon}</span>
      </div>

      <strong>{value}</strong>

      {detail && <small>{detail}</small>}
    </div>
  )
}

// Popup modal
export function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal"
        onMouseDown={e => e.stopPropagation()}
      >
        <div className="modal-head">
          <h3>{title}</h3>

          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}

// Progress bar
export function ProgressBar({ value, color = '#8B7CF6' }) {
  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{
          width: `${value}%`,
          background: color
        }}
      />
    </div>
  )
}

// Reusable form field
export function FormField({ label, children, hint }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  )
}
