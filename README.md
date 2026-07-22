# 💍 قايمة معازيم الفرح — Wedding Guest List

تطبيق صغير وخاص لينا إحنا الاتنين (العريس والعروسة) عشان نجهّز قايمة المعازيم مع بعض،
كل واحد يدير ناحيته، ومن غير ما نعزم حد مرتين. الواجهة كلها بالعامية المصرية وشغّالة على
الموبايل بالدرجة الأولى، والبيانات بتتزامن **لحظيًا** بين موبايلينا.

A private, mobile-first, real-time wedding guest list for two people. UI is fully in
Egyptian Arabic (RTL). Built with **React + Vite + TypeScript**, **shadcn/ui**, and
**Supabase** (Postgres + Realtime). Deploys free to **GitHub Pages**.

---

## ✨ المميزات / Features

- **ناحيتين**: لستة العريس ولستة العروسة (تابات على الموبايل، عمودين على الشاشة الكبيرة).
- **تحذير التكرار**: لو ضفت اسم موجود قبل كده في أي ناحية، بيحذّرك ويوريك المعزوم الموجود —
  عشان ما تعزمش نفس الشخص مرتين (تقدر تكمّل لو متأكد إنه شخص تاني).
- **تزامن لحظي** بين أي جهازين مفتوحين التطبيق (Supabase Realtime).
- **تجميع** المعازيم حسب العيلة/المجموعة، مع عدّاد لكل مجموعة.
- **ملخص**: عدد المعازيم، إجمالي العدد (بالأفراد)، وتقسيم الحضور (هييجي/لسه/مش هييجي).
- **هدف العدد**: شريط تقدّم لسعة القاعة، تقدر تعدّله.
- **بحث** بالاسم، **تعديل/مسح** لكل معزوم مع **تراجع** بعد المسح.
- **تصدير Excel (CSV)** و**طباعة** نسخة نظيفة للقاعة/الكاترينج.
- **قفل برقم سري** بسيط مشترك بينكم.

---

## 🧰 المتطلبات

- [Node.js](https://nodejs.org/) نسخة 20 أو أحدث.
- حساب [Supabase](https://supabase.com/) (مجاني).
- حساب GitHub (للنشر على GitHub Pages).

---

## 1) إعداد Supabase

1. ادخل [supabase.com](https://supabase.com/) واعمل **New project**.
2. من القايمة الجنب: **SQL Editor** → **New query**.
3. افتح ملف [`supabase/migration.sql`](supabase/migration.sql) من المشروع، انسخه كله،
   الصقه في المحرر، ودوس **Run**. ده هيعمل:
   - جدول `guests`.
   - تفعيل Row Level Security مع سياسة مفتوحة (التطبيق خاص لشخصين).
   - تفعيل الـ Realtime على الجدول.
4. روح **Project Settings → API** وخُد منهم:
   - **Project URL** → هيتحط في `VITE_SUPABASE_URL`.
   - **anon public key** → هيتحط في `VITE_SUPABASE_ANON_KEY`.

---

## 2) التشغيل محليًا (Local dev)

```bash
# انسخ ملف البيئة واملأه ببياناتك
cp .env.example .env
# افتح .env وحُط الـ URL والـ anon key والرقم السري

npm install
npm run dev
```

هيفتح على `http://localhost:5173`. اكتب الرقم السري (اللي حطيته في `VITE_APP_PIN`) وابدأ.

### متغيّرات البيئة (`.env`)

| المتغير | الوصف |
| --- | --- |
| `VITE_SUPABASE_URL` | رابط مشروع Supabase |
| `VITE_SUPABASE_ANON_KEY` | مفتاح anon public |
| `VITE_APP_PIN` | الرقم السري المشترك اللي بيفتح التطبيق |
| `VITE_HEADCOUNT_GOAL` | العدد المستهدف / سعة القاعة (مثلاً 150) |

---

## 3) النشر على GitHub Pages

> ⚠️ **مهم جدًا بخصوص حساب GitHub**
> لو عندك أكتر من حساب GitHub على الجهاز (مثلاً حساب شغل وحساب شخصي)، اتأكد إنك بتنشر
> على حسابك **الشخصي**. اتأكد من الحساب النشِط بأمر:
> ```bash
> gh auth status
> ```
> ولو محتاج تبدّل: `gh auth switch --user <your-personal-username>`

### أ) اعمل الريبو وارفع الكود

```bash
git init
git add .
git commit -m "Wedding guest list app"
git branch -M main
# غيّر الرابط لريبو حسابك الشخصي
git remote add origin git@github.com:<your-username>/wedding-guest-list.git
git push -u origin main
```

### ب) ظبط الأسرار (Secrets) في الريبو

من صفحة الريبو على GitHub: **Settings → Secrets and variables → Actions**.

- تحت تبويب **Secrets** أضف:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `VITE_APP_PIN`
- تحت تبويب **Variables** أضف:
  - `VITE_HEADCOUNT_GOAL` (مثلاً `150`)

### ج) فعّل GitHub Pages

**Settings → Pages → Build and deployment → Source** → اختار **GitHub Actions**.

### د) انشر

أي `push` على فرع `main` هيشغّل الـ workflow اللي في
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)، هيبني التطبيق وينشره.
الرابط هيظهر في تبويب **Actions** وبرضه في **Settings → Pages**، وهيكون شكله:

```
https://<your-username>.github.io/wedding-guest-list/
```

> ملاحظة: `vite.config.ts` بيستخدم `base: "./"` عشان الروابط تشتغل صح تحت مسار الريبو من
> غير ما تحتاج تكتب اسم الريبو في أي مكان.

---

## 🔐 ملاحظة أمان

الرقم السري (`VITE_APP_PIN`) مجرد قفل بسيط عشان محدش يتلكك في اللستة لو الرابط وصله بالغلط.
هو **مش حماية حقيقية**: أي حد معاه الرابط والـ anon key يقدر نظريًا يوصل للبيانات. التطبيق
مصمم كده عن قصد (خاص لشخصين، البساطة أهم). ما تحطّش فيه بيانات حساسة أكتر من اللازم.

---

## 📁 هيكل المشروع

```
src/
  components/        # مكوّنات الواجهة
    ui/              # مكوّنات shadcn/ui
  hooks/useGuests.ts # جلب البيانات + التزامن اللحظي + الإضافة/التعديل/المسح
  lib/               # supabase, strings (عربي), csv, stats, utils
  types.ts           # أنواع TypeScript
supabase/migration.sql
.github/workflows/deploy.yml
```

---

## 🛠️ الأوامر

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل محلي |
| `npm run build` | فحص الأنواع (tsc) + بناء الإنتاج |
| `npm run preview` | معاينة نسخة الإنتاج محليًا |
| `npm run type-check` | فحص أنواع TypeScript بس |

بالتوفيق في الفرح ❤️
