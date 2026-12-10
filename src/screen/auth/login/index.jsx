import React from 'react';
import {View,Text,TextInput,TouchableOpacity,ScrollView} from 'react-native';
import {COLORS} from '../../../theme/colors'; import PrimaryButton from '../../../commonComponents/PrimaryButton';
import styles from './style';
export default function LoginScreen({navigation}){
 return <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
  <Text style={styles.brand}>DRAGO</Text><Text style={styles.subBrand}>CUSTOM RODS</Text>
  <Text style={styles.title}>Welcome Back</Text><Text style={styles.subtitle}>Login to your account</Text>
  <TextInput placeholder="✉  Email Address" placeholderTextColor="#929BA5" style={styles.input} keyboardType="email-address"/>
  <TextInput placeholder="♙  Password" placeholderTextColor="#929BA5" style={styles.input} secureTextEntry/>
  <TouchableOpacity style={styles.forgot}><Text style={styles.link}>Forgot Password?</Text></TouchableOpacity>
  <PrimaryButton title="Log In" onPress={()=>navigation.replace('Main')}/>
  <Text style={styles.or}>or continue with</Text>
  <TouchableOpacity style={styles.social}><Text style={styles.socialText}>Continue with Apple</Text></TouchableOpacity>
  <TouchableOpacity style={styles.social}><Text style={styles.socialText}>Continue with Google</Text></TouchableOpacity>
  <Text style={styles.bottom}>Don't have an account? <Text style={styles.link} onPress={()=>navigation.navigate('Register')}>Sign Up</Text></Text>
 </ScrollView>;
};
