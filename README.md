# Messenger Bot with AI (Arabic)
بوت ماسنجر متخصص لبيع الشاشات المستعملة بالضمان + ذكاء اصطناعي للردود.

## المتطلبات
- Node.js 18+
- حساب Meta Developers + صفحة فيسبوك
- PAGE_ACCESS_TOKEN, APP_SECRET, VERIFY_TOKEN
- (اختياري) OPENAI_API_KEY لتفعيل الذكاء الاصطناعي

## التشغيل
1. انسخ `.env.example` إلى `.env` وأدخل القيم.
2. `npm install`
3. `npm start`
4. استخدم ngrok للويب هوك.

## الميزات
- قائمة خدمات: العروض، الضمان، الاستبدال
- ردود تلقائية + Quick Replies
- ذكاء اصطناعي عبر OpenAI (GPT) عند تفعيل API Key
