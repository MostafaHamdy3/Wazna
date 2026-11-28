# Wazna (وزنة) — Screens Brief for Brono

> **How to use this file:** every screen is on its **own page**. Please design **each page as one separate screen**. Don't merge screens together.
> Design every screen in **Light and Dark**, in **Arabic (RTL)**. English (LTR) versions are needed for **O7, T1, T2 and S1** only.

**About the app:** a nutrition app for Egyptian adults. The user enters their data, gets daily targets (calories, protein, carbs, fat, water), logs what they eat from a list of popular Egyptian foods, and follows their weight and progress. The tone is clean, calm, encouraging and never judgmental, with friendly Egyptian Arabic copy.

**Sample user (use these numbers in all screens):** أحمد, male, 30 years, 175 cm, 80 kg, moderate activity, goal = keep weight → **2,710 kcal · protein 128 g · carbs 381 g · fat 75 g · water 2,750 ml · BMI 26.1**.

## Design direction

**Style:**
- Soft, modern and card-based, with lots of white space.
- Light mode uses subtle shadows. Dark mode has no shadows; it uses surface contrast instead.
- Color has meaning: each nutrient keeps the same color everywhere.

**Frame:** 390 × 844 (check key screens at 360 × 800). Side padding 20, card padding 16, 4-pt grid, touch targets ≥ 44.

**Shape:** cards radius 20 · buttons and inputs 14 · chips pill · bottom sheets 28 (top corners).

**Font:** IBM Plex Sans Arabic. Numbers use Western digits (0-9) in both languages.

| Style | Size / line height | Weight |
|---|---|---|
| display | 40 / 52 | Bold |
| h1 | 28 / 38 | Bold |
| h2 | 22 / 32 | SemiBold |
| h3 | 18 / 28 | SemiBold |
| body | 16 / 26 | Regular |
| body-sm | 14 / 22 | Regular |
| caption | 12 / 18 | Medium |

**Colors** (please name the color styles exactly like the tokens):

| Token | Light | Dark | Usage |
|---|---|---|---|
| background | #F7F8FA | #0B0F14 | Screen background |
| surface | #FFFFFF | #131A22 | Cards, sheets, tab bar |
| surface-2 | #F1F3F5 | #1B2430 | Inputs, chips |
| foreground | #0F172A | #F1F5F9 | Main text |
| muted | #64748B | #94A3B8 | Secondary text |
| border | #E2E8F0 | #243041 | Dividers |
| primary | #10B981 | #34D399 | Main actions, active tab |
| primary-foreground | #FFFFFF | #052E1F | Text on primary |
| primary-soft | #D1FAE5 | #064E3B | Selected states |
| success | #16A34A | #22C55E | Goal reached |
| warning | #D97706 | #FBBF24 | Soft warnings, «تقريبي» badge |
| danger | #EF4444 | #F87171 | Over target, delete |
| kcal | #F97316 | #FB923C | Calories |
| protein | #3B82F6 | #60A5FA | Protein |
| carbs | #F59E0B | #FBBF24 | Carbs |
| fat | #A855F7 | #C084FC | Fat |
| water | #06B6D4 | #22D3EE | Water |

**Icons:** line icons, 24 px, Lucide style. Please use only these names:
`home, utensils, chart-line, user, plus, minus, search, x, check, circle-check, chevron-left, chevron-right, chevron-down, arrow-left, heart, heart-filled, flame, beef, wheat, droplet, glass-water, scale, ruler, activity, target, sparkles, calendar, settings, globe, moon, sun, monitor, pencil, trash, info, triangle-alert, wifi-off, refresh, rotate-ccw, clock, cloud, coffee, soup, moon-star, cookie, mars, venus, trending-up, trending-down, filter`

**RTL rules:**
- Everything mirrors in Arabic: the back arrow points right, text and lists align right, and tab order runs right → left.
- Exception: chart time axes stay left → right.

## Components and screen list

