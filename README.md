# 🌤️ آب‌وهوا | Weather Forecast

یک اپلیکیشن پیش‌بینی آب و هوا با Vue 3 + GSAP + Canvas

## ویژگی‌ها

- **پس‌زمینه متحرک بر اساس آب‌وهوا** — Canvas particle engine + CSS scenes (باران، برف، خورشید، ابر، رعد، مه، شب)
- **انیمیشن‌های حرفه‌ای** — GSAP ScrollTrigger + SplitType برای متن‌ها، 3D tilt روی کارت‌ها
- **Glassmorphism UI** — کارت‌های شیشه‌ای با blur، border گرادینت، hover glow
- **آیکون‌های متحرک** — Lottie animations + CSS weather icons
- **جستجوی شهر و استان** — پشتیبانی از ۳۱ استان ایران + ۶۰+ شهر جهان
- **تبدیل واحد دما** — °C / °F
- **مکان‌های محبوب** — ذخیره در localStorage
- **نمونه داده (بدون API Key)** — کاملاً آفلاین با مولد داده تصادفی

## تکنولوژی‌ها

| تکنولوژی | کاربرد |
|---|---|
| Vue 3 | فریمورک اصلی |
| Pinia | مدیریت state |
| GSAP + ScrollTrigger | انیمیشن‌ها و اسکرول |
| SplitType | افکت‌های متنی |
| Lottie Web | آیکون‌های متحرک |
| Canvas API | ذرات پس‌زمینه |
| Vite | build tool |

## نصب و اجرا

```bash
# نصب وابستگی‌ها
npm install

# اجرا در محیط توسعه
npm run dev

# build برای تولید
npm run build

# پیش‌نمایش build
npm run preview
```

## ساختار پروژه

```
src/
├── App.vue                 # کامپوننت اصلی
├── main.js                 # نقطه ورود
├── assets/
│   └── main.css            # استایل‌های全局 (glass, themes, keyframes)
├── components/
│   ├── CurrentWeather.vue  # آب و هوای فعلی (جزئیات کامل)
│   ├── HourlyForecast.vue  # پیش‌بینی ساعتی
│   ├── WeeklyForecast.vue  # پیش‌بینی ۵ روزه
│   ├── SearchBar.vue       # جستجوی شهر و استان
│   ├── FavoriteCities.vue  # شهرهای محبوب
│   ├── ParticleBackground.vue # ذرات Canvas
│   ├── WeatherScene.vue    # صحنه‌های آب‌وهوایی (خورشید، ماه، ابر، مه، ...)
│   ├── LottieIcon.vue      # آیکون lottie
│   ├── WeatherIcon.vue     # آیکون CSS
│   ├── AnimatedText.vue    # متن متحرک
│   └── ForecastDetail.vue  # مودال جزئیات
├── data/
│   └── cities.js           # دیتابیس شهرها و استان‌ها
├── stores/
│   └── weatherStore.js     # Pinia store
└── utils/
    ├── weatherApi.js       # API شبیه‌سازی شده
    ├── useScrollEffects.js # اسکرول gradient + text reveal
    └── firebase.js         # (اختیاری) تنظیمات Firebase
```

## تم‌های آب‌وهوایی

| وضعیت | تم | افکت پس‌زمینه |
|---|---|---|
| ☀️ آفتابی | `sunny` | خورشید درخشان + پرتوهای نور |
| ☁️ ابری | `cloudy` | لایه‌های ابر شناور |
| 🌧️ بارانی | `rainy` | باران + مه + لایه بارش |
| 🌨️ برفی | `snow` | برف + یخ‌زدگی + درخشش |
| ⛈️ رعد و برق | `thunder` | ابر تیره + رعد و برق |
| 🌫️ مه آلود | `fog` | لایه‌های مه با سرعت متفاوت |
| 🌙 شب | `night` | ماه + ستاره + افق بنفش |

---

طراحی شده با ❤️ با Vue.js + GSAP



# 🌤️ آب‌وهوا | Weather Forecast

یک اپلیکیشن پیش‌بینی آب و هوا با Vue 3 + GSAP + Canvas

## ویژگی‌ها

