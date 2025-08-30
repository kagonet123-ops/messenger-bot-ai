# Deploy to Railway (Quick Start)

## Option A: Using Dashboard (No CLI)
1. Create an account at Railway and click **New Project** → **Deploy from GitHub** (or **Start Empty Project** then **Add Service** → **Repository**).
2. Push this folder to your GitHub as a repository (e.g., `messenger-bot-ai`), then select it in Railway.
3. In **Variables**, add:
   - `PAGE_ACCESS_TOKEN`
   - `APP_SECRET`
   - `VERIFY_TOKEN` (e.g., `set-a-strong-verify-token`)
   - (optional) `OPENAI_API_KEY`
   - `GRAPH_API_VERSION` = `v21.0`
4. Railway auto-detects Node.js. Build & deploy will start automatically.
5. After deploy finishes, open the service **Public URL** (should return JSON OK).

## Option B: Using CLI
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```
Then set variables:
```bash
railway variables set PAGE_ACCESS_TOKEN=... APP_SECRET=... VERIFY_TOKEN=... GRAPH_API_VERSION=v21.0
# Optional:
railway variables set OPENAI_API_KEY=sk-...
```
