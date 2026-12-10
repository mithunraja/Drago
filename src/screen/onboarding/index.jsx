import React,{useState} from 'react';
import {View,Text,ImageBackground,TouchableOpacity} from 'react-native';
import {COLORS} from '../../theme/colors';
import PrimaryButton from '../../commonComponents/PrimaryButton';
import styles from './style';
const slides=[
 {image:require('../../assets/images/onboarding_1/onboarding-1.png'),title:'Crafted for Serious Anglers',body:'Premium custom fishing rods, saltwater tackle and performance gear built for your next adventure.'},
 {image:require('../../assets/images/home/home-banner.png'),title:'Complete Fishing Tackle',body:'From terminal tackle to lines and leaders, find high-quality gear for every fishing condition.'},
 {image:require('../../assets/images/splash/splash.png'),title:'Built for Serious Anglers',body:'Premium gear, custom performance and reliable quality for your next big catch.'},
];
export default function OnboardingScreen({navigation}){
 const [index,setIndex]=useState(0); const slide=slides[index];
 return <View style={styles.container}>
  <ImageBackground source={slide.image} resizeMode="cover" style={styles.image}>
   <TouchableOpacity style={styles.skip} onPress={()=>navigation.replace('Login')}><Text style={styles.skipText}>Skip</Text></TouchableOpacity>
  </ImageBackground>
  <View style={styles.content}>
   <Text style={styles.heading}>{slide.title}</Text><Text style={styles.body}>{slide.body}</Text>
   <View style={styles.dots}>{slides.map((_,i)=><TouchableOpacity key={i} onPress={()=>setIndex(i)} style={[styles.dot,i===index&&styles.activeDot]}/>)}</View>
   <PrimaryButton title={index===2?'Get Started  →':'Next  →'} onPress={()=>index===2?navigation.replace('Login'):setIndex(index+1)}/>
  </View>
 </View>;
};
