# 🏃 Run Stupid — React Native Mobile App

A high-performance running social app for iOS and Android, built with **Expo** + **React Native**.

## ✅ What's Included

| Feature | Status |
|--------|--------|
| Activity Feed with Kudos | ✅ Complete |
| GPS Run Tracking (live distance + pace) | ✅ Complete |
| AI Coach Insights (Gemini) | ✅ Complete |
| Vaal Route Discovery (Gemini + Location) | ✅ Complete |
| Analytics / BI Dashboard (bar charts) | ✅ Complete |
| Clubs / Packs browser | ✅ Complete |
| Profile screen | ✅ Complete |
| Haptic feedback throughout | ✅ Complete |
| iOS safe area handling | ✅ Complete |
| Dark theme with purple/neon branding | ✅ Complete |

---

## 🚀 Setup & Running

### Prerequisites
- **Node.js** 18+  
- **Expo CLI**: `npm install -g expo-cli`
- **EAS CLI** (for builds): `npm install -g eas-cli`
- iOS: Xcode + iOS Simulator  
- Android: Android Studio + AVD

### 1. Install dependencies
```bash
cd run-stupid-rn
npm install
```

### 2. Add your Gemini API key
Edit `.env`:
```
EXPO_PUBLIC_GEMINI_API_KEY=your_actual_key_here
```
Get a free key at: https://aistudio.google.com/app/apikey

> **Note:** The app works without an API key — it will show fallback AI text.

### 3. Start the dev server
```bash
npm start
```

Then press:
- `i` → open iOS Simulator
- `a` → open Android Emulator
- Scan QR → open in **Expo Go** on your phone

---

## 📱 Building for Distribution

### Using EAS Build (Recommended)
```bash
# Login to Expo
eas login

# Configure project (first time only)
eas build:configure

# Build iOS TestFlight / App Store
eas build --platform ios --profile production

# Build Android APK / Play Store
eas build --platform android --profile production
```

### Local Builds
```bash
# iOS (requires Mac + Xcode)
npx expo run:ios

# Android (requires Android Studio)
npx expo run:android
```

---

## 📁 Project Structure

```
run-stupid-rn/
├── App.tsx                      # Root component + tab navigation
├── app.json                     # Expo config (permissions, bundle IDs)
├── eas.json                     # EAS build profiles
├── src/
│   ├── components/
│   │   ├── ActivityCard.tsx     # Social feed card
│   │   └── RecordOverlay.tsx    # Full-screen GPS tracking modal
│   ├── screens/
│   │   ├── FeedScreen.tsx       # Home feed + AI Intel
│   │   ├── ClubsScreen.tsx      # Vaal hub + clubs
│   │   ├── TrainingScreen.tsx   # Analytics + bar charts
│   │   └── ProfileScreen.tsx    # User profile
│   ├── services/
│   │   └── geminiService.ts     # Gemini AI integration
│   ├── constants/
│   │   ├── theme.ts             # Colors, fonts, spacing
│   │   └── mockData.ts          # Mock activities, clubs
│   └── types/
│       └── index.ts             # TypeScript types
```

---

## 🔑 Key Permissions

| Permission | Platform | Purpose |
|-----------|----------|---------|
| `ACCESS_FINE_LOCATION` | Android | GPS run tracking |
| `NSLocationWhenInUseUsageDescription` | iOS | GPS run tracking |
| `VIBRATE` | Android | Haptic feedback |
| `CAMERA` | Both | Activity photos (future) |

---

## 🔧 Extending the App

### Adding Real Maps
Replace the static map image in `RecordOverlay.tsx` with:
```bash
npm install react-native-maps
```
Then use `<MapView>` from `react-native-maps`.

### Connecting Real Data
The app is structured to easily swap mock data:
- Replace `INITIAL_FEED` in `mockData.ts` with your API calls
- Add a backend API in `src/services/api.ts`

### Strava Integration
Add OAuth flow in `src/services/stravaService.ts` using Expo's `expo-auth-session`.

---

## 🎨 Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `stupidPurple` | `#A800FF` | Primary action, active states |
| `stupidNeon` | `#CCFF00` | Accents, data highlights |
| `stupidBlack` | `#0a0a0a` | Background |
| `stupidCard` | `#121212` | Card backgrounds |