**Please build these components once and reuse them in all screens:**

| Component | Variants / states |
|---|---|
| Button | primary · secondary · ghost · destructive — sizes L (52) / M (44) — default, pressed, disabled, loading |
| Icon button | 44 × 44 |
| Text field | default, focused, filled, error, disabled — optional unit (كجم / سم) |
| Number stepper | − value + (big centered number) |
| Option card | icon + title + subtitle — default / selected (primary border + primary-soft fill + check) |
| Chip | filter chip (default/selected) · badge chip («تقريبي», «USDA», «Open Food Facts») |
| Segmented control | 2–3 segments |
| Calorie ring | remaining kcal in the center — under / exact / over target (danger) |
| Macro bar | icon + label + «100 / 128 جم» + colored bar — protein / carbs / fat |
| Water card | glass icons + «1,500 / 2,750 مل» + «+ كوباية» |
| Food row | name, serving, kcal, protein chip, optional heart / badges |
| Log entry row | name, amount, kcal, protein |
| Meal section card | header (icon + name + total kcal) + entries + «+ أضف» |
| Suggestion card | food, kcal + protein, reason chip, «+» |
| KPI tile | label, big value, optional trend arrow |
| Tab bar | 4 tabs |
| FAB | circular «+» |
| Bottom sheet | handle, title, content, main action |
| Toast | message + optional «تراجع» |
| Empty state | illustration, title, one line, action |
| Skeleton | for cards and list rows |
| Dialog | title, text, two actions |
| Step progress | onboarding steps |

**All screens (each one is a separate page below):**

| Part | Screens |
|---|---|
| Onboarding (7) | O1 Splash · O2 Welcome · O3 Basics · O4 Body · O5 Activity · O6 Goal · O7 Results |
| Tabs (4 tabs, 5 pages) | T1 Today · T2 Foods · T3-A Progress / Weight · T3-B Progress / Reports · T4 My account |
| Other screens and sheets (11) | S1 Food details · S2 Online search · S3 Add your own food · S4 Edit entry · S5-A Language · S5-B Theme · S5-C Glass size · S6 Log weight · S7 Suggestions · S8 Edit profile · S9 Export data |
| Special | E1 Data can't be opened · Shared states |

## Part 1 — Onboarding (7 screens)

The user goes through these once, on first launch. O3–O6 ask one topic each and show a step progress bar (step x of 4).

### O1 — Splash

**Purpose:** first impression while the app loads.

**On screen:**
1. App logo + name «وزنة», centered.
2. Small tagline: «وازن أكلك… بسهولة».

**Also needed:** an app icon proposal (simple mark: balance/scale or leaf + ring, in primary green).

**Goes to:** O2 (first time) or T1 (returning user).

### O2 — Welcome

**Purpose:** welcome the user and pick the language.

**On screen (top → bottom):**
1. Friendly illustration (a plate of food / balance).
2. Title: «أهلًا بيك في وزنة».
3. Text: «هنحسبلك احتياجك اليومي من السعرات والبروتين، ونسهّل عليك تسجيل أكلك.»
4. Language: two option cards «العربية» / «English».
5. Main button: «يلا نبدأ».
6. Small link at the bottom: «سياسة الخصوصية».

**Goes to:** O3.

### O3 — Basics (step 1 of 4)

**Purpose:** who is the user.

**On screen (top → bottom):**
1. Back arrow + step progress (1 of 4).
2. Title: «عرّفنا بيك».
3. Field: «اسمك (اختياري)».
4. Sex: two big option cards with icons `mars` / `venus`: «راجل» / «ست».
5. Age: number stepper «السن» (default 25).
6. Small note: «التطبيق مخصص للبالغين 18 سنة فأكتر».
7. Main button: «التالي» (disabled until sex is chosen).

**States:** button disabled · field error.

### O4 — Body (step 2 of 4)

**Purpose:** height and weight.

