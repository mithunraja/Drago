import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},row:{margin:16,padding:14,borderRadius:20,elevation:2,flexDirection:'row',gap:14},image:{width:120,height:140,resizeMode:'contain',backgroundColor:'#EEF3F8',borderRadius:14},name:{fontSize:19,fontWeight:'800',color:COLORS.ink},price:{fontSize:22,fontWeight:'800',marginTop:6},qty:{fontSize:15,color:COLORS.muted,marginTop:12},summary:{margin:16,padding:18,backgroundColor:'#EEF4FA',borderRadius:18},line:{fontSize:17,color:COLORS.ink,marginBottom:10,flexDirection:'row'},divider:{height:1,backgroundColor:COLORS.border,marginVertical:8},total:{fontSize:22,fontWeight:'900',color:COLORS.ink},bottom:{padding:18,marginTop:'auto'},flexOne: { flex: 1 }});

export default styles;
