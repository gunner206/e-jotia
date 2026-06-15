import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({ product, distance, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={[styles.badge, product.condition === 'New' && styles.badgeNew]}>
        <Text style={styles.badgeText}>{product.condition}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>{product.price.toLocaleString()} {product.currency}</Text>
          {distance && (
            <View style={styles.distRow}>
              <Ionicons name="location-outline" size={12} color="#FF6B35" />
              <Text style={styles.distText}>{distance}</Text>
            </View>
          )}
        </View>
        <View style={styles.meta}>
          <Image source={{ uri: product.sellerAvatar }} style={styles.avatar} />
          <Text style={styles.seller}>{product.seller}</Text>
          <Text style={styles.time}>{product.postedAt}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  image: { width: '100%', height: 180, backgroundColor: '#f0f0f0' },
  badge: {
    position: 'absolute', top: 12, left: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
  },
  badgeNew: { backgroundColor: 'rgba(16,185,129,0.85)' },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  body: { padding: 14 },
  category: {
    fontSize: 11, color: '#FF6B35', fontWeight: '700',
    letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 4,
  },
  title: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', lineHeight: 22, marginBottom: 10 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  price: { fontSize: 18, fontWeight: '800', color: '#1A1A2E' },
  distRow: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: '#FFF3EE', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20,
  },
  distText: { fontSize: 12, color: '#FF6B35', fontWeight: '600' },
  meta: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderTopWidth: 1, borderTopColor: '#f5f5f5', paddingTop: 10,
  },
  avatar: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#eee' },
  seller: { fontSize: 12, color: '#555', fontWeight: '600', flex: 1 },
  time: { fontSize: 11, color: '#aaa' },
});