**On screen (top → bottom):**
1. Back arrow + step progress (2 of 4).
2. Title: «طولك ووزنك».
3. Height: big number + «سم», with a ruler slider or stepper (default 170).
4. Weight: big number + «كجم», in 0.5 steps (default 70).
5. Small live chip: «مؤشر كتلة الجسم: 26.1».
6. Main button: «التالي».

### O5 — Activity (step 3 of 4)

**Purpose:** how active the user is.

**On screen (top → bottom):**
1. Back arrow + step progress (3 of 4).
2. Title: «نشاطك اليومي عامل إزاي؟»
3. Five option cards (icon `activity`, title + one line):
   - «قليل جدًا» — «شغل مكتب ومفيش رياضة»
   - «خفيف» — «رياضة 1–3 أيام في الأسبوع»
   - «متوسط» — «رياضة 3–5 أيام في الأسبوع» (selected in the sample)
   - «عالي» — «رياضة 6–7 أيام في الأسبوع»
   - «عالي جدًا» — «رياضي أو شغل بدني تقيل»
4. Main button: «التالي».

### O6 — Goal (step 4 of 4)

**Purpose:** what the user wants.

**On screen (top → bottom):**
1. Back arrow + step progress (4 of 4).
2. Title: «إيه هدفك؟»
3. Three option cards:
   - `trending-down` «خسارة وزن» — «نقص حوالي نص كيلو في الأسبوع»
   - `target` «ثبات الوزن» — «حافظ على وزنك الحالي» (selected in the sample)
   - `trending-up` «زيادة وزن / عضل» — «زيادة تدريجية مع بروتين عالي»
4. Main button: «احسب احتياجي».

### O7 — Results

**Purpose:** show the daily plan.

**On screen (top → bottom):**
1. Title: «ده احتياجك اليومي يا أحمد 🎯».
2. **Hero card:** big «2,710» + «سعر في اليوم», with a small calorie ring.
3. **Three tiles:** protein 128 g · carbs 381 g · fat 75 g (each in its color, with its icon).
4. **Two tiles:**
   - Water «2,750 مل».
   - BMI «26.1» with a soft chip «وزن زائد» (warning tone, not red).
5. BMI scale bar with 4 segments and a marker.
6. Expandable row: «إزاي حسبناها؟»
7. Small disclaimer: «الأرقام دي تقديرية لأغراض توعوية، ومش بديل عن استشارة دكتور أو أخصائي تغذية.»
8. Main button: «ابدأ».

**State variant:** info banner «وصلنا لأقل حد آمن للسعرات (1,200)…». It's shown when the safety minimum is applied.

**Goes to:** T1.

## Part 2 — Main app (4 tabs)

Bottom tab bar, ordered right → left in Arabic: **اليوم · الأكلات · التقدم · حسابي**.

### T1 — Today (اليوم)

**Purpose:** the daily dashboard. This is the most important screen.

**On screen (top → bottom):**
1. **Header:** «صباح الخير يا أحمد» + date «الجمعة، 27 نوفمبر» + a row of 7 day pills (today selected; a small dot on days that have logs; future days disabled).
2. **Calorie card:** big ring with **«1,349»** and «فاضلك» in the center, and «من 2,710» under it. Next to it: «أكلت 1,361» and «الهدف 2,710».
3. **Macros card:** three bars:
   - بروتين 100 / 128 جم
   - كارب 181 / 381 جم
   - دهون 28 / 75 جم
4. **Water card:** «المية 1,500 / 2,750 مل», 11 glass icons (6 filled), button «+ كوباية (250 مل)», hint «اضغط مطوّل للتراجع».
5. **Suggestions card** `sparkles` «اقتراحات ليك دلوقتي»: 3 items + «عرض الكل»:
   - تونة في مية — 139 سعر · 31 جم بروتين — «غني بالبروتين»
   - جبنة قريش — 90 سعر · 14 جم بروتين — «مناسب لسعراتك الباقية»
   - زبادي يوناني لايت — 100 سعر · 17 جم بروتين — «غني بالبروتين»
