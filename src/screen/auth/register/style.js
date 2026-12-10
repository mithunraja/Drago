import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

const styles = StyleSheet.create({page:{flexGrow:1,justifyContent:'center',padding:26,backgroundColor:'#fff'},brand:{fontSize:42,fontWeight:'900',color:COLORS.blue,textAlign:'center',marginBottom:26},title:{fontSize:30,fontWeight:'800',color:COLORS.navy,textAlign:'center'},sub:{fontSize:16,color:COLORS.muted,textAlign:'center',marginBottom:24},input:{height:54,borderWidth:1,borderColor:COLORS.border,borderRadius:18,paddingHorizontal:16,marginBottom:12,fontSize:16},terms:{color:COLORS.muted,marginVertical:18},bottom:{textAlign:'center',marginTop:24,color:COLORS.muted},inlineLink: { color: COLORS.blue, fontWeight: '700' }});

export default styles;
