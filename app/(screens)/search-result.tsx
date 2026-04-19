import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Image, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { PRODUCTS } from '../../data';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
}

export default function SearchResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const initialQuery = params.q ? String(params.q) : '';

  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  const filteredProducts = PRODUCTS.filter((product: Product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderProductCard = ({ item }: { item: Product }) => {
    const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;

    return (
      <View style={styles.productCard}>
        <Image source={imageSource} style={styles.productImage} />
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.productDescription}>{item.description}</Text>
        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
          <TouchableOpacity style={styles.plusBtn}>
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.searchHeaderRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#181725" />
        </TouchableOpacity>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#181725" />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search Store"
            placeholderTextColor="#7C7C7C"
            style={styles.searchInput}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery !== '' && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#7C7C7C" />
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity onPress={() => router.push('/(screens)/filters')} style={styles.filterBtn}>
          <Image 
            source={require('../../assets/filter-icon.png')} 
            style={{ width: 20, height: 20, resizeMode: 'contain' }} 
          />
        </TouchableOpacity>
      </View>

      {/* Danh sách sản phẩm */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProductCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.gridColumns}
      />

      {/* THANH ĐIỀU HƯỚNG GIẢ (FAKE TAB BAR) */}
      <View style={styles.fakeTabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/(tabs)')}>
          <Image source={require('../../assets/shop.png')} style={styles.tabIcon} tintColor="#181725" />
          <Text style={styles.tabLabel}>Shop</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/(tabs)/explore')}>
          <Image source={require('../../assets/explore.png')} style={styles.tabIcon} tintColor="#53B175" />
          <Text style={[styles.tabLabel, { color: '#53B175' }]}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/(tabs)/cart')}>
          <Image source={require('../../assets/cart.png')} style={styles.tabIcon} tintColor="#181725" />
          <Text style={styles.tabLabel}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/(tabs)/favourites')}>
          <Image source={require('../../assets/favourite.png')} style={styles.tabIcon} tintColor="#181725" />
          <Text style={styles.tabLabel}>Favourite</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/(tabs)/account')}>
          <Image source={require('../../assets/account.png')} style={styles.tabIcon} tintColor="#181725" />
          <Text style={styles.tabLabel}>Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: Platform.OS === 'android' ? 40 : 10 
  },
  searchHeaderRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginHorizontal: 20, 
    marginBottom: 20 
  },
  backBtn: { marginRight: 10 },
  searchBar: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F2F3F2', 
    borderRadius: 15, 
    paddingHorizontal: 15, 
    height: 50, 
    marginRight: 10 
  },
  searchInput: { 
    flex: 1, 
    fontSize: 16, 
    marginLeft: 10, 
    color: '#181725', 
    fontWeight: 'bold', 
    ...Platform.select({ web: { outlineStyle: 'none' } }) 
  },
  filterBtn: { padding: 5 },
  gridContent: { 
    paddingHorizontal: 20, 
    paddingBottom: 110 // Chừa khoảng trống cho thanh Tab Bar giả
  },
  gridColumns: { justifyContent: 'space-between' },
  productCard: { 
    width: '47.5%', 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#E2E2E2', 
    borderRadius: 18, 
    padding: 15, 
    marginBottom: 15 
  },
  productImage: { width: '100%', height: 80, resizeMode: 'contain', marginBottom: 15 },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#181725', marginBottom: 5 },
  productDescription: { fontSize: 14, color: '#7C7C7C', marginBottom: 15 },
  productFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 18, fontWeight: 'bold', color: '#181725' },
  plusBtn: { 
    width: 45, 
    height: 45, 
    borderRadius: 17, 
    backgroundColor: '#53B175', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },

  // Style cho thanh Tab Bar giả
  fakeTabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
    // Đổ bóng cho giống thiết kế
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
    color: '#181725',
  },
});