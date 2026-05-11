function scoreClass(s) {
  return s >= 75 ? 'score-high' : s >= 50 ? 'score-mid' : 'score-low'
}
function recClass(r) {
  const v = (r || '').toLowerCase()
  return v.includes('shortlist') ? 'rec-shortlist' : v.includes('consider') ? 'rec-consider' : 'rec-reject'
}
function barColor(s) {
  return s >= 75 ? 'var(--green)' : s >= 50 ? '#ef9f27' : 'var(--red)'
}

function CandidateCard({ c }) {
  return (
    <div className={`candidate-card${c.rank <= 3 ? ` rank-${c.rank}` : ''}`}>
      <div className="candidate-top">
        <div className="rank-badge">#{c.rank}</div>
        <span className="candidate-name">{c.name}</span>
        <span className={`score-pill ${scoreClass(c.score)}`}>{c.score}/100</span>
        <span className={`rec-badge ${recClass(c.recommendation)}`}>{c.recommendation}</span>
      </div>

      <div className="score-bar-wrap">
        <div className="score-bar-track">
          <div className="score-bar-fill" style={{ width: `${c.score}%`, background: barColor(c.score) }} />
        </div>
      </div>

      {c.verdict && <p className="verdict-text">"{c.verdict}"</p>}

      <div className="skills-grid">
        {c.strengths?.length > 0 && (
          <div className="skills-box strengths">
            <h4>Strengths</h4>
            <ul>{c.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        )}
        {c.gaps?.length > 0 && (
          <div className="skills-box gaps">
            <h4>Gaps</h4>
            <ul>{c.gaps.map((g, i) => <li key={i}>{g}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ResultsPanel({ results, onReset }) {
  const shortlisted = results.filter(r => (r.recommendation || '').toLowerCase().includes('shortlist')).length
  const topScore = Math.max(...results.map(r => r.score))
  const avgScore = Math.round(results.reduce((a, r) => a + r.score, 0) / results.length)

  const exportCSV = () => {
    const rows = [
      ['Rank', 'Name', 'Score', 'Recommendation', 'Verdict', 'Strengths', 'Gaps'],
      ...results.map(r => [
        r.rank, r.name, r.score, r.recommendation, r.verdict || '',
        (r.strengths || []).join('; '), (r.gaps || []).join('; '),
      ]),
    ]
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })),
      download: `screening-${new Date().toISOString().slice(0, 10)}.csv`,
    })
    a.click()
  }

  return (
    <div>
      <div className="stats-row">
        {[
          { label: 'Screened', value: results.length },
          { label: 'Shortlisted', value: shortlisted },
          { label: 'Top score', value: `${topScore}/100` },
          { label: 'Avg score', value: `${avgScore}/100` },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="results-header">
        <span className="results-title">Ranked candidates</span>
        <div className="results-actions">
          <button className="btn btn-ghost" onClick={exportCSV}>Export CSV</button>
          <button className="btn btn-ghost" onClick={onReset}>← New screening</button>
        </div>
      </div>

      {results.map(c => <CandidateCard key={c.rank} c={c} />)}

      <div className="reset-row">
        <button className="btn btn-ghost" onClick={onReset}>Screen another batch</button>
      </div>
    </div>
  )
}
