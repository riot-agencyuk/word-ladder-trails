# Word Ladder Trails: app release guide

A daily word ladder game, packaged for the **Apple App Store** and **Google Play** with [Capacitor](https://capacitorjs.com) 9.
The game is one HTML file. Capacitor wraps it in a native iOS and Android app, and the
[cordova-plugin-purchase](https://github.com/j3k0/cordova-plugin-purchase) plugin handles in-app purchases through Apple and Google.

## What's in here

| Path | What it is |
|---|---|
| `src/game.html` | The game source (template). Edit this. |
| `src/data.json` | Word list (2,385 words) and 360 daily trails. |
| `scripts/build.mjs` | Builds `www/index.html`: inlines the data, swaps Google Fonts for the bundled font, adds native storage backup. |
| `www/` | Built web app that goes inside the native apps, plus `privacy.html` and `terms.html`. |
| `ios/`, `android/` | Native projects (Xcode / Android Studio). |
| `resources/` | Source icon and splash images. `npm run icons` regenerates every size. |
| `store/` | Store listing text, in-app product list, privacy answers, review notes, screenshots. |

## How purchases work

- **On a phone** (inside the native app) every Buy button goes through Apple or Google. Prices shown in the app come from the store, in the player's currency.
- **In a browser** the game runs in *test mode*: purchases are simulated, nothing is charged, and a note says so. Useful for trying flows quickly.
- What each purchase unlocks:
  - **Trail Pass** (subscription, yearly or monthly, 7-day free trial): archive, random and themed practice, all 6 packs, unlimited hints.
  - **Theme packs** (one-time): that pack's 40 trails. **All 6 packs** bundle unlocks them all.
  - **Hint packs** (consumable): 5, 15 or 50 hints. New players start with 3 free hints.
- Free for everyone: the daily trail, the tutorial, one sample trail per pack.
- Restore purchases: on the Trail Pass and Theme packs screens.

## One-time setup

You need a Mac with Xcode for iOS, and Android Studio for Android. Node.js 24 or newer.

```bash
npm install
```

1. **Pick your app ID.** It's `com.wordladdertrails.app` in `capacitor.config.json`, the Xcode project and `android/app/build.gradle`. If you want a different one, change it in all three before you create the store listings; it can't change after release.
2. **Replace `YOUR-SUPPORT-EMAIL`** in `www/privacy.html` and `www/terms.html`.
3. **Put the privacy policy and terms on a public web page.** Both stores ask for a privacy policy URL. GitHub Pages works: publish `www/privacy.html` and `www/terms.html`.
4. **Accounts:** Apple Developer Program (US$99/year) and a Google Play developer account (US$25 once). In both, sign the paid-apps agreement and fill in tax and banking, or in-app purchases won't load.

## Create the in-app products

Use exactly these product IDs (they're in the code). Full list with descriptions: `store/in-app-products.md`.

| ID | Type | Suggested price |
|---|---|---|
| `wlt_pass_yearly` | Auto-renewable subscription, group `Trail Pass`, 7-day free trial | $19.99 |
| `wlt_pass_monthly` | Auto-renewable subscription, same group, 7-day free trial | $2.99 |
| `wlt_hints_5` / `wlt_hints_15` / `wlt_hints_50` | Consumable | $0.99 / $1.99 / $4.99 |
| `wlt_pack_holidays`, `wlt_pack_space`, `wlt_pack_football`, `wlt_pack_halloween`, `wlt_pack_garden`, `wlt_pack_travel` | Non-consumable | $1.99 each |
| `wlt_packs_all` | Non-consumable | $7.99 |

On Google Play, create each subscription with one base plan (yearly or monthly) and a free-trial offer.

## Build and release

```bash
npm run build && npx cap sync
```

**iOS**
```bash
npx cap open ios
```
In Xcode: select the *App* target, set your Team under *Signing & Capabilities*, add the **In-App Purchase** capability, then *Product > Archive* and upload to App Store Connect. Test purchases with a Sandbox account (App Store Connect > Users and Access > Sandbox) or a StoreKit configuration file.

**Android**
```bash
npx cap open android
```
In Android Studio: *Build > Generate Signed App Bundle*, create an upload key (keep it safe and backed up), and upload the `.aab` to a Play Console **Internal testing** track first. Purchases only work in a build installed from Play (internal testing is fine), with your account added as a license tester.

## Changing the game

Edit `src/game.html`, then `npm run build && npx cap sync`. Bump the version each release: `versionCode`/`versionName` in `android/app/build.gradle`, and *Version*/*Build* in Xcode.

Keep `UNLOCK=false` in `src/game.html`. The build stops if it's `true`.

## Not done yet (worth doing before or soon after launch)

- **Receipt validation on a server.** Purchases are checked on the device only. That's normal for a small game, but a server-side validator (the plugin supports [iaptic](https://www.iaptic.com) or your own) stops piracy and tracks subscription status more reliably.
- **Hint balance isn't synced** between devices (it's stored on the device, and the terms say so).
- **The app hasn't been compiled here.** Run it on a real iPhone and Android phone before you submit.
