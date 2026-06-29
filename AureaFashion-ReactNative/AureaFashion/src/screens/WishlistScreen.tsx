// src/screens/WishlistScreen.tsx
import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, BorderRadius } from '../utils/theme';
import { PRODUCTS, Product } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useStore } from '../utils/store';

export default function WishlistScreen() {
  const navigation = useNavigation<any>();
  const { wishlist } = useStore();
  const wishedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  const renderProduct = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
      />
    ),
    [navigation],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.topbar}>
        <Text style={styles.topbarTitle}>Saved items</Text>
        {wishlist.length > 0 && (
          <Text style={styles.count}>{wishlist.length} items</Text>
        )}
      </View>

      {wishedProducts.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>♡</Text>
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptySub}>
            Tap the heart on any product to save it here
          </Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => navigation.navigate('Home')}>
            <Text style={styles.shopBtnText}>Browse products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={wishedProducts}
          keyExtractor={item => String(item.id)}
          renderItem={renderProduct}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: 40 }} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.stone },
  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  topbarTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.noir,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  count: { fontSize: 12, color: Colors.mist },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIcon: { fontSize: 56, color: Colors.mist, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '500', color: Colors.noir, marginBottom: 8 },
  emptySub: {
    fontSize: 13,
    color: Colors.mist,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  shopBtn: {
    backgroundColor: Colors.noir,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: BorderRadius.md,
  },
  shopBtnText: { color: Colors.white, fontSize: 13, fontWeight: '600' },
  grid: { paddingHorizontal: Spacing.lg, paddingTop: 16 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
});
