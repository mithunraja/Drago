import React from 'react';
import {View,Text,TextInput,StyleSheet,TouchableOpacity,ScrollView} from 'react-native';
import {COLORS} from '../../../theme/colors'; import PrimaryButton from '../../../commonComponents/PrimaryButton';
export default function LoginScreen({navigation}){
 return <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
  <Text style={s.brand}>DRAGO</Text><Text style={s.subBrand}>CUSTOM RODS</Text>
  <Text style={s.title}>Welcome Back</Text><Text style={s.subtitle}>Login to your account</Text>
  <TextInput placeholder="✉  Email Address" placeholderTextColor="#929BA5" style={s.input} keyboardType="email-address"/>
  <TextInput placeholder="♙  Password" placeholderTextColor="#929BA5" style={s.input} secureTextEntry/>
  <TouchableOpacity style={s.forgot}><Text style={s.link}>Forgot Password?</Text></TouchableOpacity>
  <PrimaryButton title="Log In" onPress={()=>navigation.replace('Main')}/>
  <Text style={s.or}>or continue with</Text>
  <TouchableOpacity style={s.social}><Text style={s.socialText}>Continue with Apple</Text></TouchableOpacity>
  <TouchableOpacity style={s.social}><Text style={s.socialText}>Continue with Google</Text></TouchableOpacity>
  <Text style={s.bottom}>Don't have an account? <Text style={s.link} onPress={()=>navigation.navigate('Register')}>Sign Up</Text></Text>
 </ScrollView>;
}
const s=StyleSheet.create({page:{flexGrow:1,backgroundColor:'#fff',padding:28,justifyContent:'center'},brand:{fontSize:48,fontWeight:'900',letterSpacing:2,color:'#087CC0',textAlign:'center'},subBrand:{fontSize:15,letterSpacing:4,color:'#7C8790',textAlign:'center',marginBottom:38},title:{fontSize:32,fontWeight:'800',color:COLORS.navy,textAlign:'center'},subtitle:{fontSize:17,color:COLORS.muted,textAlign:'center',marginBottom:28},input:{height:56,borderWidth:1,borderColor:COLORS.border,borderRadius:18,paddingHorizontal:18,marginBottom:14,fontSize:16,color:COLORS.ink},forgot:{alignItems:'flex-end',marginBottom:24},link:{color:COLORS.blue,fontWeight:'700'},or:{textAlign:'center',color:COLORS.muted,marginVertical:22},social:{height:54,borderWidth:1,borderColor:COLORS.border,borderRadius:28,justifyContent:'center',alignItems:'center',marginBottom:12},socialText:{fontSize:16,fontWeight:'600',color:COLORS.ink},bottom:{textAlign:'center',marginTop:22,color:COLORS.muted,fontSize:15}});
