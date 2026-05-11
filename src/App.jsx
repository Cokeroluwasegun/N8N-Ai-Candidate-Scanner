import { useState } from 'react'
import InputForm from './components/InputForm.jsx'
import ResultsPanel from './components/ResultsPanel.jsx'
import LoadingState from './components/LoadingState.jsx'

export default function App() {
  const [stage, setStage] = useState('input')
  const [results, setResults] = useState([])
  const [error, setError] = useState('')

  const handleSubmit = async ({ jobDescription, resumes, webhookUrl }) => {
    setError('')
    setStage('loading')
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription, resumes }),
      })

      // Read the raw text first — never call .json() on an empty body
      const rawText = await res.text()

      // Help diagnose empty responses
      if (!rawText || rawText.trim() === '') {
        throw new Error(
          `n8n returned an empty response (status ${res.status}). ` +
          `Most likely cause: your workflow is not Active, or the "Respond to Webhook" node is missing. ` +
          `In n8n, check that the workflow toggle is ON and all nodes are connected.`
        )
      }

      // Try to parse JSON
      let data
      try {
        data = JSON.parse(rawText)
      } catch {
        throw new Error(
          `n8n returned non-JSON (status ${res.status}). ` +
          `Raw response: "${rawText.slice(0, 200)}". ` +
          `Check your "Respond to Webhook" node — the body expression may be wrong.`
        )
      }

      if (!res.ok) {
        throw new Error(`n8n error ${res.status}: ${data.message || rawText.slice(0, 200)}`)
      }

      if (!data.results || !Array.isArray(data.results)) {
        throw new Error(
          `n8n responded but "results" array is missing. ` +
          `Got: ${JSON.stringify(data).slice(0, 300)}. ` +
          `Check the "Parse AI Response" Code node in n8n — it may have thrown an error.`
        )
      }

      setResults(data.results)
      setStage('results')
    } catch (err) {
      setError(err.message || 'Something went wrong. Check your webhook URL and n8n workflow.')
      setStage('input')
    }
  }

  const handleReset = () => {
    setResults([])
    setStage('input')
    setError('')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>AI Candidate Screener</h1>
          <p>Powered by n8n + Groq — ranks and scores resumes against a job description</p>
        </div>
        <span className="header-badge">Free tier</span>
      </header>

      {stage === 'input' && <InputForm onSubmit={handleSubmit} error={error} />}
      {stage === 'loading' && <LoadingState />}
      {stage === 'results' && <ResultsPanel results={results} onReset={handleReset} />}
    </div>
  )
}
