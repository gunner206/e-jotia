import React from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useLocation, { getDistance, formatDistance } from '../hooks/useLocation';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { location } = useLocation();

  const distanceLabel = (() => {
    if (!location) return null;
    const km = getDistance(
      location.latitude, location.longitude,
      product.coordinates.latitude, product.coordinates.longitude
    );
    return formatDistance(km);
  })();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <Image source={{ uri: product.image }} style={styles.hero} />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color="#1A1A2E" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.heartBtn}>
            <Ionicons name="heart-outline" size={20} color="#FF6B35" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.topRow}>
            <View style={styles.catBadge}>
              <Text style={styles.catBadgeText}>{product.category}</Text>
            </View>
            <View style={[styles.condBadge, product.condition === 'New' && styles.condBadgeNew]}>
              <Text style={styles.condBadgeText}>{product.condition}</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{product.price.toLocaleString()} {product.currency}</Text>
            {distanceLabel && (
              <View style={styles.distPill}>
                <Ionicons name="location" size={14} color="#FF6B35" />
                <Text style={styles.distText}>{distanceLabel} away</Text>
              </View>
            )}
          </View>

          <Text style={styles.postedAt}>Posted {product.postedAt}</Text>
          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>Seller</Text>
          <View style={styles.sellerCard}>
            <Image source={{ uri: product.sellerAvatar }} style={styles.sellerAvatar} />
            <View>
              <Text style={styles.sellerName}>{product.seller}</Text>
              <View style={styles.sellerStars}>
                {[...Array(5)].map((_, i) => (
                  <Ionicons key={i} name="star" size={12} color="#FBBF24" />
                ))}
                <Text style={styles.sellerRating}> 4.8</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.profileBtn}>
              <Text style={styles.profileBtnText}>View profile</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.mapBtn}
            onPress={() => navigation.navigate('MapDetail', { product })}
          >
            <Ionicons name="map-outline" size={18} color="#FF6B35" />
            <Text style={styles.mapBtnText}>View on map</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.cta}>
        <TouchableOpacity style={styles.msgBtn}>
          <Ionicons name="chatbubble-outline" size={20} color="#1A1A2E" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactBtn}>
          <Text style={styles.contactBtnText}>Contact Seller</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  hero: { width, height: 300, backgroundColor: '#eee' },
  backBtn: {
    position: 'absolute', top: 50, left: 16, width: 40, height: 40,
    borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6, elevation: 4,
  },
  heartBtn: {
    position: 'absolute', top: 50, right: 16, width: 40, height: 40,
    borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6, elevation: 4,
  },
  content: {
    backgroundColor: '#F7F8FA', borderTopLeftRadius: 24,
    borderTopRightRadius: 24, marginTop: -20, padding: 22,
  },
  topRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  catBadge: { backgroundColor: '#FFF3EE', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  catBadgeText: { fontSize: 12, color: '#FF6B35', fontWeight: '700' },
  condBadge: { backgroundColor: '#F0FDF4', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  condBadgeNew: { backgroundColor: '#DCFCE7' },
  condBadgeText: { fontSize: 12, color: '#10B981', fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '800', color: '#1A1A2E', lineHeight: 30, marginBottom: 12 },
  priceRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 4,
  },
  price: { fontSize: 26, fontWeight: '900', color: '#1A1A2E' },
  distPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#FFF3EE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  distText: { fontSize: 13, color: '#FF6B35', fontWeight: '700' },
  postedAt: { fontSize: 12, color: '#aaa', marginBottom: 16 },
  divider: { height: 1, backgroundColor: '#EEEFF2', marginVertical: 18 },
  sectionLabel: {
    fontSize: 13, fontWeight: '700', color: '#999',
    letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10,
  },
  description: { fontSize: 15, color: '#444', lineHeight: 24 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sellerAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#eee' },
  sellerName: { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
  sellerStars: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  sellerRating: { fontSize: 12, color: '#666', fontWeight: '600' },
  profileBtn: {
    marginLeft: 'auto', borderWidth: 1.5, borderColor: '#e0e0e0',
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
  },
  profileBtnText: { fontSize: 12, color: '#555', fontWeight: '600' },
  mapBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 20,
    backgroundColor: '#FFF3EE', padding: 14, borderRadius: 14, justifyContent: 'center',
  },
  mapBtnText: { fontSize: 14, color: '#FF6B35', fontWeight: '700' },
  cta: {
    flexDirection: 'row', gap: 12, padding: 16, paddingBottom: 30,
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#EEEFF2',
  },
  msgBtn: {
    width: 50, height: 50, borderRadius: 14, borderWidth: 2,
    borderColor: '#EEEFF2', alignItems: 'center', justifyContent: 'center',
  },
  contactBtn: {
    flex: 1, backgroundColor: '#FF6B35', borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', height: 50,
  },
  contactBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
