import { useEffect, useState } from 'react'

const STEPS = [
  'Sending to n8n webhook...',
  'Parsing resume content...',
  'Scoring with Groq AI...',
  'Ranking candidates...',
]

export default function LoadingState() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setStep(s => s < STEPS.length - 1 ? s + 1 : s), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="card loading-wrap">
      <div className="spinner" />
      <p style={{ fontWeight: 500 }}>Screening in progress…</p>
      <div className="loading-steps">
        {STEPS.map((s, i) => (
          <div key={i} style={{
            marginTop: 8,
            color: i < step ? 'var(--green)' : i === step ? 'var(--text)' : 'var(--hint)',
            fontWeight: i === step ? 500 : 400,
            transition: 'color 0.3s',
          }}>
            {i < step ? '✓ ' : i === step ? '→ ' : '  '}{s}
          </div>
        ))}
      </div>
    </div>
  )
}
