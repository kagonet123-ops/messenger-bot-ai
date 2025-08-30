# Deploy to Render (Blueprint or Dashboard)

## Option A: Blueprint (render.yaml)
1. Push this folder to GitHub.
2. In Render dashboard, **New +** → **Blueprint** → connect your repo.
3. Render will read `render.yaml` and create a **Web Service** named `messenger-bot-ai` on the Free plan.
4. In the service, open **Environment** and set the variables:
   - `PAGE_ACCESS_TOKEN`
   - `APP_SECRET`
   - `VERIFY_TOKEN` (must match what you will use in Meta Webhook)
   - `OPENAI_API_KEY` (optional)
   - `GRAPH_API_VERSION` = `v21.0`
5. Deploy. When it’s live, copy the **External URL** for your webhook.

## Option B: Manual (No render.yaml)
- **New +** → **Web Service** → **Build & Deploy from Git** → select repo.
- Build Command: `npm install`
- Start Command: `node server.js`
- Environment: Node
- Add the same environment variables.
