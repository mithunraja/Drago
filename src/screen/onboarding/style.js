import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../theme/colors';
const { height } = Dimensions.get('window');

const styles = StyleSheet.create({container:{flex:1,backgroundColor:'#fff'},image:{height:height*.53,backgroundColor:'#DCEFFA'},skip:{position:'absolute',right:24,top:45},skipText:{fontSize:16,color:COLORS.navy,fontWeight:'700'},content:{flex:1,paddingHorizontal:28,paddingTop:26,alignItems:'center',justifyContent:'space-around'},heading:{fontSize:30,fontWeight:'800',color:COLORS.navy,textAlign:'center'},body:{fontSize:16,lineHeight:24,color:COLORS.ink,textAlign:'center'},dots:{flexDirection:'row',gap:10},dot:{width:10,height:10,borderRadius:10,backgroundColor:'#D3DCE2'},activeDot:{width:24,backgroundColor:COLORS.cyan}});

export default styles;
