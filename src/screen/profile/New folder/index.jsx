import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppHeader from '../../commonComponents/AppHeader';
import { COLORS } from '../../theme/colors';
import styles from './style';
const rows = [
  ['receipt-outline', 'My Orders'],
  ['heart-outline', 'Wishlist'],
  ['person-outline', 'Account Details'],
  ['location-outline', 'Shipping Address'],
  ['card-outline', 'Payment Methods'],
  ['notifications-outline', 'Notifications'],
  ['help-circle-outline', 'Help & Support'],
];
export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.page}>
      <AppHeader title="My Account" />
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Icon name="person" size={42} color="#fff" />
        </View>
        <Text style={styles.name}>John Anderson</Text>
        <Text style={styles.email}>john.anderson@email.com</Text>
      </View>
      <View style={styles.menu}>
        {rows.map(([icon, label]) => (
          <TouchableOpacity key={label} style={styles.row}>
            <Icon name={icon} size={25} color={COLORS.navy} />
            <Text style={styles.label}>{label}</Text>
            <Icon name="chevron-forward" size={22} color={COLORS.navy} />
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('Login')}
        >
          <Icon name="log-out-outline" size={25} color={COLORS.red} />
          <Text style={[styles.label, styles.logoutLabel]}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
