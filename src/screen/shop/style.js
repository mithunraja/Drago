import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({page:{flex:1,backgroundColor:'#F8FAFC'},filters:{flexDirection:'row',justifyContent:'space-around',paddingVertical:16},filter:{borderWidth:1,borderColor:COLORS.border,borderRadius:24,paddingVertical:9,paddingHorizontal:16,color:COLORS.ink,fontWeight:'600'},selected:{backgroundColor:COLORS.navy,color:'#fff',borderColor:COLORS.navy},list:{paddingHorizontal:14,paddingBottom:20},card:{flex:1,backgroundColor:'#fff',borderRadius:18,padding:10,marginBottom:12,elevation:2},image:{width:'100%',height:145,borderRadius:12,backgroundColor:'#EEF3F8'},heart:{position:'absolute',right:16,top:16,backgroundColor:'#fff',borderRadius:22,padding:7},name:{fontSize:15,fontWeight:'700',color:COLORS.ink,marginTop:10,minHeight:42},price:{fontSize:20,fontWeight:'800',color:'#111',marginTop:4},columnWrapper: { gap: 12 }});

export default styles;
