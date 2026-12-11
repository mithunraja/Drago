import React from 'react';
import {TouchableOpacity,Text} from 'react-native';
import styles from './PrimaryButton.style';
export default function PrimaryButton({title,onPress,style}) {
 return <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.button,style]}><Text style={styles.text}>{title}</Text></TouchableOpacity>;
}
