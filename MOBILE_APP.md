> **PANORAFUS.AI** — The Pivotal Head of the Global Network

# 📱 PANORAFUS.AI Mobile App — Google Play & Apple App Store

PANORAFUS.AI ships a Progressive Web App (PWA) under `public/` and a Capacitor wrapper (`capacitor.config.json`) configured for Android (Google Play) and iOS (Apple App Store) distribution.

---

## 1. App Identity

- **App Name:** PANORAFUS.AI
- **Bundle / Application ID:** `com.seasonedchristianministrychurch.panorafus`
- **Web Bundle Directory:** `public/` (`index.html`, `manifest.webmanifest`, `sw.js`, `icons/icon.svg`)
- **PWA Entry Route:** `/app` (when running `npm start`)
- **Access Model:** Open public access (no login required for reading, institution search, AI Q&A, membership catalog, or syndication feeds)

---

## 2. Install as a Progressive Web App (Immediate)

1. Start the platform server (`npm start`) or deploy `public/` over HTTPS.
2. Open `/app` in Chrome, Edge, or Safari on Android/iOS.
3. Choose **Install App** / **Add to Home Screen**.

---

## 3. Build for Google Play & Apple App Store (Capacitor)

Install Capacitor dependencies locally when preparing native builds:

```bash
npm install --save-dev @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run platform:generate
```

### Android (Google Play Console `.aab`)

```bash
npx cap add android
npm run mobile:sync
npx cap open android
```

In Android Studio: **Build → Generate Signed Bundle / APK → Android App Bundle (`.aab`)**, then upload to Google Play Console.

### iOS (App Store Connect `.ipa`)

```bash
npx cap add ios
npm run mobile:sync
npx cap open ios
```

In Xcode (macOS): select your Team signing certificate, **Product → Archive**, and upload to App Store Connect.

---

## 4. Store Verification, Privacy Policy & Deep Links

Both **Google Play Console** and **Apple App Store Connect** require verified domain links and a public privacy policy:

- **Privacy Policy:** `/privacy` (`public/privacy.html`)
- **Google Play App Links:** `/.well-known/assetlinks.json` (`public/.well-known/assetlinks.json`) — replace `REPLACE_WITH_GOOGLE_PLAY_APP_SIGNING_SHA256_FINGERPRINT` with your Play App Signing SHA-256 fingerprint.
- **Apple Universal Links:** `/.well-known/apple-app-site-association` (`public/.well-known/apple-app-site-association`) — replace `TEAM_ID` with your Apple Developer Team ID.

---

## 5. Firebase / FlutterFire Integration (`firebase/flutterfire`)

For native Flutter mobile builds using [FlutterFire](https://github.com/firebase/flutterfire) (`firebase_core`, `firebase_messaging`, `firebase_analytics`):

```bash
dart pub global activate flutterfire_cli
flutterfire configure \
  --project=panorafus-ai \
  --android-package-name=com.seasonedchristianministrychurch.panorafus \
  --ios-bundle-id=com.seasonedchristianministrychurch.panorafus
```

- **Android:** Place the generated `google-services.json` in `android/app/` (never commit private keys/secrets).
- **iOS:** Place `GoogleService-Info.plist` in `ios/Runner/` and enable Push Notifications + Associated Domains (`applinks:www.seasonedchristianministrychurch.com`) in Xcode.

---

**Selina** — *Website Manager, PANORAFUS.AI / Seasoned Christian Ministry Church*  
🌐 [www.seasonedchristianministrychurch.com](https://www.seasonedchristianministrychurch.com)
