import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

// Component tái sử dụng cho thẻ Sản phẩm
const ProductCard = ({ title, price, image }: any) => (
  <View style={styles.productCard}>
    <Image source={{ uri: image }} style={styles.productImage} />
    <Text style={styles.productTitle}>{title}</Text>
    <Text style={styles.productSubtitle}>1kg, Price</Text>
    <View style={styles.priceRow}>
      <Text style={styles.price}>${price}</Text>
      <TouchableOpacity style={styles.addButton}>
        <Ionicons name="add" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  </View>
);

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3137/3137044.png' }} style={{width: 30, height: 30}} />
        <Text style={styles.location}><Ionicons name="location" size={16}/> Dhaka, Banassre</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.gray} />
        <TextInput placeholder="Search Store" style={styles.searchInput} />
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>Fresh Vegetables</Text>
        <Text style={styles.bannerSubText}>Get Up To 40% OFF</Text>
      </View>

      {/* Section: Exclusive Offer */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Exclusive Offer</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        <ProductCard title="Organic Bananas" price="4.99" image="https://cdn-icons-png.flaticon.com/512/2909/2909808.png" />
        <ProductCard title="Red Apple" price="4.99" image="https://cdn-icons-png.flaticon.com/512/415/415733.png" />
      </ScrollView>

      {/* Section: Best Selling */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Best Selling</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        <ProductCard title="Bell Pepper Red" price="4.99" image="https://cdn-icons-png.flaticon.com/512/1155/1155093.png" />
        <ProductCard title="Ginger" price="2.99" image="https://cdn-icons-png.flaticon.com/512/1514/1514995.png" />
      </ScrollView>
      <View style={{height: 50}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 20 },
  header: { alignItems: 'center', marginTop: 50, marginBottom: 20 },
  location: { fontSize: 16, color: '#4A4A4A', marginTop: 8, fontWeight: 'bold' },
  searchContainer: { flexDirection: 'row', backgroundColor: '#F2F3F2', borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 20 },
  searchInput: { marginLeft: 10, flex: 1, fontSize: 16 },
  banner: { backgroundColor: '#E4F3EA', padding: 20, borderRadius: 15, height: 120, justifyContent: 'center', marginBottom: 20 },
  bannerText: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  bannerSubText: { color: Colors.primary, marginTop: 5 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
  seeAll: { color: Colors.primary, fontSize: 14, fontWeight: '600' },
  horizontalScroll: { paddingBottom: 20 },
  productCard: { width: 150, padding: 15, borderRadius: 18, borderWidth: 1, borderColor: Colors.border, marginRight: 15 },
  productImage: { width: 80, height: 80, alignSelf: 'center', marginBottom: 15 },
  productTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  productSubtitle: { color: Colors.gray, fontSize: 12, marginTop: 5, marginBottom: 15 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: 'bold' },
  addButton: { backgroundColor: Colors.primary, padding: 10, borderRadius: 12 }
});