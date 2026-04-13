import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProductDetailScreen() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={28} color="#181725" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="share-outline" size={28} color="#181725" />
          </TouchableOpacity>
        </View>
        
        {/* Ảnh to */}
        <View style={styles.imageContainer}>
          <Image source={require('../../assets/apple.png')} style={styles.productImage} />
        </View>
        
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Naturel Red Apple</Text>
            <TouchableOpacity>
              <Ionicons name="heart-outline" size={28} color="#7C7C7C" />
            </TouchableOpacity>
          </View>
          <Text style={styles.subtitle}>1kg, Price</Text>
          
          <View style={styles.priceRow}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))}>
                <Ionicons name="remove" size={28} color="#B3B3B3" />
              </TouchableOpacity>
              <View style={styles.quantityBox}>
                <Text style={styles.quantityText}>{quantity}</Text>
              </View>
              <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                <Ionicons name="add" size={28} color="#53B175" />
              </TouchableOpacity>
            </View>
            <Text style={styles.price}>$4.99</Text>
          </View>
          
          {/* Thông tin */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Product Detail</Text>
              <Ionicons name="chevron-down" size={24} color="#181725" />
            </View>
            <Text style={styles.description}>
              Apples Are Nutritious. Apples May Be Good For Weight Loss. Apples May Be Good For Your Heart, As Part Of A Healthful And Varied Diet.
            </Text>
          </View>

          <TouchableOpacity style={styles.expansionRow}>
            <Text style={styles.sectionTitle}>Nutritions</Text>
            <View style={styles.expansionRight}>
              <View style={styles.badge}><Text style={styles.badgeText}>100gr</Text></View>
              <Ionicons name="chevron-forward" size={24} color="#181725" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.expansionRow}>
            <Text style={styles.sectionTitle}>Review</Text>
            <View style={styles.expansionRight}>
              <View style={styles.stars}>
                {[1,2,3,4,5].map(i => <Ionicons key={i} name="star" size={16} color="#F3603F" />)}
              </View>
              <Ionicons name="chevron-forward" size={24} color="#181725" />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>Add To Basket</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, backgroundColor: '#F2F3F2' },
  iconBtn: { padding: 5 },
  imageContainer: { width: '100%', height: 300, backgroundColor: '#F2F3F2', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  productImage: { width: '80%', height: '80%', resizeMode: 'contain' },
  content: { paddingHorizontal: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#181725', flex: 1, marginRight: 10 },
  subtitle: { fontSize: 16, color: '#7C7C7C', marginTop: 5, marginBottom: 30 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center' },
  quantityBox: { width: 45, height: 45, borderRadius: 17, borderWidth: 1, borderColor: '#E2E2E2', justifyContent: 'center', alignItems: 'center', marginHorizontal: 15 },
  quantityText: { fontSize: 18, fontWeight: 'bold', color: '#181725' },
  price: { fontSize: 24, fontWeight: 'bold', color: '#181725' },
  section: { borderTopWidth: 1, borderColor: '#E2E2E2', paddingTop: 20, marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#181725' },
  description: { fontSize: 13, color: '#7C7C7C', lineHeight: 21 },
  expansionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderColor: '#E2E2E2', paddingVertical: 20 },
  expansionRight: { flexDirection: 'row', alignItems: 'center' },
  badge: { backgroundColor: '#EBEBEB', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, marginRight: 15 },
  badgeText: { fontSize: 10, color: '#7C7C7C', fontWeight: 'bold' },
  stars: { flexDirection: 'row', marginRight: 15 },
  addButton: { backgroundColor: '#53B175', borderRadius: 19, height: 65, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 30 },
  addButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});