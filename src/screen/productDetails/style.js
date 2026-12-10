import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},image:{width:'100%',height:300,resizeMode:'contain',backgroundColor:'#EDF3F8'},body:{padding:22},name:{fontSize:27,fontWeight:'800',color:COLORS.ink},price:{fontSize:29,fontWeight:'800',color:'#111',marginTop:6},rating:{color:'#F2B500',fontSize:18,marginTop:12},review:{color:COLORS.ink,fontSize:14},desc:{fontSize:16,lineHeight:24,color:COLORS.ink,marginTop:16},label:{fontSize:18,fontWeight:'800',color:COLORS.ink,marginTop:22,marginBottom:10},sizes:{flexDirection:'row',justifyContent:'space-between'},size:{borderWidth:1,borderColor:COLORS.border,borderRadius:18,padding:12,color:COLORS.ink},active:{backgroundColor:COLORS.navy,color:'#fff'},qty:{flexDirection:'row',alignItems:'center',gap:18,marginVertical:22},qtyText:{fontSize:20,fontWeight:'700'}});

export default styles;
