import { StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

const styles = StyleSheet.create({
  wrap: { height: 58, backgroundColor: COLORS.navy, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12 },
  side: { width: 42, alignItems: 'center' },
  title: { color: '#fff', fontSize: 21, fontWeight: '700' },
});

export default styles;
