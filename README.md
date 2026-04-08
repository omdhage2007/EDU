# EduLens v2 — AI-Powered Education Platform

## Setup & Deployment (Netlify)

### 1. Clone & Install
```bash
npm install
```

### 2. Firebase Setup
Copy `.env.example` to `.env` and fill in your Firebase config (already embedded in `firebase.ts`).

Set Firestore rules from `firestore.rules`. Enable Firebase Storage in your project.

### 3. Push to GitHub (first time)
1. Create an **empty** repository on [GitHub New](https://github.com/new) (no README).
2. In PowerShell from this folder:
   ```powershell
   .\scripts\push-to-github.ps1 -GitHubUser YOUR_GITHUB_USERNAME -RepoName edulens-v2
   ```
   Sign in when prompted (use a [Personal Access Token](https://github.com/settings/tokens) as the password if asked).

### 4. Deploy on Netlify
1. [Netlify](https://app.netlify.com) → **Add new site** → **Import from Git** → choose your GitHub repo.
2. Build settings are read from `netlify.toml` (`npm run build`, publish `dist`).
3. **Site settings → Environment variables** — add:

| Variable | Value |
|---|---|
| `GEMINI_API_KEY` | From [Google AI Studio](https://aistudio.google.com/apikey) (used at build time for client AI) |
| `ANTHROPIC_API_KEY` | Optional — from [Anthropic](https://console.anthropic.com) for Claude chat |

4. **Redeploy** after adding variables. Add your Netlify URL under Firebase **Authentication → Authorized domains**.

See `scripts/netlify-onepage.txt` for a short checklist.

### 5. First Run
1. Log in as teacher (`teacher@edulens.com` / `teach123`)
2. Click **"Seed Demo Data"** on the dashboard to populate 12 students + attendance + assignments
3. Student login: `student@edulens.com` / `student123`

## Architecture
- **Frontend**: React + Vite + Tailwind CSS + Firebase SDK
- **AI Proxy**: `netlify/functions/claude.js` — server-side proxy for Anthropic API (avoids CORS)
- **Database**: Firebase Firestore + Firebase Storage

## Bugs Fixed in This Version
- ✅ `require()` crash in AttendanceTab → replaced with static ESM import
- ✅ Firestore composite index crash in student attendance → client-side sort instead
- ✅ CORS crash on Anthropic API calls → Netlify serverless function proxy
- ✅ Student assignments not loading → fixed student Firestore ID lookup
- ✅ Missing `studentName` field in AttendanceRecord type
- ✅ File upload handlers used wrong event type (FormEvent vs click)
- ✅ Error handlers added to all Firebase snapshot listeners
