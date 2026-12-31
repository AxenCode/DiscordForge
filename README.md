# DiscordForge AI

ضع كل الملفات في مجلد واحد: `server.mjs` `index.html` `app.js` `style.css` `env.example` `icon.svg` `apple-touch-icon.png`.

## 1. مفاتيح Discord
من https://discord.com/developers/applications
1. New Application.
2. OAuth2: انسخ **Client ID** و **Client Secret**، وأضف Redirect: `رابط_موقعك/callback` (للتجربة `http://localhost:3000/callback`).
3. Bot: انسخ **Token**.

## 2. مفتاح الذكاء الاصطناعي
من https://platform.openai.com أنشئ API Key (يحتاج رصيد)، واختر اسم موديل متاح في حسابك.

## 3. التشغيل
انسخ `env.example` باسم `.env` واملأه، ثم (Node.js 20.12 أو أحدث):

    node server.mjs

وافتح http://localhost:3000. لا يوجد `npm install`.

## على الإنترنت
ارفع الملفات لأي استضافة تشغّل Node (VPS أو Render أو Railway)، وأمر التشغيل `node server.mjs`. ضع القيم في Environment Variables، و `APP_URL` يساوي رابط الموقع بالضبط (https)، وأضف نفس الرابط مع `/callback` في Discord.

لا ترفع ملف `.env` إلى GitHub.

## الاستخدام
سجّل الدخول، اختر السيرفر، أضف البوت، ثم ارجع للموقع. في Discord ارفع رتبة البوت للأعلى. اكتب طلبك، راجع المعاينة، وأكّد.

## حدود هذه النسخة
- تضيف رتباً وقنوات ورسائل فقط. لا تحذف ولا تعدّل الموجود.
- لا يوجد إنشاء سيرفر جديد (Discord يمنع البوتات). أنشئه من التطبيق.
- الجلسات في الذاكرة: إعادة تشغيل الخادم تسجّل خروج الجميع.
- كل من يسجل دخوله يستهلك رصيد OpenAI الخاص بك (بحد `AI_PER_HOUR` لكل جلسة دخول). لا تنشر الرابط للعامة.
- لا توجد اشتراكات ولا لوحة إدارة ولا بوت حماية.
