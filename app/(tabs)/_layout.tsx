import { Tabs } from 'expo-router';
import React from 'react';
import { Image, Platform, StyleSheet } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#53B175',
        tabBarInactiveTintColor: '#181725',
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          height: 85,
          backgroundColor: '#ffffff',
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          borderTopWidth: 0,
          paddingTop: 12,
          paddingBottom: Platform.OS === 'ios' ? 30 : 15,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -5 },
          shadowOpacity: 0.1,
          shadowRadius: 12,
          elevation: 20,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 5,
        },
      }}
    >
      {/* 1. Shop */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Shop',
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/shop.png')} 
              style={styles.icon} 
              tintColor={color} 
            />
          ),
        }}
      />

      {/* 2. Explore */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/explore.png')} 
              style={styles.icon} 
              tintColor={color} 
            />
          ),
        }}
      />

      {/* 3. Cart */}
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/cart.png')} 
              style={styles.icon} 
              tintColor={color} 
            />
          ),
        }}
      />

      {/* 4. Favorites (Đã đổi name="favorites" để khớp với file favorites.tsx) */}
      <Tabs.Screen
        name="favourites"
        options={{
          title: 'Favourite',
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/favourite.png')} 
              style={styles.icon} 
              tintColor={color} 
            />
          ),
        }}
      />

      {/* 5. Account (Nằm ở vị trí cuối cùng) */}
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../../assets/account.png')} 
              style={styles.icon} 
              tintColor={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});