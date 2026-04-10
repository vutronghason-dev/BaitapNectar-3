import { Ionicons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

const categories = [
  { id: '1', name: 'Fresh Fruits\n& Vegetable', color: '#53B175', bg: 'rgba(83, 177, 117, 0.1)' },
  { id: '2', name: 'Cooking Oil\n& Ghee', color: '#F8A44C', bg: 'rgba(248, 164, 76, 0.1)' },
  { id: '3', name: 'Meat & Fish', color: '#F7A593', bg: 'rgba(247, 165, 147, 0.1)' },
  { id: '4', name: 'Bakery & Snacks', color: '#D3B0E0', bg: 'rgba(211, 176, 224, 0.1)' },
  // Thêm các danh mục khác...
];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Find Products</Text>
      
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.gray} />
        <TextInput placeholder="Search Store" style={styles.searchInput} />
      </View>

      <FlatList
        data={categories}
        numColumns={2}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: item.bg, borderColor: item.color }]}>
            {/* Thêm thẻ Image ở đây nếu có ảnh thật */}
            <Text style={[styles.cardText, { color: Colors.text }]}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 20, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', alignSelf: 'center', marginBottom: 20 },
  searchContainer: { flexDirection: 'row', backgroundColor: '#F2F3F2', borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 20 },
  searchInput: { marginLeft: 10, flex: 1, fontSize: 16 },
  row: { justifyContent: 'space-between', marginBottom: 15 },
  card: { flex: 1, height: 180, marginHorizontal: 5, borderRadius: 18, borderWidth: 1, justifyContent: 'center', alignItems: 'center', padding: 15 },
  cardText: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginTop: 20 }
});