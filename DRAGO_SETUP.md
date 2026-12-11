# DRAGO Custom Rods – React Native CLI

This is the DRAGO app project, customized from the uploaded React Native CLI starter.

## Run
1. `npm install`
2. `npx pod-install` (iOS, on macOS)
3. `npm start`
4. In another terminal: `npm run android` or `npm run ios`

## Included
- React Navigation native stack + bottom tabs
- Splash/onboarding entry flow, login and registration screens
- Home, shop, categories, product details, wishlist, cart and account screens
- Supplied image assets copied into `src/assets`
- Centralized DRAGO color and typography tokens
- Ionicons through `react-native-vector-icons`

## Icon fonts

The app uses Ionicons and Feather from `react-native-vector-icons`. Register the
package fonts with the native projects by running:

```sh
npx react-native-asset
```

Rebuild the Android or iOS app after linking the fonts. Native modules are
autolinked by React Native CLI; rerun `npx pod-install` on macOS if using CocoaPods.

## Important implementation notes
- Checkout is currently a UI placeholder. A real payment flow requires backend/API credentials and a selected payment provider.
- Login and registration currently navigate through the UI only; authentication is not connected.
- The image archive contains a limited number of product/category images, so some rod cards reuse the supplied rod photo until product-specific images are added.
- Inter font files were not present in the uploaded archives. Add the Inter `.ttf` files under `src/assets/font/`, then link assets and rebuild.
- React Native CLI uses native `StyleSheet` styling. `.module.scss` is a web/CSS Modules convention and cannot directly style native React Native views. The project keeps native styling compatible with CLI rather than adding a nonfunctional SCSS layer.
