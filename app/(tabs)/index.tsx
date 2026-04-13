import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, FlatList, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  const exclusiveOffers = [
    { id: '1', name: 'Organic Bananas', description: '7pcs, Price', price: '$4.99', image: require('../../assets/banana.png') },
    { id: 'apple', name: 'Red Apple', description: '1kg, Price', price: '$4.99', image: require('../../assets/apple.png') },
  ];

  const bestSelling = [
    { id: '3', name: 'Bell Pepper Red', description: '1kg, Price', price: '$4.99', image: require('../../assets/pepper.png') },
    { id: '4', name: 'Ginger', description: '250gm, Price', price: '$4.99', image: require('../../assets/ginger.png') },
  ];

  const groceries = [
    { id: '5', name: 'Pulses', image: require('../../assets/pulses.png'), bgColor: '#FEF2E4' },
    { id: '6', name: 'Rice', image: require('../../assets/rice.png'), bgColor: '#E6F2F5' },
  ];

  const meatList = [
    { id: '7', name: 'Beef Bone', description: '1kg, Price', price: '$4.99', image: require('../../assets/beef.png') },
    { id: '8', name: 'Broiler Chicken', description: '1kg, Price', price: '$4.99', image: require('../../assets/chicken.png') },
  ];

  const renderProductCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.productCard}
      activeOpacity={0.8}
      onPress={() => item.id === 'apple' && router.push('/(screens)/product-detail')}
    >
      {/* SỬA TẠI ĐÂY: Bỏ {uri: ...} */}
      <Image source={item.image} style={styles.productImage} />
      
      <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.productDescription}>{item.description}</Text>
      <View style={styles.productFooter}>
        <Text style={styles.productPrice}>{item.price}</Text>
        <TouchableOpacity style={styles.plusBtn}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <Image source={require('../../assets/carot.png')} style={styles.headerCarrot} />
          <View style={styles.headerLocation}>
            <Ionicons name="location-sharp" size={20} color="#4C4F4D" />
            <Text style={styles.locationText}>Dhaka, Banassre</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#181725" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search Store" 
            placeholderTextColor="#7C7C7C" 
            style={styles.searchInput}
          />
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Image source={require('../../assets/banner.png')} style={styles.bannerImage} />
        </View>

        {/* Exclusive Offer */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Exclusive Offer</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
        </View>
        <FlatList horizontal data={exclusiveOffers} keyExtractor={item => item.id} renderItem={renderProductCard} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

        {/* Best Selling */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Best Selling</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
        </View>
        <FlatList horizontal data={bestSelling} keyExtractor={item => item.id} renderItem={renderProductCard} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

        {/* Groceries Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Groceries</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
        </View>
        <FlatList 
          horizontal 
          data={groceries} 
          keyExtractor={item => item.id} 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity style={[styles.groceryCard, { backgroundColor: item.bgColor }]}>
              {/* SỬA TẠI ĐÂY: Bỏ {uri: ...} */}
              <Image source={item.image} style={styles.groceryImage} />
              <Text style={styles.groceryName}>{item.name}</Text>
            </TouchableOpacity>
          )} 
        />
        <FlatList horizontal data={meatList} keyExtractor={item => item.id} renderItem={renderProductCard} showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.listContent, { marginTop: 15 }]} />
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingBottom: 110 },
  header: { alignItems: 'center', marginTop: 10, marginBottom: 15 },
  headerCarrot: { width: 35, height: 35, resizeMode: 'contain', marginBottom: 5 },
  headerLocation: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 16, fontWeight: '600', color: '#4C4F4D', marginLeft: 5 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F3F2', borderRadius: 15, paddingHorizontal: 15, height: 50, marginHorizontal: 20, marginBottom: 20 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, fontWeight: '600', color: '#181725' },
  bannerContainer: { marginHorizontal: 20, marginBottom: 20 },
  bannerImage: { width: '100%', height: 115, borderRadius: 15, resizeMode: 'cover' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginBottom: 15, marginTop: 10 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#181725' },
  seeAllText: { fontSize: 16, color: '#53B175', fontWeight: '600' },
  listContent: { paddingLeft: 20, paddingRight: 5 },
  productCard: { width: 160, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E2E2', borderRadius: 18, padding: 15, marginRight: 15 },
  productImage: { width: '100%', height: 80, resizeMode: 'contain', marginBottom: 15 },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#181725', marginBottom: 5 },
  productDescription: { fontSize: 14, color: '#7C7C7C', marginBottom: 15 },
  productFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 18, fontWeight: 'bold', color: '#181725' },
  plusBtn: { width: 45, height: 45, borderRadius: 17, backgroundColor: '#53B175', justifyContent: 'center', alignItems: 'center' },
  groceryCard: { flexDirection: 'row', alignItems: 'center', width: 240, height: 100, borderRadius: 18, padding: 15, marginRight: 15 },
  groceryImage: { width: 70, height: 70, resizeMode: 'contain', marginRight: 15 },
  groceryName: { fontSize: 18, fontWeight: 'bold', color: '#3E423F' },
});