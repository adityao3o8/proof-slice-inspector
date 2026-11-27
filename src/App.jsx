import { useState } from 'react'
import {
  AlertTriangle,
  Wrench,
  FlaskConical,
  Eye,
  Scale,
  ShieldAlert,
  Search,
} from 'lucide-react'
import { controls } from './data/controls'
import './App.css'

const cardMeta = [
  { key: 'risk', title: 'Risk', icon: AlertTriangle, reviewerFocus: false },
  {
    key: 'whatYouBuild',
    title: 'What You Build',
    icon: Wrench,
    reviewerFocus: false,
  },
  {
    key: 'runnableEvidence',
    title: 'Runnable Evidence',
    icon: FlaskConical,
    reviewerFocus: true,
  },
  {
    key: 'observability',
    title: 'Observability',
    icon: Eye,
    reviewerFocus: true,
  },
  { key: 'tradeOff', title: 'Trade-off', icon: Scale, reviewerFocus: false },
  {
    key: 'remainingRisk',
    title: 'Remaining Risk',
    icon: ShieldAlert,
    reviewerFocus: false,
  },
]

function App() {
  const [selectedId, setSelectedId] = useState(controls[0].id)
  const [reviewerLens, setReviewerLens] = useState(false)

  const selected = controls.find((c) => c.id === selectedId) ?? controls[0]

  return (
    <div className="app">
      <header className="header">
        <h1>Proof Slice Inspector</h1>
        <p>
          Explore how a production-hardening control addresses a specific risk
          and what evidence makes its implementation reviewable.
        </p>
      </header>

      <section className="controls" aria-label="Control selection">
        {controls.map((control) => (
          <button
            key={control.id}
            type="button"
            className={`control-btn${selectedId === control.id ? ' active' : ''}`}
            onClick={() => setSelectedId(control.id)}
            aria-pressed={selectedId === control.id}
          >
            {control.name}
          </button>
        ))}
      </section>

      <div className="lens-row">
        <label className="lens-toggle">
          <input
            type="checkbox"
            checked={reviewerLens}
            onChange={(e) => setReviewerLens(e.target.checked)}
          />
          <span className="lens-switch" aria-hidden="true" />
          <Search size={14} strokeWidth={2} aria-hidden="true" />
          <span>Reviewer Lens</span>
        </label>
      </div>

      <section
        className="cards"
        aria-label={`${selected.name} proof slice details`}
      >
        {cardMeta.map(({ key, title, icon: Icon, reviewerFocus }) => {
          const highlighted = reviewerLens && reviewerFocus
          return (
            <article
              key={key}
              className={`card${highlighted ? ' card-reviewer' : ''}`}
            >
              <h2>
                <Icon size={14} strokeWidth={2} aria-hidden="true" />
                {title}
              </h2>
              <p>{selected[key]}</p>
            </article>
          )
        })}
      </section>

      {reviewerLens && (
        <p className="reviewer-note" role="status">
          A reviewer needs reproducible evidence of the control&apos;s behaviour
          and signals that help identify when it activates.
        </p>
      )}

      <section className="reflection" aria-label="Student reflection">
        <h2>Student Reflection</h2>
        <p>
          Which control addresses the most important risk in your own
          application, and what evidence would you provide to a reviewer?
        </p>
      </section>
    </div>
  )
}

export default App
