import React from 'react';
import {View,Text,TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './AppHeader.style';

export default function AppHeader({title, onBack, rightIcon, onRight}) {
 return <View style={styles.wrap}>
   {onBack ? <TouchableOpacity onPress={onBack} style={styles.side}><Icon name="chevron-back" size={30} color="#fff"/></TouchableOpacity> : <View style={styles.side}/>}
   <Text style={styles.title}>{title}</Text>
   {rightIcon ? <TouchableOpacity onPress={onRight} style={styles.side}><Icon name={rightIcon} size={25} color="#fff"/></TouchableOpacity> : <View style={styles.side}/>}
 </View>;
}
