# DRAGO src structure

- `screen/<screen-name>/index.jsx` contains each screen component.
- `screen/<screen-name>/style.module.scss` contains the screen's SCSS design stylesheet.
- `assets/images/` uses the latest image archive supplied with the request.
- `commonComponents/`, `data/`, `navigation/`, and `theme/` remain shared application modules.

**React Native CLI note:** React Native does not natively understand CSS Modules / `.module.scss` files. The existing screen components continue to use React Native `StyleSheet` declarations in `index.jsx` so the app remains runnable. The SCSS files are provided in the exact folder/file convention requested, but require a custom transformer and a CSS-Modules-to-native-style adapter before they can be imported at runtime.
