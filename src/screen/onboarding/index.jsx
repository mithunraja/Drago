import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
  ScrollView,
  PanResponder,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './style';

const slides = [
  {
    image: require('../../assets/images/onboarding_1/onboarding-1.png'),
    titleTop: 'Crafted for',
    titleBottom: 'Serious Anglers',
    body: 'Premium custom fishing rods, saltwater tackle and performance gear built for your next adventure.',
  },
  {
    image: require('../../assets/images/onboarding_1/onboarding-1.png'),
    titleTop: 'Complete',
    titleBottom: 'Fishing Tackle',
    body: 'From terminal tackle to lines and leaders, find high-quality gear for every fishing condition.',
    titleIcons: true,
  },
  {
    image: require('../../assets/images/home/home-banner.png'),
    titleTop: 'Built for',
    titleBottom: 'Serious Anglers',
    body: 'Premium gear, custom performance, and reliable quality for your next big catch.',
    features: [
      { icon: 'edit-3', label: 'Custom\nOptions' },
      { icon: 'shield', label: 'Pro\nQuality' },
      { icon: 'truck', label: 'Fast\nShipping' },
      { icon: 'headphones', label: 'Expert\nSupport' },
    ],
  },
];

export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const { height } = useWindowDimensions();
  const indexRef = useRef(index);
  indexRef.current = index;
  const slide = slides[index];

  const goToSlide = nextIndex => {
    if (nextIndex >= 0 && nextIndex < slides.length) {
      setIndex(nextIndex);
    }
  };

  const handleNext = () => {
    if (index === slides.length - 1) {
      navigation.replace('Login');
    } else {
      goToSlide(index + 1);
    }
  };

  const handleSkip = () => navigation.replace('Login');

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
        Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2,
      onPanResponderRelease: (_, { dx, vx }) => {
        const currentIndex = indexRef.current;
        if ((dx < -50 || vx < -0.5) && currentIndex < slides.length - 1) {
          goToSlide(currentIndex + 1);
        } else if ((dx > 50 || vx > 0.5) && currentIndex > 0) {
          goToSlide(currentIndex - 1);
        }
      },
    }),
  ).current;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <View
        style={[
          styles.heroImageWrap,
          { height: height * [0.55, 0.5, 0.49][index] },
        ]}
      >
        <Image
          source={slide.image}
          resizeMode="cover"
          style={styles.heroImage}
        />
        <Image
          source={require('../../assets/images/splash/logo 5.png')}
          resizeMode="contain"
          style={styles.logo}
        />
      </View>

      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="Skip onboarding"
        onPress={handleSkip}
        style={styles.skipHitArea}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={[
          styles.content,
          slide.titleIcons && styles.contentWithTitleIcons,
          slide.features && styles.contentWithFeatures,
        ]}
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
      >
        {slide.titleIcons ? (
          <View style={styles.titleIcons}>
            <MaterialCommunityIcons name="hook" size={27} color="#087DB8" />
            <MaterialCommunityIcons name="fish" size={33} color="#087DB8" />
          </View>
        ) : null}

        <View style={styles.copyBlock}>
          <Text style={styles.heading}>
            <Text style={styles.headingNavy}>{slide.titleTop}</Text>
            {'\n'}
            <Text style={styles.headingBlue}>{slide.titleBottom}</Text>
          </Text>

          <View style={styles.headingUnderline} />
          <Text style={styles.body}>{slide.body}</Text>
        </View>

        {slide.features ? (
          <View style={styles.features}>
            {slide.features.map((feature, featureIndex) => (
              <View key={feature.label} style={styles.featureItem}>
                <View style={styles.featureIconBox}>
                  <Feather name={feature.icon} size={27} color="#087DB8" />
                </View>
                <Text style={styles.featureLabel}>{feature.label}</Text>
                {featureIndex !== slide.features.length - 1 ? (
                  <View style={styles.featureDivider} />
                ) : null}
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.bottomControls}>
        <View style={styles.dots}>
          {slides.map((_, dotIndex) => (
            <TouchableOpacity
              key={dotIndex}
              accessibilityRole="button"
              accessibilityLabel={`Go to onboarding slide ${dotIndex + 1}`}
              onPress={() => goToSlide(dotIndex)}
              style={[styles.dot, dotIndex === index && styles.activeDot]}
            />
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.86}
          accessibilityRole="button"
          onPress={handleNext}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>
            Get Started
            <Text style={styles.buttonArrow}> →</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <Image
        source={require('../../assets/images/onboarding_1/onboarding-footer-wave.png')}
        resizeMode="stretch"
        style={styles.footerWave}
        pointerEvents="none"
      />
    </View>
  );
}
