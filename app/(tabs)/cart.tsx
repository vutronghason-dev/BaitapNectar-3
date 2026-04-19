import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Image, Platform, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CART_ITEMS } from '../../data';

export default function CartScreen() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState(CART_ITEMS);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.qty), 0).toFixed(2);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return { ...item, qty: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  const renderCartItem = ({ item }) => {
    // SỬA TẠI ĐÂY: Xử lý nguồn ảnh linh hoạt để tránh lỗi hình ảnh không hiển thị
    const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;

    return (
      <View style={styles.cartItem}>
        {/* SỬA TẠI ĐÂY: Sử dụng imageSource đã xử lý */}
        <Image source={imageSource} style={styles.itemImage} />
        
        <View style={styles.itemDetails}>
          <View style={styles.itemHeader}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.description}</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="close" size={24} color="#B3B3B3" />
            </TouchableOpacity>
          </View>
          <View style={styles.itemActionsRow}>
            <View style={styles.qtyContainer}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.qtyBtn}>
                <Ionicons name="remove" size={24} color="#B3B3B3" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{item.qty}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.qtyBtn}>
                <Ionicons name="add" size={24} color="#53B175" />
              </TouchableOpacity>
            </View>
            <Text style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Cart</Text>
      <View style={styles.divider} />
      
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
      />

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.checkoutBtn}
          onPress={() => router.push('/(screens)/checkout')}
        >
          <Text style={styles.checkoutText}>Go to Checkout</Text>
          <View style={styles.totalBadge}>
            <Text style={styles.totalText}>${calculateTotal()}</Text>
          </View>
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
  itemSeparator: { height: 1, backgroundColor: '#E2E2E2', marginVertical: 15 },
  cartItem: { flexDirection: 'row', alignItems: 'center', marginTop: 15 },
  itemImage: { width: 70, height: 70, resizeMode: 'contain', marginRight: 20 },
  itemDetails: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#181725', marginBottom: 5 },
  itemDesc: { fontSize: 14, color: '#7C7C7C' },
  itemActionsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qtyContainer: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 35, height: 35, borderRadius: 12, borderWidth: 1, borderColor: '#E2E2E2', justifyContent: 'center', alignItems: 'center' },
  qtyText: { fontSize: 16, fontWeight: '600', color: '#181725', marginHorizontal: 15 },
  itemPrice: { fontSize: 18, fontWeight: 'bold', color: '#181725' },
  // Vị trí footer được căn chỉnh để không bị khuất bởi Tab Bar
  footer: { 
    position: 'absolute', 
    bottom: 85, 
    left: 0, 
    right: 0, 
    padding: 20, 
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f2f2f2'
  },
  checkoutBtn: { backgroundColor: '#53B175', height: 67, borderRadius: 19, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: '600', flex: 1, textAlign: 'center' },
  totalBadge: { backgroundColor: '#489E67', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, position: 'absolute', right: 20 },
  totalText: { color: '#fff', fontSize: 12, fontWeight: '600' }
});