import { useState } from 'react'

export default function InputForm({ onSubmit, error }) {
  const [webhookUrl, setWebhookUrl] = useState('')
  const [jd, setJd] = useState('')
  const [resumes, setResumes] = useState(['', ''])

  const updateResume = (i, val) => {
    const updated = [...resumes]
    updated[i] = val
    setResumes(updated)
  }

  const addResume = () => setResumes([...resumes, ''])
  const removeResume = (i) => resumes.length > 1 && setResumes(resumes.filter((_, idx) => idx !== i))

  const filledResumes = resumes.filter(r => r.trim())
  const canSubmit = jd.trim() && filledResumes.length > 0 && webhookUrl.trim().startsWith('http')

  const handleSubmit = () => onSubmit({ jobDescription: jd, resumes: filledResumes, webhookUrl })

  return (
    <div className="two-col">
      <div>
        <div className="card" style={{ marginBottom: 16 }}>
          <h2>n8n Webhook URL</h2>
          <div className="config-row">
            <label>Your webhook URL</label>
            <input
              type="url"
              value={webhookUrl}
              onChange={e => setWebhookUrl(e.target.value)}
              placeholder="https://your-n8n.com/webhook/screen-candidates"
            />
            <p className="config-hint">
              Copy this from the Webhook node in your n8n workflow (Production URL tab).
            </p>
          </div>
        </div>

        <div className="card">
          <h2>Job Description</h2>
          {error && <div className="error-banner">⚠ {error}</div>}
          <label>Paste the full JD</label>
          <textarea
            rows={15}
            value={jd}
            onChange={e => setJd(e.target.value)}
            placeholder="We are looking for a Senior Frontend Developer with 4+ years React experience, TypeScript, REST APIs..."
          />
        </div>
      </div>

      <div className="card">
        <h2>Resumes ({resumes.length})</h2>
        <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>
          Paste each resume as plain text — up to 10.
        </p>

        {resumes.map((r, i) => (
          <div key={i} className="resume-slot">
            <div className="resume-slot-header">
              <span className="resume-slot-label">Resume {i + 1}</span>
              {resumes.length > 1 && (
                <button className="btn btn-danger" onClick={() => removeResume(i)}>Remove</button>
              )}
            </div>
            <textarea
              rows={6}
              value={r}
              onChange={e => updateResume(i, e.target.value)}
              placeholder={`Name: Jane Doe\n5 years React, TypeScript, led team of 4...\nB.Sc Computer Science`}
            />
          </div>
        ))}

        {resumes.length < 10 && (
          <button className="btn btn-ghost" style={{ marginBottom: 8 }} onClick={addResume}>
            + Add resume
          </button>
        )}

        <button className="btn btn-primary" onClick={handleSubmit} disabled={!canSubmit}>
          {canSubmit
            ? `Screen ${filledResumes.length} Candidate${filledResumes.length !== 1 ? 's' : ''} →`
            : 'Fill in URL, JD and at least one resume'}
        </button>
      </div>
    </div>
  )
}
