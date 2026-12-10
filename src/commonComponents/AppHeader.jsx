import React from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../theme/colors';

export default function AppHeader({title, onBack, rightIcon, onRight}) {
 return <View style={s.wrap}>
   {onBack ? <TouchableOpacity onPress={onBack} style={s.side}><Icon name="chevron-back" size={30} color="#fff"/></TouchableOpacity> : <View style={s.side}/>}
   <Text style={s.title}>{title}</Text>
   {rightIcon ? <TouchableOpacity onPress={onRight} style={s.side}><Icon name={rightIcon} size={25} color="#fff"/></TouchableOpacity> : <View style={s.side}/>}
 </View>;
}
const s=StyleSheet.create({wrap:{height:58,backgroundColor:COLORS.navy,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:12},side:{width:42,alignItems:'center'},title:{color:'#fff',fontSize:21,fontWeight:'700'}});
