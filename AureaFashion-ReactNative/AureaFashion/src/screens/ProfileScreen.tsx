// src/screens/ProfileScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../utils/theme';
import { useStore } from '../utils/store';

export default function ProfileScreen() {
  const { cart, wishlist } = useStore();

  const menuItems = [
    { icon: '📦', label: 'My orders', sub: 'Track and manage orders' },
    { icon: '♡', label: 'Wishlist', sub: `${wishlist.length} saved items` },
    { icon: '📍', label: 'Saved addresses', sub: 'Manage delivery addresses' },
    { icon: '💳', label: 'Payment methods', sub: 'Cards, UPI, wallets' },
    { icon: '🏷️', label: 'Promo codes', sub: 'View available offers' },
    { icon: '⭐', label: 'Loyalty points', sub: '240 pts · Tier: Silver' },
    { icon: '🔔', label: 'Notifications', sub: 'Manage alerts' },
    { icon: '⚙️', label: 'Settings', sub: 'Account & preferences' },
    { icon: '❓', label: 'Help & support', sub: 'FAQ, chat, returns' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.noir} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>PS</Text>
          </View>
          <View>
            <Text style={styles.name}>Priya Sharma</Text>
            <Text style={styles.email}>priya.sharma@email.com</Text>
            <Text style={styles.tier}>🥈 Silver member · 240 pts</Text>
          </View>
        </View>

        {/* Quick stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{cart.length}</Text>
            <Text style={styles.statLabel}>In bag</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>{wishlist.length}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNum}>3</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuGroup}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.menuItem,
                i === menuItems.length - 1 && { borderBottomWidth: 0 },
              ]}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.stone },
  header: {
    backgroundColor: Colors.noir,
    padding: Spacing.xl,
    paddingTop: 36,
    paddingBottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.blush,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '600', color: Colors.noir },
  name: { fontSize: 18, fontWeight: '500', color: Colors.white },
  email: { fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 },
  tier: { fontSize: 11, color: Colors.blush, marginTop: 5 },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    padding: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    padding: 14,
    alignItems: 'center',
    ...Shadow.card,
  },
  statNum: { fontSize: 22, fontWeight: '700', color: Colors.noir },
  statLabel: { fontSize: 11, color: Colors.mist, marginTop: 3 },
  menuGroup: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    marginHorizontal: Spacing.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  menuIcon: { fontSize: 18, width: 24, textAlign: 'center' },
  menuLabel: { fontSize: 14, fontWeight: '500', color: Colors.noir },
  menuSub: { fontSize: 11, color: Colors.mist, marginTop: 2 },
  chevron: { fontSize: 20, color: Colors.mist },
});
