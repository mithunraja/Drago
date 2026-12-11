import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff' },
  profile: { backgroundColor: COLORS.navy, padding: 22, alignItems: 'center' },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 50,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: { fontSize: 23, fontWeight: '800', color: '#fff', marginTop: 12 },
  email: { fontSize: 15, color: '#E3F2FC', marginTop: 4 },
  menu: {
    margin: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    paddingHorizontal: 14,
  },
  row: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF1',
    gap: 18,
  },
  label: { flex: 1, fontSize: 17, fontWeight: '700', color: COLORS.ink },
  logoutLabel: { color: COLORS.red },
});

export default styles;
