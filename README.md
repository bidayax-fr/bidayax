# بداية إكس — BidayaX

منصة متخصصة في التعافي من الإدمان.

## الصفحات

| الصفحة | المسار | الوصف |
|--------|--------|--------|
| الرئيسية | `/` | صفحة الهبوط الرئيسية |
| التشخيص | `/diagnostic` | تشخيص مجاني (5 أسئلة) |
| النتيجة | `/result?score=XX` | نتيجة التشخيص |
| المعسكر | `/campus` | صفحة المعسكر المكثف المدفوع |

## التشغيل محلياً

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000)

## النشر على Vercel

### الطريقة 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### الطريقة 2: GitHub + Vercel Dashboard

1. ارفع المشروع على GitHub
2. اذهب إلى [vercel.com](https://vercel.com)
3. انقر "New Project" وربط المستودع
4. Vercel يكتشف Next.js تلقائياً — انقر Deploy

## التقنيات

- Next.js 14 (App Router)
- TypeScript
- CSS Modules
- Google Fonts: Cairo + Tajawal
- RTL عربي كامل

## هيكل المشروع

```
bidayax/
├── app/
│   ├── layout.tsx       # Root layout + fonts + navbar
│   ├── globals.css      # Variables + base styles
│   ├── page.tsx         # الصفحة الرئيسية
│   ├── page.module.css
│   ├── diagnostic/
│   │   ├── page.tsx     # صفحة التشخيص (client component)
│   │   └── page.module.css
│   ├── result/
│   │   ├── page.tsx     # صفحة النتيجة
│   │   └── page.module.css
│   └── campus/
│       ├── page.tsx     # صفحة المعسكر
│       └── page.module.css
├── components/
│   ├── Navbar.tsx
│   └── Navbar.module.css
├── package.json
├── next.config.js
├── tsconfig.json
└── vercel.json
```
