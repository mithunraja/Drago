# DRAGO src structure

- `screen/<screen-name>/index.jsx` contains each screen component.
- `screen/<screen-name>/style.module.scss` contains the screen's SCSS design stylesheet.
- `assets/images/` uses the latest image archive supplied with the request.
- `commonComponents/`, `data/`, `navigation/`, and `theme/` remain shared application modules.

**React Native CLI note:** React Native does not natively understand CSS Modules / `.module.scss` files. The existing screen components continue to use React Native `StyleSheet` declarations in `index.jsx` so the app remains runnable. The SCSS files are provided in the exact folder/file convention requested, but require a custom transformer and a CSS-Modules-to-native-style adapter before they can be imported at runtime.

## Startup flow

The app now starts at `screen/splash/index.jsx`. After a short 2.2-second display,
the splash screen replaces itself with the `Main` route (the Home tab). Onboarding,
Login, and Register remain in the navigator and their screen files/assets are kept
intact for enabling those flows in a future feature update.


## Home screen category SVGs and navigation drawer

- The Home screen category row now renders the four supplied SVG illustrations from `assets/images/home/icons/`.
- The top-left menu button opens an animated side drawer with Home, Shop, Categories, Wishlist, My Account, and Shopping Cart links.
- The drawer can be dismissed using its close button or by tapping the dark backdrop.
- The SVGs are rendered with `react-native-svg`. Install the dependency in the app project if it is not already present:

```bash
npm install react-native-svg
```

For iOS, run `npx pod-install` after installing the dependency. Then rebuild the native app.
