# AI Candidate Screener

React + n8n + Groq (all free)

---

## Run the frontend

```bash
npm install
npm run dev
```

Open http://localhost:5173

That's it. Uses Vite — no react-scripts needed.

---

## Set up n8n

### Option A — Run locally (fastest)
```bash
npx n8n
```
Open http://localhost:5678

### Option B — Free cloud
Sign up at n8n.io → start a free cloud trial

---

## Import the workflow

1. In n8n: **Workflows → Import from file → select n8n-workflow.json**
2. Open the **Call Groq API** node
3. Scroll to **Headers** — find the `Authorization` header
4. Replace `PASTE_YOUR_GROQ_KEY_HERE` with your key from **console.groq.com** (free, no card)
   — keep the word `Bearer` before it, e.g. `Bearer gsk_abc123...`
5. Save the node
6. **Activate** the workflow (toggle top-right)
7. Open the Webhook node → click **Production URL** tab → copy the URL
8. Paste it into the React app's webhook URL field

---

## Project files

```
screener/
├── index.html           ← Vite root HTML
├── vite.config.js       ← Vite config
├── package.json         ← npm run dev / build
├── n8n-workflow.json    ← import into n8n
└── src/
    ├── main.jsx         ← entry point
    ├── App.jsx          ← state + routing
    ├── index.css        ← all styles
    └── components/
        ├── InputForm.jsx    ← webhook URL + JD + resumes
        ├── LoadingState.jsx ← progress indicator
        └── ResultsPanel.jsx ← ranked cards + CSV export
```

## Deploy for a client

```bash
npm run build   # outputs dist/ folder
```

Upload `dist/` to Vercel or Netlify (both free).
Host n8n on Railway or Render (free tiers).
