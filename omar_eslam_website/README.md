# Omar Eslam Code Studio — Website 🌐

نسخة HTML/CSS/JS عادية (Vanilla — من غير أي framework أو build step) من نفس
تطبيق "Omar Eslam Code Studio". نفس التصميم، نفس البيانات التجريبية، نفس
الفكرة، لكن شغّالة كموقع ويب مباشرة في أي متصفح.

## التشغيل

افتح `index.html` مباشرة في أي متصفح — بس كده. مفيش npm، مفيش build، مفيش
سيرفر مطلوب.

> ملاحظة: بعض المتصفحات بتمنع بعض الـ APIs (زي `localStorage`) لو فتحت الملف
> بـ `file://` مباشرة في حالات نادرة. لو حصل أي مشكلة، شغّل سيرفر محلي بسيط:
> ```bash
> cd omar_eslam_website
> python3 -m http.server 8000
> # افتح http://localhost:8000
> ```

## النشر (استضافة مجانية)

أسهل طريقة: اسحب المجلد كامل على [netlify.com/drop](https://app.netlify.com/drop)
— هياخد ثواني ويديك رابط شغّال فورًا من غير أي حساب.

بدائل: GitHub Pages أو Firebase Hosting أو Vercel — أي استضافة استاتيك عادية
تكفي، لأن الموقع مفيهوش أي كود سيرفر (backend).

## هيكلة الملفات

```
index.html          نقطة الدخول
css/styles.css       نظام التصميم الكامل (ألوان، خطوط، مكونات) — نفس هوية التطبيق
js/data.js           بيانات تجريبية (الدورات، اللغات، الإنجازات، الأسئلة...)
js/state.js          إدارة الحالة + الحفظ في localStorage (المفضلة، السلة، الثيم...)
js/components.js     مكونات UI قابلة لإعادة الاستخدام (بطاقات، Bottom Nav...)
js/router.js         Router بسيط قائم على location.hash
js/views.js           كل الشاشات (25+ شاشة) كدوال ترجع HTML
js/confetti.js        تأثير الاحتفال البصري في شاشة نتيجة الاختبار
js/app.js             تسجيل كل الـ routes (يتحمّل أخيرًا)
```

## الشاشات المتوفرة

Splash, Onboarding, Login, Signup, Home, Search, Categories, All Courses +
Filters, Course Details, Lesson, Code Editor, Quiz, Challenges, Certificates,
XP & Level, Achievements, Profile, Settings, Notifications, Favorites,
Downloads, Cart, Checkout, Payment Success, Share Course.

## ملاحظات مهمة

- **البيانات محلية بالكامل** (في `js/data.js` وبعضها في `localStorage`) — مفيش
  اتصال بأي سيرفر أو قاعدة بيانات حقيقية. لربطه بـ backend حقيقي (Firebase
  مثلًا)، استبدل دوال `DB.*` في `data.js` بنداءات API فعلية.
- **الدفع تجريبي بالكامل** (`checkout` screen) — واجهة فقط، مفيش أي معالجة
  دفع حقيقية تحصل. لو هتفعّله فعليًا، هتحتاج Stripe.js أو مزود دفع مشابه.
- **محرر الكود بيحاكي التنفيذ** (نفس فكرة نسخة Flutter) — لتشغيل كود حقيقي
  وآمن، اربطه بخدمة Sandboxed مثل Piston API أو Judge0.
- التصميم مبني بمتغيرات CSS (`css/styles.css`) فيها كل الألوان والقياسات —
  تقدر تغيّر هوية الموقع بالكامل من مكان واحد.
