import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { PRODUCTS } from '../../data/products';
import styles from './style';

const PRODUCT_IMAGES = [
  require('../../assets/images/product-details/1.webp'),
  require('../../assets/images/product-details/2.webp'),
  require('../../assets/images/product-details/3.webp'),
  require('../../assets/images/product-details/4.webp'),
];

const ROD_LENGTHS = ['6’0”', '6’6”', '7’0”', '7’6”'];

export default function ProductDetailsScreen({ route, navigation }) {
  const product = route.params?.product || PRODUCTS[2];
  const [quantity, setQuantity] = useState(1);
  const [selectedLength, setSelectedLength] = useState('6’6”');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(true);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${product.name} - $${Number(product.price).toFixed(2)}`,
      });
    } catch (error) {
      // Keep the product screen usable if the native share sheet is unavailable.
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar
        backgroundColor="#052F46"
        barStyle="light-content"
        translucent={false}
      />

      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.75}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="chevron-back" size={38} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerSpacer} />

          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.75}
            onPress={handleShare}
            accessibilityRole="button"
            accessibilityLabel="Share product"
          >
            <Icon name="share-outline" size={34} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.75}
            onPress={() => setIsFavorite(value => !value)}
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite ? 'Remove from wishlist' : 'Add to wishlist'
            }
          >
            <Icon
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={36}
              color={isFavorite ? '#F32332' : '#FFFFFF'}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gallery}>
            <View style={styles.mainImageFrame}>
              <Image
                source={PRODUCT_IMAGES[selectedImage]}
                style={styles.mainImage}
                resizeMode="contain"
              />
            </View>

            <View style={styles.thumbnailRow}>
              {PRODUCT_IMAGES.map((source, index) => (
                <TouchableOpacity
                  key={`product-image-${index}`}
                  activeOpacity={0.8}
                  onPress={() => setSelectedImage(index)}
                  style={[
                    styles.thumbnailFrame,
                    selectedImage === index && styles.thumbnailSelected,
                  ]}
                >
                  <Image
                    source={source}
                    style={styles.thumbnail}
                    resizeMode="cover"
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.body}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>
              ${Number(product.price).toFixed(2)}
            </Text>

            <View style={styles.ratingRow}>
              <Text style={styles.rating}>★ ★ ★ ★ </Text>
              <Text style={styles.ratingMuted}>★</Text>
              <Text style={styles.review}> (42 Reviews)</Text>
            </View>

            <Text style={styles.description}>
              {product.description ||
                'High-performance fishing rod designed for superior strength, sensitivity and control.'}
            </Text>

            <Text style={styles.sectionLabel}>Rod Length</Text>
            <View style={styles.lengthRow}>
              {ROD_LENGTHS.map(length => {
                const selected = selectedLength === length;
                return (
                  <TouchableOpacity
                    key={length}
                    activeOpacity={0.8}
                    onPress={() => setSelectedLength(length)}
                    style={[
                      styles.lengthOption,
                      selected && styles.lengthOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.lengthText,
                        selected && styles.lengthTextSelected,
                      ]}
                    >
                      {length}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.quantityRow}>
              <Text style={styles.quantityLabel}>Qty</Text>
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  onPress={() => setQuantity(value => Math.max(1, value - 1))}
                  style={styles.quantityButton}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease quantity"
                >
                  <Icon name="remove" size={25} color="#071B29" />
                </TouchableOpacity>

                <Text style={styles.quantityValue}>{quantity}</Text>

                <TouchableOpacity
                  onPress={() => setQuantity(value => value + 1)}
                  style={styles.quantityButton}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Increase quantity"
                >
                  <Icon name="add" size={27} color="#071B29" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.addToCartButton}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('Cart', {
                  product,
                  qty: quantity,
                  length: selectedLength,
                })
              }
            >
              <Icon name="cart-outline" size={34} color="#FFFFFF" />
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