6. **Meal cards:**
   - `coffee` «الفطار» — 683 سعر: فول مدمس بالزيت (1 طبق) 280 · طعمية (2) 167 · عيش بلدي (1) 236 · «+ أضف»
   - `soup` «الغدا» — 473 سعر: صدر فراخ مشوي (150 جم) 248 · رز أبيض (1 كوباية) 195 · سلطة خضرا 30 · «+ أضف»
   - `moon-star` «العشا» — empty: «لسه مسجلتش عشا» + «+ أضف»
   - `cookie` «سناكس» — 205 سعر: موز 105 · زبادي يوناني لايت 100 · «+ أضف»
7. **FAB «+»** in the bottom corner.

**States:**
- First day (all meals empty).
- Loading skeleton.
- Over target: ring in red with «زيادة 120 سعر».
- Past day: header shows the day name + chip «رجوع للنهارده».

**Goes to:** T2 (add), S4 (tap an entry), S7 (all suggestions).

### T2 — Foods (الأكلات)

**Purpose:** find a food and add it.

**On screen (top → bottom):**
1. Title «الأكلات» + search field «دوّر على أكلة… (مثلًا: كشري)».
2. Banner when coming from a meal: «هتضيف لـ: الغدا» (with a chip to change it).
3. Tabs: «الكل» · «المفضلة» · «أكلاتي».
4. Category chips (scrollable): «الكل، فطار، أكلات مصري، بروتين، نشويات، ألبان، فاست فود، خضار، فاكهة، مكسرات وسناكس، حلويات، مشروبات، إضافات».
5. Food list:
   - كشري · طبق متوسط · 560 سعر · 18 جم بروتين · «تقريبي»
   - صدر فراخ مشوي · قطعة متوسطة · 248 سعر · 47 جم بروتين · ♥
   - فول مدمس بالزيت · طبق متوسط · 280 سعر · 14 جم بروتين
6. List footer: «مش لاقي اللي بتدور عليه؟ ابحث أونلاين» (`cloud`).
7. FAB «أضف أكلة».

**States:**
- Searching with no local results: «مش موجودة في القائمة… بندوّر على النت» + skeleton, then a short section «نتايج من النت» with source badges.
- Empty favorites: «لسه مضفتش أكلات للمفضلة».
- Empty «أكلاتي»: «ضيف أكلة بتعملها في البيت» + button.

**Goes to:** S1 (tap a food), S2 (online search), S3 (add your own food).

### T3-A — Progress / Weight (التقدم: الوزن)

**Purpose:** follow the weight.

**On screen (top → bottom):**
1. Segmented control at the top: **«الوزن»** (selected) | «التقارير».
2. Summary card: current «80 كجم», change «−2.5 كجم من البداية» (trend icon), goal chip.
3. Line chart with range chips: «30 يوم / 90 يوم / الكل».
4. History list: date · weight · difference.
5. Main button: «سجّل وزنك».

**States:** empty: «سجّل وزنك أول مرة عشان نتابع تقدمك».

**Goes to:** S6.

### T3-B — Progress / Reports (التقدم: التقارير)

**Purpose:** weekly and monthly summary.

**On screen (top → bottom):**
1. Segmented control: «الوزن» | **«التقارير»** (selected).
2. Switch «أسبوع | شهر» + period «‹ 21 – 27 نوفمبر ›».
3. KPI tiles (2 columns):
   - متوسط السعرات 2,450
   - متوسط البروتين 112 جم
   - أيام التسجيل 6 / 7
   - أيام في الهدف 4
   - أيام البروتين اتحقق 3
   - تغيّر الوزن −0.6 كجم
   - متوسط المية 2,100 مل
4. Bar chart: daily calories with a dashed target line (over-target bars in red).
5. Bar chart: daily protein with a target line.
6. Macro split: one stacked bar (P / C / F %) with a legend.

