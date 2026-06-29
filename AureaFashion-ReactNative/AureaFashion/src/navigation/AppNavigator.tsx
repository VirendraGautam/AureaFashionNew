// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../utils/theme';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CartScreen from '../screens/CartScreen';
import WishlistScreen from '../screens/WishlistScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrderConfirmScreen from '../screens/OrderConfirmScreen';
import { useStore } from '../utils/store';

export type RootStackParamList = {
  MainTabs: undefined;
  ProductDetail: { product: any };
  Checkout: undefined;
  OrderConfirm: { orderNo: string; total: number; name: string; email: string; items: number };
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
  Wishlist: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
  Home:     { active: '🏠', inactive: '🏠' },
  Search:   { active: '🔍', inactive: '🔍' },
  Cart:     { active: '🛍️', inactive: '🛍️' },
  Wishlist: { active: '♥', inactive: '♡' },
  Profile:  { active: '👤', inactive: '👤' },
};

function TabIcon({ name, focused, badge }: { name: string; focused: boolean; badge?: number }) {
  return (
    <View style={styles.tabIconWrap}>
      <Text style={[styles.tabIconText, focused && styles.tabIconActive]}>
        {focused ? TAB_ICONS[name]?.active : TAB_ICONS[name]?.inactive}
      </Text>
      {badge !== undefined && badge > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
        </View>
      )}
    </View>
  );
}

function MainTabs() {
  const { cartCount } = useStore();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.noir,
        tabBarInactiveTintColor: Colors.mist,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused }) => (
          <TabIcon
            name={route.name}
            focused={focused}
            badge={route.name === 'Cart' ? cartCount : undefined}
          />
        ),
      })}>
      <Tab.Screen name="Home"     component={HomeScreen} />
      <Tab.Screen name="Search"   component={SearchScreen} />
      <Tab.Screen name="Cart"     component={CartScreen} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} />
      <Tab.Screen name="Profile"  component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs"     component={MainTabs} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen}
          options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="Checkout"     component={CheckoutScreen}
          options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="OrderConfirm" component={OrderConfirmScreen}
          options={{ animation: 'fade', gestureEnabled: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.white,
    borderTopColor: Colors.border,
    borderTopWidth: 0.5,
    height: 68,
    paddingBottom: 10,
    paddingTop: 8,
  },
  tabLabel: { fontSize: 10, fontWeight: '500', letterSpacing: 0.3 },
  tabIconWrap: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  tabIconText: { fontSize: 22, color: Colors.mist },
  tabIconActive: { color: Colors.noir },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: Colors.blushDark,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: { color: Colors.white, fontSize: 9, fontWeight: '700' },
});
