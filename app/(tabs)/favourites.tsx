import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Image, Platform, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Đảm bảo đường dẫn này khớp với file data của bạn
import { FAVOURITE_ITEMS } from '../../data';

// 1. Định nghĩa kiểu dữ liệu cho một món hàng yêu thích (FavouriteItem)
interface FavouriteItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any; // Dùng any để chấp nhận cả link URL và ảnh nội bộ (require)
}

export default function FavoritesScreen() {
  
  // 2. Định nghĩa kiểu dữ liệu cho tham số item trong renderItem
  const renderItem = ({ item }: { item: FavouriteItem }) => {
    // Xử lý nguồn ảnh linh hoạt
    const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;

    return (
      <TouchableOpacity style={styles.itemRow} activeOpacity={0.7}>
        <Image source={imageSource} style={styles.itemImage} />
        
        <View style={styles.itemDetails}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDesc}>{item.description}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
          <Ionicons name="chevron-forward" size={20} color="#181725" style={{ marginLeft: 10 }} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Favourites</Text>
      <View style={styles.divider} />
      
      <FlatList
        data={FAVOURITE_ITEMS as FavouriteItem[]} // Ép kiểu dữ liệu từ data để chắc chắn
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
          <Text style={styles.addBtnText}>Add All To Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? 40 : 10 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#181725', textAlign: 'center', marginVertical: 20 },
  divider: { height: 1, backgroundColor: '#E2E2E2' },
  listContent: { paddingHorizontal: 20, paddingBottom: 130 },
  itemSeparator: { height: 1, backgroundColor: '#E2E2E2' },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15 },
  itemImage: { width: 55, height: 55, resizeMode: 'contain', marginRight: 20 },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#181725', marginBottom: 5 },
  itemDesc: { fontSize: 14, color: '#7C7C7C' },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  itemPrice: { fontSize: 16, fontWeight: 'bold', color: '#181725' },
  footer: { 
    position: 'absolute', 
    bottom: 85, 
    left: 0, 
    right: 0, 
    padding: 20, 
    backgroundColor: '#fff',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 10,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20
  },
  addBtn: { backgroundColor: '#53B175', height: 67, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});