**States:** empty: «سجّل أكلك كام يوم عشان تظهرلك التقارير».

### T4 — My account (حسابي)

**Purpose:** profile, targets and settings.

**On screen (top → bottom):**
1. **Profile card:** initial avatar, «أحمد», «راجل · 30 سنة · 175 سم · 80 كجم», goal chip, button «تعديل البيانات».
2. **Card «أهدافك اليومية»:** calories, protein, carbs, fat, water.
3. **Settings list** (icon + title + current value + chevron):
   - «اللغة» · العربية
   - «المظهر» · زي الموبايل
   - «حجم الكوباية» · 250 مل
   - «إرسال تقارير الأعطال» (switch, on)
4. **Row «تصدير بياناتي».**
5. **Row «عن التطبيق»** (disclaimer, «سياسة الخصوصية», version).
6. **Red row «امسح كل البيانات»** → confirm dialog: «متأكد؟ هيتمسح سجل أكلك ووزنك وكل إعداداتك، ومينفعش ترجّعهم.»

**Goes to:** S8, S5-A, S5-B, S5-C, S9.

## Part 3 — Other screens and sheets

### S1 — Food details

**Purpose:** see a food and add it to the day.

**On screen (top → bottom):**
1. Top bar: back · heart · (for your own foods: menu with edit/delete).
2. Name «كشري» (h1) + chip «أكلات مصري» + badge «تقريبي» (info tooltip: «القيمة بتختلف حسب طريقة التحضير»).
3. **Amount:** switch «حصص | جرامات».
   - Servings: stepper «1 طبق متوسط (350 جم)».
   - Grams: number field «350 جم».
4. **Nutrition card** (updates live): big «560 سعر» + three tiles (protein 17.5 g · carbs 98 g · fat 12 g) + a stacked macro bar.
5. «هيتسجل في:» meal chips (الفطار / الغدا / العشا / سناكس).
6. Sticky main button: «أضف لسجل النهارده — 560 سعر».

**Variant (food from the internet):**
- Source badge + note «بيانات من النت، راجع القيم».
- Values shown «لكل 100 جم».
- Second button «احفظ في أكلاتي».

### S2 — Online search

**Purpose:** find foods that aren't in the app's list.

**On screen (top → bottom):**
1. Title `cloud` «بحث أونلاين» + search field (pre-filled).
2. Filter chips: «أكلات عامة (USDA)» · «منتجات معلبة (Open Food Facts)».
3. Results: name, brand (if any), «لكل 100 جم: 120 سعر · 8 جم بروتين», source badge.

**States:**
- Loading skeleton.
- No results: «ملقيناش حاجة، جرب اسم تاني أو ضيفها بنفسك» + button.
- No internet.
- Too many searches: «استنى دقيقة وجرب تاني».
- One source down: small note «مصدر واحد مش متاح دلوقتي».
- Arabic search tip: «جرب تكتب اسم الأكلة بالإنجليزي عشان تلاقي نتايج أكتر».

### S3 — Add your own food

**Purpose:** the user adds a food they make at home.

**On screen (top → bottom):**
1. Title «أضف أكلة».
2. Fields:
   - «الاسم بالعربي»
   - «الاسم بالإنجليزي (اختياري)»
   - «وصف الحصة» (e.g. طبق)
   - «وزن الحصة (جم)»
3. Values **per serving**:
   - «السعرات»
   - «البروتين (جم)»
   - «الكارب (جم)»
   - «الدهون (جم)»
4. Category picker.
5. Main button «احفظ».

**States:**
- Soft warning: «السعرات مش متوافقة مع البروتين والكارب والدهون، راجعها».
- Edit mode adds a red «امسح الأكلة».

### S4 — Edit entry (bottom sheet)

**Purpose:** change or delete something already logged.

