# Auréa Fashion — React Native App

A production-ready fashion e-commerce mobile app built with React Native (TypeScript).  
Targets Android (Play Store) and iOS (App Store).

---

## Project Structure

```
AureaFashion/
├── index.js                        # App entry point
├── App.tsx                         # Root component (wraps StoreProvider)
├── app.json                        # App name config
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── babel.config.js                 # Babel config
├── android/                        # Android native project
│   ├── app/
│   │   ├── build.gradle
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── java/com/aureafashion/
│   │       │   ├── MainActivity.kt
│   │       │   └── MainApplication.kt
│   │       └── res/values/
│   │           ├── strings.xml
│   │           └── styles.xml
│   ├── build.gradle
│   ├── settings.gradle
│   └── gradle.properties
└── src/
    ├── data/
    │   └── products.ts             # Product catalogue (8 items)
    ├── utils/
    │   ├── store.ts                # Global state via React Context + AsyncStorage
    │   └── theme.ts                # Colors, spacing, shadows, border radii
    ├── components/
    │   └── ProductCard.tsx         # Reusable product card (grid)
    ├── navigation/
    │   └── AppNavigator.tsx        # Bottom tabs + stack navigator
    └── screens/
        ├── HomeScreen.tsx          # Hero, categories, product grid
        ├── SearchScreen.tsx        # Search + filter
        ├── ProductDetailScreen.tsx # Full product page, size/colour picker
        ├── CartScreen.tsx          # Cart items, qty controls, summary
        ├── CheckoutScreen.tsx      # Address form + demo payment
        ├── OrderConfirmScreen.tsx  # Order confirmation
        ├── WishlistScreen.tsx      # Saved items
        └── ProfileScreen.tsx       # User profile + menu
```

---

## Features

| Feature | Details |
|---|---|
| Product catalogue | 8 products across 5 categories |
| Category filtering | All / Tops / Dresses / Bottoms / Outerwear / Accessories |
| Search | Live full-text search with category filter chips |
| Product detail | Size picker, colour picker, rating, description, delivery info |
| Cart | Add/remove items, quantity controls, free shipping threshold |
| Wishlist | Save/unsave products, persisted across sessions |
| Checkout | Address form, 4 payment methods (demo — no real charge) |
| Order confirmation | Order number, summary, estimated delivery |
| Persistence | Cart + wishlist saved to device via AsyncStorage |
| Profile | Stats (bag, saved, orders), loyalty points, settings menu |

---

## Quick Start (Development)

### Prerequisites

- Node.js 18+
- JDK 17 (for Android builds)
- Android Studio with SDK 34 + emulator or physical device
- React Native CLI: `npm install -g react-native-cli`

```bash
# 1. Install dependencies
cd AureaFashion
npm install

# 2. Start Metro bundler
npx react-native start

# 3. Run on Android (separate terminal)
npx react-native run-android
```

---

## Building a Release APK / AAB for Play Store

### Step 1 — Generate a signing keystore

```bash
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore android/app/aurea-release-key.keystore \
  -alias aurea-key-alias \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Enter and remember your passwords when prompted.

### Step 2 — Add signing config to gradle.properties

Open `android/gradle.properties` and append:

```
MYAPP_UPLOAD_STORE_FILE=aurea-release-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=aurea-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=YOUR_STORE_PASSWORD
MYAPP_UPLOAD_KEY_PASSWORD=YOUR_KEY_PASSWORD
```

> ⚠️ Never commit `gradle.properties` with real passwords to version control.  
> Add it to `.gitignore`.

### Step 3 — Build the JS bundle

```bash
mkdir -p android/app/src/main/assets
npx react-native bundle \
  --platform android \
  --dev false \
  --entry-file index.js \
  --bundle-output android/app/src/main/assets/index.android.bundle \
  --assets-dest android/app/src/main/res
```

### Step 4 — Build release AAB (recommended for Play Store)

```bash
cd android
./gradlew bundleRelease
```

Output: `android/app/build/outputs/bundle/release/app-release.aab`

### Step 4b — Build release APK (for direct install / testing)

```bash
cd android
./gradlew assembleRelease
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

---

## Uploading to Google Play Store

1. Go to [Google Play Console](https://play.google.com/console)
2. Create a new app → "Auréa Fashion" → Category: Shopping
3. Complete the store listing:
   - **App name:** Auréa
   - **Short description:** Effortless fashion, delivered.
   - **Category:** Shopping
   - Add screenshots (5 minimum)
   - Add a feature graphic (1024×500 px)
4. Go to **Release → Production → Create new release**
5. Upload the `.aab` file
6. Fill in release notes
7. Submit for review

Play Store review typically takes 1–3 days for new apps.

---

## Customisation Guide

### Adding real products
Edit `src/data/products.ts` — replace emoji with `<Image>` components pointing to real URLs or bundled assets.

### Adding real payments
Replace the demo checkout in `CheckoutScreen.tsx` with:
- **Razorpay** (India): `npm install react-native-razorpay`
- **Stripe**: `npm install @stripe/stripe-react-native`
- **PayU**: `npm install react-native-payu-payment`

### Adding a backend
Replace `AsyncStorage` in `src/utils/store.ts` with API calls to your backend (Node.js / Django / Firebase).

### Changing the app icon
Replace files in `android/app/src/main/res/mipmap-*/` with your own icons.  
Use [Android Asset Studio](https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html) to generate all sizes.

### Changing the splash screen
Install `react-native-splash-screen` and follow its Android setup guide.

---

## Dependencies

| Package | Purpose |
|---|---|
| `react-native` 0.73 | Core framework |
| `@react-navigation/native` | Navigation container |
| `@react-navigation/bottom-tabs` | Bottom tab bar |
| `@react-navigation/native-stack` | Stack screens |
| `react-native-screens` | Native screen optimisation |
| `react-native-safe-area-context` | Safe area insets |
| `@react-native-async-storage/async-storage` | Cart + wishlist persistence |

---

## Demo Payment Note

This app ships with a **demo payment flow** — no real money is charged.  
The checkout form accepts any input; pressing "Place Order" generates a fake order number.  
To enable real payments, integrate a payment gateway as described above.

---

## License

MIT — free to use and modify for commercial projects.
