<div align="center">

<img src="assets/images/icon.png" alt="Wazna app icon" width="96" />

# Wazna · وزنة

**A bilingual (Arabic / English) nutrition tracker built around everyday Egyptian food.**

[![CI](https://github.com/MostafaHamdy3/Wazna/actions/workflows/ci.yml/badge.svg)](https://github.com/MostafaHamdy3/Wazna/actions/workflows/ci.yml)

</div>

Enter your body data and Wazna works out your daily calories, protein, carbs, fat and water. Log what you eat from a built-in food list, or search online for anything that isn't there. Your data stays encrypted on your phone: no account, no ads, no tracking.

## Download

**[Download Wazna 1.0.2 for Android (APK, 72 MB)](https://github.com/MostafaHamdy3/Wazna/releases/download/v1.0.2/Wazna-1.0.2.apk)**

Needs Android 7.0 or later. Open the file on your phone and, if Android asks, allow installs from your browser or file manager. There is no iOS download.

## Demo video

https://github.com/user-attachments/assets/ff6ba447-db54-4525-9896-3fa6fba08344

## Screenshots

### Onboarding

|                                                   About you                                                    |                                                   Height and weight                                                    |                                                Activity level                                                 |
| :------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------: |
| <img src=".github/screenshots/onboarding-basics.png" alt="Onboarding step 1: name, sex and age" width="240" /> | <img src=".github/screenshots/onboarding-body.png" alt="Onboarding step 2: height, weight and live BMI" width="240" /> | <img src=".github/screenshots/onboarding-activity.png" alt="Onboarding step 3: activity level" width="240" /> |

|                                                             Goal                                                             |                                                          Your daily targets                                                          |
| :--------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------: |
| <img src=".github/screenshots/onboarding-goal.png" alt="Onboarding step 4: goal and a summary of the answers" width="240" /> | <img src=".github/screenshots/onboarding-results.png" alt="Results screen with daily calories, macros, water and BMI" width="240" /> |

<details>
<summary>How the targets are calculated (full page)</summary>

<img src=".github/screenshots/onboarding-results-details.png" alt="Results screen with every calculation step expanded" width="240" />

</details>

### Main screens

|                                                    Today                                                    |                                                Foods                                                |                                         Food details                                          |
| :---------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------: |
| <img src=".github/screenshots/today.png" alt="Today screen with the remaining calories ring" width="240" /> | <img src=".github/screenshots/foods.png" alt="Foods list with search and categories" width="240" /> | <img src=".github/screenshots/food-details.png" alt="Food details for koshary" width="240" /> |

|                                           Suggestions                                           |                                               Reports                                               |                                             Online search                                              |
| :---------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------: |
| <img src=".github/screenshots/suggestions.png" alt="Meal suggestions for dinner" width="240" /> | <img src=".github/screenshots/reports.png" alt="Weekly report with a calories chart" width="240" /> | <img src=".github/screenshots/online-search.png" alt="Online search results for quinoa" width="240" /> |

|                                          Dark mode                                           |                                              Dark mode                                              |                                      English (LTR)                                       |
| :------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: |
| <img src=".github/screenshots/today-dark.png" alt="Today screen in dark mode" width="240" /> | <img src=".github/screenshots/food-details-dark.png" alt="Food details in dark mode" width="240" /> | <img src=".github/screenshots/today-en.png" alt="Today screen in English" width="240" /> |

## Features

- **Daily targets** for calories, protein, carbs, fat and water, based on your body data, activity and goal.
- **Food log** by meal (breakfast, lunch, dinner, snack), with a remaining-calories ring and macro bars.
- **111 built-in foods**, with Arabic-aware search, categories and favorites. You can add your own foods too.
- **Online search** in USDA FoodData Central and Open Food Facts.
- **Meal suggestions** that fit what's left of your day.
- **Water and weight tracking**, with a weight chart and history.
- **Weekly and monthly reports.**
- **Export** to CSV or JSON, and **restore** from a JSON backup.
- **Arabic (RTL) and English**, with light and dark themes.

Everything except online search works offline.

## Privacy and security

- The database (SQLCipher) and settings (MMKV) are encrypted. The key is kept in the device's secure storage.
- Online search sends only the search text, never your profile or logs.
- Exported files are **not** encrypted, so keep them somewhere safe.

## Getting started

Wazna uses native modules, so it needs a **development build**. It doesn't run in Expo Go.

**You need:** Node.js 22.13+ or 24.3+, and Android Studio with an emulator or a connected device. iOS builds need a Mac with Xcode.

```bash
git clone https://github.com/MostafaHamdy3/Wazna.git
cd Wazna
npm install
cp .env.example .env
npx expo run:android   # or: npx expo run:ios
```

Once the app is installed, `npm start` is enough for day-to-day work.

### Environment variables

| Variable                     | Purpose                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `EXPO_PUBLIC_USDA_API_KEY`   | USDA search. `DEMO_KEY` works for a quick try; get a [free key](https://fdc.nal.usda.gov/api-key-signup.html) for regular use. |
| `EXPO_PUBLIC_OFF_USER_AGENT` | Identifies the app to Open Food Facts. Put your own contact email in it.                                                       |

These values are bundled into the app, so don't put secrets in them.

## Tech stack

| Area      | Tools                                                  |
| --------- | ------------------------------------------------------ |
| App       | Expo SDK 58, React Native, TypeScript, Expo Router     |
| UI        | Uniwind (Tailwind CSS v4), Reanimated, Lucide icons    |
| Data      | expo-sqlite (SQLCipher), MMKV, TanStack Query, Zustand |
| Forms     | React Hook Form, Zod                                   |
| Languages | i18next                                                |
| Tests     | Jest, React Native Testing Library, Maestro            |

## Project structure

```
src/
  app/        Expo Router routes (thin files that render feature screens)
  features/   One folder per feature, each with a public index.ts
  domain/     Pure TypeScript nutrition rules: targets, scaling, suggestions
  shared/     UI kit, icons, database, storage, i18n, helpers
  data/       Built-in foods list
.maestro/     End-to-end flows
```

Features import each other only through their `index.ts`, and `domain` has no React or storage code. ESLint enforces both.

## Scripts

| Command                  | What it does             |
| ------------------------ | ------------------------ |
| `npm start`              | Start the dev server     |
| `npm test`               | Unit and component tests |
| `npm run typecheck`      | TypeScript check         |
| `npm run lint`           | ESLint                   |
| `npm run format`         | Format with Prettier     |
| `maestro test .maestro/` | End-to-end flows         |

> **Warning:** the Maestro flows clear the app's data on the device they run on. Use an emulator without real data.

## Disclaimer

The numbers in Wazna are estimates for general awareness. They don't replace advice from a doctor or dietitian. If you have a health condition or are pregnant, talk to a specialist.

## Credits

Online food data comes from [USDA FoodData Central](https://fdc.nal.usda.gov/) and [Open Food Facts](https://world.openfoodfacts.org/).

## License

Copyright (c) 2026 Mostafa Hamdy. All rights reserved.

This code is shared for viewing only. You may not copy, modify, distribute or use it, in whole or in part, without written permission from the author.
