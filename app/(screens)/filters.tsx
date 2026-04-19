import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// 1. Định nghĩa kiểu dữ liệu cho Props của CheckboxItem
interface CheckboxItemProps {
  label: string;
  isChecked: boolean;
  onPress: () => void;
  checkboxColor: string;
}

const CheckboxItem: React.FC<CheckboxItemProps> = ({ label, isChecked, onPress, checkboxColor }) => (
  <TouchableOpacity style={styles.checkboxContainer} onPress={onPress} activeOpacity={0.7}>
    <View style={[
      styles.checkbox, 
      isChecked ? { backgroundColor: checkboxColor, borderColor: checkboxColor } : { borderColor: '#B1B1B1' }
    ]}>
      {isChecked && <Ionicons name="checkmark" size={16} color="#fff" />}
    </View>
    <Text style={[styles.checkboxLabel, isChecked && { color: checkboxColor }]}>{label}</Text>
  </TouchableOpacity>
);

export default function FiltersScreen() {
  const router = useRouter();
  
  // 2. Định nghĩa kiểu dữ liệu cho State (mảng các chuỗi)
  const [categories, setCategories] = useState<string[]>(['Eggs']);
  const [brands, setBrands] = useState<string[]>(['Cocola']);

  const toggleCategory = (cat: string) => {
    setCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const toggleBrand = (brand: string) => {
    setBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={28} color="#181725" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filters</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.contentWrapper}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.sectionTitle}>Categories</Text>
          {['Eggs', 'Noodles & Pasta', 'Chips & Crisps', 'Fast Food'].map((item) => (
            <CheckboxItem 
              key={item} 
              label={item} 
              isChecked={categories.includes(item)} 
              onPress={() => toggleCategory(item)} 
              checkboxColor="#53B175" 
            />
          ))}

          <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Brand</Text>
          {['Individual Collection', 'Cocola', 'Ifad', 'Kazi Farmas'].map((item) => (
            <CheckboxItem 
              key={item} 
              label={item} 
              isChecked={brands.includes(item)} 
              onPress={() => toggleBrand(item)} 
              checkboxColor="#53B175" 
            />
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.applyBtn} onPress={() => router.back()}>
            <Text style={styles.applyBtnText}>Apply Filter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? 40 : 10 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 20 },
  closeBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#181725' },
  contentWrapper: { flex: 1, backgroundColor: '#F2F3F2', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  scrollContent: { padding: 25, paddingBottom: 100 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', color: '#181725', marginBottom: 20 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkbox: { width: 24, height: 24, borderRadius: 8, borderWidth: 1.5, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  checkboxLabel: { fontSize: 16, color: '#181725' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#F2F3F2', paddingBottom: Platform.OS === 'ios' ? 40 : 20 },
  applyBtn: { backgroundColor: '#53B175', height: 67, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  applyBtnText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});