import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    FlatList,
    Image,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function BeveragesScreen() {
  const router = useRouter();

  // Dữ liệu sản phẩm (Khuyên dùng require để ảnh hiện ngay lập tức)
  const products = [
    { 
      id: '1', 
      name: 'Diet Coke', 
      description: '355ml, Price', 
      price: '$1.99', 
      image: require('../../assets/coke.png') 
    },
    { 
      id: '2', 
      name: 'Sprite Can', 
      description: '325ml, Price', 
      price: '$1.50', 
      image: require('../../assets/sprite.png') 
    },
    { 
      id: '3', 
      name: 'Apple & Grape Juice', 
      description: '2L, Price', 
      price: '$15.99', 
      image: require('../../assets/apple_juice.png') 
    },
    { 
      id: '4', 
      name: 'Orange Juice', 
      description: '2L, Price', 
      price: '$15.99', 
      image: require('../../assets/orange_juice.png') 
    },
    { 
      id: '5', 
      name: 'Coca Cola Can', 
      description: '325ml, Price', 
      price: '$4.99', 
      image: require('../../assets/coca.png') 
    },
    { 
      id: '6', 
      name: 'Pepsi Can', 
      description: '330ml, Price', 
      price: '$4.99', 
      image: require('../../assets/pepsi.png') 
    },
  ];

  const renderProductItem = ({ item }) => {
    // Logic xử lý nguồn ảnh: Tự động nhận diện require (number) hoặc URL (string)
    const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;

    return (
      <TouchableOpacity style={styles.productCard} activeOpacity={0.8}>
        <View style={styles.imageContainer}>
          <Image 
            source={imageSource} 
            style={styles.productImage} 
            resizeMode="contain" 
          />
        </View>
        
        <View style={styles.infoContainer}>
          <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
          <Text style={styles.productDescription}>{item.description}</Text>
        </View>

        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>{item.price}</Text>
          <TouchableOpacity style={styles.plusBtn}>
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={28} color="#181725" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beverages</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={24} color="#181725" />
        </TouchableOpacity>
      </View>

      {/* Danh sách sản phẩm */}
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.gridColumns}
        renderItem={renderProductItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? 40 : 0 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 15, 
    paddingBottom: 15, 
    borderBottomWidth: 1, 
    borderColor: '#E2E2E2' 
  },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#181725' },
  filterBtn: { padding: 5 },
  gridContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 30 },
  gridColumns: { justifyContent: 'space-between' },
  productCard: { 
    width: '47.5%', 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#E2E2E2', 
    borderRadius: 18, 
    padding: 15, 
    marginBottom: 15,
    justifyContent: 'space-between'
  },
  imageContainer: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  productImage: { 
    width: '100%', 
    height: '100%',
  },
  infoContainer: {
    minHeight: 80, // Giữ cho các card có chiều cao đồng nhất
  },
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
});