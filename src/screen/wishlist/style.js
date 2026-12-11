import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},row:{margin:12,padding:12,borderWidth:1,borderColor:COLORS.border,borderRadius:18,flexDirection:'row',alignItems:'center',gap:14},image:{width:105,height:105,borderRadius:12,backgroundColor:'#EEF3F8'},name:{fontSize:16,fontWeight:'700',color:COLORS.ink},price:{fontSize:20,fontWeight:'800',color:COLORS.orange,marginTop:8},heart:{fontSize:28,color:COLORS.orange},flexOne: { flex: 1 }});

export default styles;
