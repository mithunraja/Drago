import React from 'react';
import {TouchableOpacity,Text,StyleSheet} from 'react-native';
import {COLORS} from '../theme/colors';
export default function PrimaryButton({title,onPress,style}) {
 return <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[s.button,style]}><Text style={s.text}>{title}</Text></TouchableOpacity>;
}
const s=StyleSheet.create({button:{backgroundColor:COLORS.orange,borderRadius:28,minHeight:54,alignItems:'center',justifyContent:'center',paddingHorizontal:20},text:{color:'#fff',fontSize:18,fontWeight:'700'}});
