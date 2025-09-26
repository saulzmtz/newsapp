# News App (React + Node.js)

A simple full-stack news application:
- Backend: Node.js + Express proxy to NewsAPI
- Frontend: React (CRA) + Material UI

## Features
- Top headlines by country and category
- Responsive card UI with images and meta info
- Server-side API key usage (kept private in `.env`)

## Project Structure
```
news-app/
  client/            # React app (runs on http://localhost:3000)
  server/            # Express API (runs on http://localhost:5000)
  .gitignore
  README.md
```

## Getting Started

1. Backend
```
cd server
cp .env.example .env  # or set NEWS_API_KEY manually
npm install
npm start
```

2. Frontend
```
cd client
npm install
npm start
```

Open http://localhost:3000

## Environment Variables (server/.env)
```
PORT=5000
NEWS_API_KEY=your_newsapi_key
```

## API Endpoint
```
GET /api/news?country=us&category=general
```

## Deployment and Security Notes
- Do NOT commit `server/.env`. The root `.gitignore` excludes it.
- The client calls the server only; NewsAPI key is not exposed to the browser.

## GitHub Setup
You can push this project to GitHub in two ways:

### Option A: Using GitHub CLI (recommended)
1. Install GitHub CLI: https://cli.github.com/
2. From `news-app/` root:
```
# remove nested git from CRA (if present)
rm -rf client/.git

# initialize and push
git init -b main
git add .
git commit -m "feat: initial commit for react+node news app"
gh repo create <your-username>/news-app --public --source=. --remote=origin --push
```

### Option B: Manual remote
1. Create an empty repo on GitHub named `news-app` (no README, no .gitignore).
2. From `news-app/` root:
```
rm -rf client/.git
git init -b main
git add .
git commit -m "feat: initial commit for react+node news app"
git remote add origin https://github.com/<your-username>/news-app.git
git push -u origin main
```
