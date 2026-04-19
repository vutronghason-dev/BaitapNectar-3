import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// 1. Định nghĩa kiểu dữ liệu cho một Danh mục (Category)
interface Category {
  id: string;
  name: string;
  image: any; // any dùng cho cả require() và {uri: string}
  bgColor: string;
  borderColor: string;
}

export default function ExploreScreen() {
  const router = useRouter();
  
  // 2. Định nghĩa kiểu dữ liệu cho state tìm kiếm
  const [query, setQuery] = useState<string>('');

  const handleSearch = () => {
    if (query.trim().length > 0) {
      // Ép kiểu pathname nếu cần hoặc sử dụng string đơn giản
      router.push({
        pathname: '/(screens)/search-result' as any,
        params: { q: query.trim() }
      });
    }
  };

  // 3. Khai báo mảng categories với kiểu Category[]
  const categories: Category[] = [
    { 
        id: '1', 
        name: 'Fresh Fruits & Vegetable', 
        image: require('../../assets/fruit.png'), 
        bgColor: '#E6F9F2', 
        borderColor: '#53B175' 
    },
    { 
        id: '2', 
        name: 'Cooking Oil & Ghee', 
        image: require('../../assets/oil.png'), 
        bgColor: '#FFFAF0', 
        borderColor: '#F8A44C' 
    },
    { 
        id: '3', 
        name: 'Meat & Fish', 
        image: require('../../assets/fish.png'), 
        bgColor: '#FFE6F1', 
        borderColor: '#F7A593' 
    },
    { 
        id: '4', 
        name: 'Bakery & Snacks', 
        image: require('../../assets/bread.png'), 
        bgColor: '#F2EAFA', 
        borderColor: '#D3B0E0' 
    },
    { 
        id: '5', 
        name: 'Dairy & Eggs', 
        image: require('../../assets/egg.png'), 
        bgColor: '#FFF9E6', 
        borderColor: '#FDE598' 
    },
    { 
        id: 'beverages', 
        name: 'Beverages', 
        image: require('../../assets/beverages.png'), 
        bgColor: '#E6F1FA', 
        borderColor: '#B7DFF5' 
    },
    { 
        id: '7', 
        name: 'Pulses', 
        image: require('../../assets/pulses.png'), 
        bgColor: '#FDF7E6', 
        borderColor: '#D3B0E0' 
    },
    { 
        id: '8', 
        name: 'Rice', 
        image: require('../../assets/rice.png'), 
        bgColor: '#E6F2F5', 
        borderColor: '#53B175' 
    },
  ];

  // 4. Khai báo kiểu dữ liệu cho renderItem
  const renderCategoryItem = ({ item }: { item: Category }) => {
    const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;

    return (
      <TouchableOpacity
        style={[
          styles.categoryCard,
          { backgroundColor: item.bgColor, borderColor: item.borderColor },
        ]}
        activeOpacity={0.8}
        onPress={() => item.id === 'beverages' && router.push('/(screens)/beverages' as any)}
      >
        <Image 
          source={imageSource} 
          style={styles.categoryImage} 
          resizeMode="contain" 
        />
        <Text style={styles.categoryName}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Find Products</Text>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#7C7C7C" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          placeholder="Search Store"
          placeholderTextColor="#7C7C7C"
          style={styles.searchInput}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {query !== '' && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={20} color="#7C7C7C" />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={categories}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.gridColumns}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#181725',
    textAlign: 'center',
    marginVertical: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F3F2',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
    color: '#181725',
    ...Platform.select({
      web: {
        outlineStyle: 'none' as any,
      },
    }),
  },
  gridContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  gridColumns: {
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '47.5%', 
    height: 190,
    borderRadius: 18,
    borderWidth: 1,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryImage: {
    width: '80%',
    height: 80,
    marginBottom: 15,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#181725',
    textAlign: 'center',
    lineHeight: 20,
  },
});