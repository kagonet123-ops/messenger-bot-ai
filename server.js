\
'use strict';
const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');
const axios = require('axios');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'verify_token';
const APP_SECRET = process.env.APP_SECRET;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const GRAPH_API_VERSION = process.env.GRAPH_API_VERSION || 'v21.0';

if (!PAGE_ACCESS_TOKEN || !APP_SECRET) {
  console.error('❌ تأكد من إضافة PAGE_ACCESS_TOKEN و APP_SECRET في .env');
  process.exit(1);
}

// أمان وتسجيل
app.use(helmet());
app.use(morgan('combined'));
app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));

app.use(bodyParser.json({
  verify: (req, res, buf) => req.rawBody = buf
}));

function verifyRequestSignature(req) {
  const signature = req.get('x-hub-signature-256');
  if (!signature) return false;
  const [algo, hash] = signature.split('=');
  const hmac = crypto.createHmac('sha256', APP_SECRET);
  hmac.update(req.rawBody);
  return hash === hmac.digest('hex');
}

// صحة السيرفر
app.get('/', (_, res) => res.send({ ok: true, bot: 'AI Messenger Bot' }));

// التحقق من Webhook
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('✅ WEBHOOK_VERIFIED');
    return res.status(200).send(challenge);
  }
  res.sendStatus(403);
});

// استقبال الرسائل
app.post('/webhook', (req, res) => {
  if (!verifyRequestSignature(req)) return res.sendStatus(403);
  const body = req.body;
  if (body.object === 'page') {
    body.entry.forEach(entry => {
      (entry.messaging || []).forEach(event => {
        const sender = event.sender?.id;
        if (!sender) return;
        const logic = require('./handlers/logic');
        if (event.message) logic.handleMessage(sender, event.message, sendAPI, typing);
        if (event.postback) logic.handlePostback(sender, event.postback, sendAPI, typing);
      });
    });
    return res.sendStatus(200);
  }
  res.sendStatus(404);
});

async function typing(id, on = true) {
  await axios.post(`https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages`,
    { recipient: { id }, sender_action: on ? 'typing_on' : 'typing_off' },
    { params: { access_token: PAGE_ACCESS_TOKEN } }
  ).catch(() => {});
}

async function sendAPI(id, messagePayload) {
  try {
    await axios.post(`https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages`,
      { recipient: { id }, message: messagePayload },
      { params: { access_token: PAGE_ACCESS_TOKEN } }
    );
  } catch (err) {
    console.error('Send API Error:', err.response?.data || err.message);
  }
}

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 Bot running on port ${port}`));
