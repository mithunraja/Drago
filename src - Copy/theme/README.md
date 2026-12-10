# DRAGO design system

React Native CLI renders native views, not browser DOM. Native screen styling is therefore implemented with React Native `StyleSheet` objects. `.module.scss` files are not natively consumable by React Native without a web/CSS runtime; using them as the live styling layer would not produce native styles. Keep the visual tokens centralized in `colors.js` and `typography.js`.

Place Inter font files here when available:
- Inter-Regular.ttf
- Inter-Medium.ttf
- Inter-SemiBold.ttf
- Inter-Bold.ttf

Then run `npx react-native-asset` after installing the font asset tool and rebuild the native app.
