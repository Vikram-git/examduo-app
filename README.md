# ExamDuo — React Native (Expo)

Android home-tab recreation of the ExamDuo Figma design, with in-app WebView enrollment and Wi‑Fi status pop-ups.

## Features

1. **Home tab UI** — Matches the Figma home screen (header, banner carousel, recommended courses, selections, floating tab bar). Other tabs are placeholders.
2. **Enroll → WebView** — Tapping **Enroll** on the banner or any course opens `https://examduo.ai/cat/practice` inside the app (not an external browser), with a back button to Home.
3. **Wi‑Fi pop-up** — When Wi‑Fi is turned on or off, an alert shows:
   - `Connected to Wi-Fi Network`
   - `Not Connected to Wi-Fi Network`

## Stack

- Expo (SDK 58) + React Native + TypeScript
- React Navigation (native stack + bottom tabs)
- `react-native-webview`
- `@react-native-community/netinfo`
- `expo-linear-gradient`, `@expo/vector-icons`

## Project structure

```
App.tsx
src/
  theme.ts
  data/courses.ts          # Hard-coded banners, courses, toppers
  hooks/useWifiPopup.ts
  components/              # Header, BannerCarousel, CourseCard, SelectionsCard
  screens/                 # Home, Practice (WebView), Placeholder
  navigation/RootNavigator.tsx
assets/                    # avatar, banner, course & topper images
```

## Run locally

```bash
npm install
npx expo start
```

Press `a` for Android emulator / device, or scan the QR code with Expo Go.

## Build Android APK

### Option A — EAS Build (recommended)

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

### Option B — Local release APK

```bash
npx expo prebuild -p android
cd android && ./gradlew assembleRelease
```

APK output: `android/app/build/outputs/apk/release/app-release.apk`

## Judging checklist

| Requirement              | Implementation                          |
|--------------------------|-----------------------------------------|
| Home UI ≈ Figma          | `src/screens/HomeScreen.tsx` + components |
| Enroll opens in WebView  | `PracticeScreen` via stack navigation   |
| Wi‑Fi on/off pop-up      | `useWifiPopup` + NetInfo listener       |
| Other tabs               | Placeholder screens                     |

## License

MIT
