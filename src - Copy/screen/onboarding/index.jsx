import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { COLORS } from '../../theme/colors';
import PrimaryButton from '../../commonComponents/PrimaryButton';
const { height } = Dimensions.get('window');
const slides = [
  {
    image: require('../../assets/images/onboarding_1/onboarding-1.png'),
    title: 'Crafted for Serious Anglers',
    body: 'Premium custom fishing rods, saltwater tackle and performance gear built for your next adventure.',
  },
  {
    image: require('../../assets/images/home/home-banner.png'),
    title: 'Complete Fishing Tackle',
    body: 'From terminal tackle to lines and leaders, find high-quality gear for every fishing condition.',
  },
  {
    image: require('../../assets/images/splash/splash.png'),
    title: 'Built for Serious Anglers',
    body: 'Premium gear, custom performance and reliable quality for your next big catch.',
  },
];
export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <View style={s.container}>
      <ImageBackground source={slide.image} resizeMode="cover" style={s.image}>
        <TouchableOpacity
          style={s.skip}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={s.skipText}>Skip</Text>
        </TouchableOpacity>
      </ImageBackground>
      <View style={s.content}>
        <Text style={s.heading}>{slide.title}</Text>
        <Text style={s.body}>{slide.body}</Text>
        <View style={s.dots}>
          {slides.map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setIndex(i)}
              style={[s.dot, i === index && s.activeDot]}
            />
          ))}
        </View>
        <PrimaryButton
          title={index === 2 ? 'Get Started  →' : 'Next  →'}
          onPress={() =>
            index === 2 ? navigation.replace('Login') : setIndex(index + 1)
          }
        />
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { height: height * 0.53, backgroundColor: '#DCEFFA' },
  skip: { position: 'absolute', right: 24, top: 45 },
  skipText: { fontSize: 16, color: COLORS.navy, fontWeight: '700' },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 26,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.ink,
    textAlign: 'center',
  },
  dots: { flexDirection: 'row', gap: 10 },
  dot: { width: 10, height: 10, borderRadius: 10, backgroundColor: '#D3DCE2' },
  activeDot: { width: 24, backgroundColor: COLORS.cyan },
});