- **پس‌زمینه متحرک بر اساس آب‌وهوا** — Canvas particle engine + CSS scenes (باران، برف، خورشید، ابر، رعد، مه، شب)
- **انیمیشن‌های حرفه‌ای** — GSAP ScrollTrigger + SplitType برای متن‌ها، 3D tilt روی کارت‌ها
- **Glassmorphism UI** — کارت‌های شیشه‌ای با blur، border گرادینت، hover glow
- **آیکون‌های متحرک** — Lottie animations + CSS weather icons
- **جستجوی شهر و استان** — پشتیبانی از ۳۱ استان ایران + ۶۰+ شهر جهان
- **تبدیل واحد دما** — °C / °F
- **مکان‌های محبوب** — ذخیره در localStorage
- **نمونه داده (بدون API Key)** — کاملاً آفلاین با مولد داده تصادفی

## تکنولوژی‌ها

| تکنولوژی | کاربرد |
|---|---|
| Vue 3 | فریمورک اصلی |
| Pinia | مدیریت state |
| GSAP + ScrollTrigger | انیمیشن‌ها و اسکرول |
| SplitType | افکت‌های متنی |
| Lottie Web | آیکون‌های متحرک |
| Canvas API | ذرات پس‌زمینه |
| Vite | build tool |

## نصب و اجرا

```bash
# نصب وابستگی‌ها
npm install

# اجرا در محیط توسعه
npm run dev

# build برای تولید
npm run build

# پیش‌نمایش build
npm run preview
```

## ساختار پروژه

```
src/
├── App.vue                 # کامپوننت اصلی
├── main.js                 # نقطه ورود
├── assets/
│   └── main.css            # استایل‌های全局 (glass, themes, keyframes)
├── components/
│   ├── CurrentWeather.vue  # آب و هوای فعلی (جزئیات کامل)
│   ├── HourlyForecast.vue  # پیش‌بینی ساعتی
│   ├── WeeklyForecast.vue  # پیش‌بینی ۵ روزه
│   ├── SearchBar.vue       # جستجوی شهر و استان
│   ├── FavoriteCities.vue  # شهرهای محبوب
│   ├── ParticleBackground.vue # ذرات Canvas
│   ├── WeatherScene.vue    # صحنه‌های آب‌وهوایی (خورشید، ماه، ابر، مه، ...)
│   ├── LottieIcon.vue      # آیکون lottie
│   ├── WeatherIcon.vue     # آیکون CSS
│   ├── AnimatedText.vue    # متن متحرک
│   └── ForecastDetail.vue  # مودال جزئیات
├── data/
│   └── cities.js           # دیتابیس شهرها و استان‌ها
├── stores/
│   └── weatherStore.js     # Pinia store
└── utils/
    ├── weatherApi.js       # API شبیه‌سازی شده
    ├── useScrollEffects.js # اسکرول gradient + text reveal
    └── firebase.js         # (اختیاری) تنظیمات Firebase
```

## تم‌های آب‌وهوایی

| وضعیت | تم | افکت پس‌زمینه |
|---|---|---|
| ☀️ آفتابی | `sunny` | خورشید درخشان + پرتوهای نور |
| ☁️ ابری | `cloudy` | لایه‌های ابر شناور |
| 🌧️ بارانی | `rainy` | باران + مه + لایه بارش |
| 🌨️ برفی | `snow` | برف + یخ‌زدگی + درخشش |
| ⛈️ رعد و برق | `thunder` | ابر تیره + رعد و برق |
| 🌫️ مه آلود | `fog` | لایه‌های مه با سرعت متفاوت |
| 🌙 شب | `night` | ماه + ستاره + افق بنفش |

---

طراحی شده با ❤️ با Vue.js + GSAP


(About the Developer) درباره توسعه‌دهنده 👩‍💻

من شیما هستم، یک برنامه‌نویس فرانت‌اِند که عاشق خلق تجربه‌های بصری و تعاملی در وب است. تمرکز من بر روی استفاده از آخرین تکنولوژی‌های دنیای جاوااسکریپت برای ساخت اپلیکیشن‌های سریع و کاربرپسند است.

📫 ارتباط با من:

GitHub: https://github.com/shima998 LinkedIn: https://www.linkedin.com/in/shima-r998/

⭐ اگر این پروژه رو دوست داشتی، حتماً یک ستاره (Star)برای من در گیت‌هاب بذار! خیلی خوشحال میشم.