**On screen:**
1. Food name + current calories.
2. Amount stepper / grams.
3. Meal chips.
4. Buttons: «احفظ» and red ghost «امسح من السجل» → confirm dialog.

### S5-A — Language (bottom sheet)

**On screen:**
1. Title «اللغة».
2. Two radio cards: «العربية» / «English».
3. Note: «التطبيق هيعيد التشغيل عشان يطبّق اللغة».
4. Button «تطبيق».

### S5-B — Theme (bottom sheet)

**On screen:**
1. Title «المظهر».
2. Three options: `monitor` «زي الموبايل» · `sun` «فاتح» · `moon` «غامق».

### S5-C — Glass size (bottom sheet)

**On screen:**
1. Title «حجم الكوباية».
2. Chips: 200 / 250 / 300 / 500 مل.
3. Button «حفظ».

### S6 — Log weight (bottom sheet)

**On screen:**
1. Title «سجّل وزنك».
2. Big stepper «80.0 كجم» (0.1 steps).
3. Date (default today, can pick a past date).
4. Button «احفظ».

**After saving:** toast «تم تحديث أهدافك».

### S7 — All suggestions

**Purpose:** more food ideas for the rest of the day.

**On screen (top → bottom):**
1. Title «اقتراحات ليك» + line «فاضلك 1,349 سعر و28 جم بروتين · وقت الغدا».
2. Meal segmented control (auto-selected by time).
3. List of suggestion cards (name, calories, protein, reason chip, «+»).

**Variant:** almost no calories left: «خلّصت سعراتك تقريبًا 👏» + light options (salad, cucumber, tea without sugar).

### S8 — Edit profile

**Purpose:** change the user's data.

**On screen (top → bottom):**
1. Title «تعديل البيانات».
2. The same fields as onboarding, in one scrolling form: sex, age, height, weight, activity, goal.
3. Sticky preview card at the bottom: «أهدافك الجديدة: 2,530 سعر · 128 جم بروتين» (shows the difference from now).
4. Button «احفظ».

### S9 — Export data (bottom sheet)

**Purpose:** the user saves a copy of their data.

**On screen (top → bottom):**
1. Title «تصدير بياناتي».
2. Format: two option cards «CSV (Excel)» / «JSON».
3. What to export (for CSV): checkboxes «سجل الأكل» · «الوزن» · «المية».
4. Warning note (warning color): «الملف اللي هيتصدّر مش متشفّر، احتفظ بيه في مكان آمن».
5. Button «تصدير» → loading state → the phone's share sheet.

## Part 4 — Special screens and shared states

### E1 — Data can't be opened

**Purpose:** a rare case (e.g. phone restored from a backup). The app can't open the old encrypted data.

**On screen:**
1. Calm illustration + title «مش قادرين نفتح بياناتك القديمة».
2. Text: «ممكن يكون ده بسبب نقل البيانات لموبايل جديد. تقدر تبدأ من جديد.»
3. Button «ابدأ من جديد» → confirm dialog.

### Shared states (design once, reuse everywhere)

- **Loading:** skeleton cards and list rows.
- **Empty:** illustration + title + one line + action.
- **Error:** banner `triangle-alert` «حصلت مشكلة» + «جرب تاني».
- **No internet:** banner `wifi-off` «مفيش نت دلوقتي، بس تقدر تدور في القائمة اللي على الجهاز».
- **Toasts:** «اتضافت للغدا ✓» + «تراجع» · «اتمسحت» + «تراجع».
- **Confirm dialogs:** delete entry, delete own food, delete all data, language restart.
- **Goal reached:** the protein bar turns success color + `circle-check`.

### What I need back

1. **Every page in this file as a separate screen:**
   - O1–O7, T1, T2, T3-A, T3-B, T4, S1–S9, E1.
   - Light + Dark, Arabic.
   - English for O7, T1, T2 and S1.
2. **Every state listed under each screen.**
3. **A component library** with variants, using color and text styles named like the tokens.
4. **App icon + splash.**
