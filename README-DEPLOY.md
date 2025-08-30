# Messenger Bot AI — Hosting Pack (Render & Railway)

## 1) Prepare repository
- Put these files on GitHub (recommended), or upload ZIP to the platform.

## 2) Environment variables
Create `.env` locally (or set in your platform UI):
```
PAGE_ACCESS_TOKEN=YOUR_PAGE_ACCESS_TOKEN
APP_SECRET=YOUR_APP_SECRET
VERIFY_TOKEN=set-a-strong-verify-token
OPENAI_API_KEY=sk-...    # optional
GRAPH_API_VERSION=v21.0
PORT=3000
```

## 3) Local test
```bash
npm install
npm start
# or: docker build -t messenger-bot-ai . && docker run -p 3000:3000 --env-file .env messenger-bot-ai
```

## 4) Deploy
- **Render**: see `RENDER.md` (+ `render.yaml`)
- **Railway**: see `RAILWAY.md`

## 5) Set Webhook in Meta
- Start your service (ensure public URL).
- In Meta for Developers → Your App → Messenger → Webhooks:
  - Callback URL: `https://<your-domain>/webhook`
  - Verify Token: same as `VERIFY_TOKEN`
  - Subscribe to: `messages`, `messaging_postbacks`
- Then connect **Page Access Token** to the app and **Subscribe** the page.

## 6) Optional: Get Started & Menu
Use `meta_setup.sh` (requires `jq`), or do it in the dashboard.

## 7) Test
Send a message to your page. Try:
- "قائمة"
- "الضمان"
- "الاستبدال"
- أي سؤال عام (سيفعل الذكاء الاصطناعي إن كان `OPENAI_API_KEY` موجودًا).
