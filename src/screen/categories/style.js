import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},list:{padding:16},card:{flex:1,backgroundColor:'#F0F5FA',borderRadius:20,overflow:'hidden',marginBottom:14},image:{width:'100%',height:145,resizeMode:'cover'},name:{fontSize:17,fontWeight:'800',textAlign:'center',color:COLORS.ink,padding:12},columnWrapper: { gap: 14 }});

export default styles;
