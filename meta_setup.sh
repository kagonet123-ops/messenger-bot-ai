#!/usr/bin/env bash
# Usage:
# export PAGE_ACCESS_TOKEN="EA..."
# export VERIFY_TOKEN="set-a-strong-verify-token"
# export APP_ID="123456789"
# export APP_SECRET="abc..."
# export WEBHOOK_URL="https://your-app.onrender.com/webhook"
# ./meta_setup.sh

set -e

if [ -z "$PAGE_ACCESS_TOKEN" ] || [ -z "$WEBHOOK_URL" ] || [ -z "$VERIFY_TOKEN" ]; then
  echo "Please export PAGE_ACCESS_TOKEN, WEBHOOK_URL, VERIFY_TOKEN"; exit 1;
fi

echo "1) Set Get Started button"
curl -s -X POST "https://graph.facebook.com/v21.0/me/messenger_profile?access_token=${PAGE_ACCESS_TOKEN}"   -H "Content-Type: application/json"   -d '{ "get_started": { "payload": "GET_STARTED" } }' | jq .

echo "2) Set Persistent Menu (Arabic)"
curl -s -X POST "https://graph.facebook.com/v21.0/me/messenger_profile?access_token=${PAGE_ACCESS_TOKEN}"   -H "Content-Type: application/json"   -d @- <<'JSON' | jq .
{
  "persistent_menu": [
    {
      "locale": "default",
      "composer_input_disabled": false,
      "call_to_actions": [
        { "type": "postback", "title": "العروض ⭐", "payload": "OFFERS" },
        { "type": "postback", "title": "الضمان", "payload": "WARRANTY" },
        { "type": "postback", "title": "الاستبدال", "payload": "EXCHANGE" }
      ]
    }
  ]
}
JSON

echo "3) Subscribe App to the Page (do this in dashboard if needed)"
# This step is often handled in Meta dashboard under Messenger → Settings.
echo "Done."
