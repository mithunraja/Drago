import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';

const styles = StyleSheet.create({page:{flex:1,backgroundColor:'#fff'},header:{height:64,backgroundColor:COLORS.navy,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:18},logo:{fontSize:24,color:'#24B7EA',fontWeight:'900'},logoSmall:{fontSize:9,color:'#fff',letterSpacing:1},hero:{height:520,justifyContent:'flex-end',backgroundColor:COLORS.navy},overlay:{backgroundColor:'rgba(0,35,59,.52)',padding:24,paddingBottom:30},heroTitle:{fontSize:29,fontWeight:'900',fontStyle:'italic',color:'#fff',textAlign:'center'},heroBody:{color:'#fff',fontSize:15,textAlign:'center',marginTop:12},sectionHead:{flexDirection:'row',justifyContent:'space-between',paddingHorizontal:20,paddingTop:24},sectionTitle:{fontSize:22,fontWeight:'800',color:COLORS.ink},see:{color:COLORS.blue,fontWeight:'700'},copy:{paddingHorizontal:20,paddingTop:8,color:COLORS.muted},heroImage: { borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }, shopButton: { alignSelf: 'center', minWidth: 180, marginTop: 20 }});

export default styles;
