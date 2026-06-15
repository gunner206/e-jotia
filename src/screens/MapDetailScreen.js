import React, { useRef, useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet,
  Animated, SafeAreaView, Platform,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, PROVIDER_DEFAULT } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { PRODUCTS } from '../data/products';
import useLocation, { getDistance, formatDistance } from '../hooks/useLocation';

const CARD_HEIGHT = 160;

export default function MapDetailScreen({ route, navigation }) {
  const { product: initialProduct } = route.params;
  const { location } = useLocation();
  const mapRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(initialProduct);
  const cardAnim = useRef(new Animated.Value(1)).current;

  const initialRegion = {
    latitude: initialProduct.coordinates.latitude,
    longitude: initialProduct.coordinates.longitude,
    latitudeDelta: 0.04,
    longitudeDelta: 0.04,
  };

  const handleMarkerPress = (product) => {
    setSelectedProduct(product);
    Animated.spring(cardAnim, {
      toValue: 1, useNativeDriver: true, tension: 80, friction: 12,
    }).start();
    mapRef.current?.animateToRegion({
      latitude: product.coordinates.latitude - 0.006,
      longitude: product.coordinates.longitude,
      latitudeDelta: 0.025,
      longitudeDelta: 0.025,
    }, 400);
  };

  const handleMapPress = () => {
    Animated.spring(cardAnim, {
      toValue: 0, useNativeDriver: true, tension: 80, friction: 12,
    }).start();
  };

  const cardTranslateY = cardAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [CARD_HEIGHT + 40, 0],
  });

  const getDistanceLabel = (product) => {
    if (!location) return null;
    const km = getDistance(
      location.latitude, location.longitude,
      product.coordinates.latitude, product.coordinates.longitude
    );
    return formatDistance(km);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.backWrapper} pointerEvents="box-none">
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#1A1A2E" />
        </TouchableOpacity>
        <View style={styles.mapTitle}>
          <Text style={styles.mapTitleText}>Listings Map</Text>
        </View>
        <View style={{ width: 40 }} />
      </SafeAreaView>

      <MapView
        ref={mapRef}
        provider={Platform.OS === 'ios' ? PROVIDER_DEFAULT : PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFillObject}
        initialRegion={initialRegion}
        onPress={handleMapPress}
        showsUserLocation
        showsMyLocationButton={false}
        loadingEnabled
      >
        {PRODUCTS.map((p) => {
          const isSelected = selectedProduct?.id === p.id;
          return (
            <Marker
              key={p.id}
              coordinate={p.coordinates}
              onPress={() => handleMarkerPress(p)}
              anchor={{ x: 0.5, y: 1 }}
            >
              <View style={[styles.pin, isSelected && styles.pinSelected]}>
                <Text style={[styles.pinPrice, isSelected && styles.pinPriceSelected]}>
                  {p.price.toLocaleString()} MAD
                </Text>
              </View>
              <View style={[styles.pinTail, isSelected && styles.pinTailSelected]} />
            </Marker>
          );
        })}
      </MapView>

      {selectedProduct && (
        <Animated.View style={[styles.card, { transform: [{ translateY: cardTranslateY }] }]}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => navigation.navigate('ProductDetail', { product: selectedProduct })}
          >
            <View style={styles.cardInner}>
              <Image source={{ uri: selectedProduct.image }} style={styles.cardImage} />
              <View style={styles.cardBody}>
                <Text style={styles.cardCategory}>{selectedProduct.category}</Text>
                <Text style={styles.cardTitle} numberOfLines={2}>{selectedProduct.title}</Text>
                <Text style={styles.cardPrice}>
                  {selectedProduct.price.toLocaleString()} {selectedProduct.currency}
                </Text>
                <View style={styles.cardMeta}>
                  {getDistanceLabel(selectedProduct) && (
                    <View style={styles.distPill}>
                      <Ionicons name="location" size={11} color="#FF6B35" />
                      <Text style={styles.distPillText}>{getDistanceLabel(selectedProduct)}</Text>
                    </View>
                  )}
                  <View style={styles.condPill}>
                    <Text style={styles.condPillText}>{selectedProduct.condition}</Text>
                  </View>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#FF6B35" />
            </View>
            <View style={styles.cardSellerRow}>
              <Image source={{ uri: selectedProduct.sellerAvatar }} style={styles.cardAvatar} />
              <Text style={styles.cardSeller}>{selectedProduct.seller}</Text>
              <Text style={styles.cardTime}>{selectedProduct.postedAt}</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  backWrapper: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingTop: 8,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6, elevation: 4,
  },
  mapTitle: {
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 4,
  },
  mapTitleText: { fontSize: 14, fontWeight: '700', color: '#1A1A2E' },
  pin: {
    backgroundColor: '#fff', paddingHorizontal: 8, paddingVertical: 5,
    borderRadius: 10, borderWidth: 2, borderColor: '#e0e0e0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 4,
  },
  pinSelected: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  pinPrice: { fontSize: 11, fontWeight: '800', color: '#1A1A2E' },
  pinPriceSelected: { color: '#fff' },
  pinTail: {
    width: 0, height: 0,
    borderLeftWidth: 6, borderRightWidth: 6, borderTopWidth: 8,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
    borderTopColor: '#e0e0e0', alignSelf: 'center', marginTop: -1,
  },
  pinTailSelected: { borderTopColor: '#FF6B35' },
  card: {
    position: 'absolute', bottom: 30, left: 16, right: 16,
    backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15, shadowRadius: 20, elevation: 10,
  },
  cardInner: { flexDirection: 'row', padding: 12, alignItems: 'center', gap: 12 },
  cardImage: { width: 80, height: 80, borderRadius: 12, backgroundColor: '#f0f0f0' },
  cardBody: { flex: 1 },
  cardCategory: {
    fontSize: 10, color: '#FF6B35', fontWeight: '700',
    letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 2,
  },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A2E', lineHeight: 19, marginBottom: 4 },
  cardPrice: { fontSize: 16, fontWeight: '800', color: '#1A1A2E', marginBottom: 6 },
  cardMeta: { flexDirection: 'row', gap: 6 },
  distPill: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: '#FFF3EE', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 10,
  },
  distPillText: { fontSize: 11, color: '#FF6B35', fontWeight: '600' },
  condPill: { backgroundColor: '#F0FDF4', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 10 },
  condPillText: { fontSize: 11, color: '#10B981', fontWeight: '600' },
  cardSellerRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderTopWidth: 1, borderTopColor: '#f5f5f5',
    paddingHorizontal: 12, paddingVertical: 10,
  },
  cardAvatar: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#eee' },
  cardSeller: { fontSize: 12, color: '#555', fontWeight: '600', flex: 1 },
  cardTime: { fontSize: 11, color: '#aaa' },
});
