import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';
import { COLORS } from '../../theme/colors';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const NAVY = '#04364D';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: NAVY,
  },
  page: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  profileBackground: {
    width: '100%',
    height: Math.min(300, SCREEN_HEIGHT * 0.36),
    backgroundColor: NAVY,
    overflow: 'hidden',
  },
  statusBarSpacer: {
    height: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44,
  },
  header: {
    height: 58,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    textAlign: 'center',
    includeFontPadding: false,
  },
  headerRightSpace: {
    width: 48,
    height: 48,
  },
  profile: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10,
  },
  avatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 27,
    lineHeight: 33,
    fontWeight: '800',
    marginTop: 8,
    includeFontPadding: false,
  },
  email: {
    color: '#FFFFFF',
    fontSize: 18,
    lineHeight: 24,
    marginTop: 1,
    includeFontPadding: false,
  },
  menu: {
    marginTop: 10,
    marginHorizontal: 10,
    paddingHorizontal: 28,
    paddingTop: 4,
    paddingBottom: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.2,
    borderColor: '#DCE8EF',
    borderRadius: 25,
    overflow: 'hidden',
  },
  row: {
    // minHeight: 51,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e1ebf1',
    columnGap: 22,
    paddingVertical: 14,
  },
  lastMenuRow: {
    borderBottomWidth: 0,
  },
  label: {
    flex: 1,
    color: '#10243A',
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '700',
    includeFontPadding: false,
  },
  notificationDot: {
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: '#EF2028',
    marginRight: -7,
  },
  logoutRow: {
    borderBottomWidth: 0,
    minHeight: 55,
  },
  logoutLabel: {
    color: '#EF2028',
  },
});

export default styles;
