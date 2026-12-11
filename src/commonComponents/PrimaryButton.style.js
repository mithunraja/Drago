import { StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

const styles = StyleSheet.create({
  button: { backgroundColor: COLORS.orange, borderRadius: 28, minHeight: 54, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  text: { color: '#fff', fontSize: 18, fontWeight: '700' },
});

export default styles;
