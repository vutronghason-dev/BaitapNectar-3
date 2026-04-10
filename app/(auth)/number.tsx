import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function NumberScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={28} />
      </TouchableOpacity>

      <Text style={styles.title}>Enter your mobile number</Text>
      <Text style={styles.label}>Mobile Number</Text>

      <View style={styles.inputContainer}>
        <Image source={require('../../assets/flag.png')} style={styles.flag} />
        <Text style={styles.prefix}>+880</Text>
        <TextInput 
          style={styles.input} 
          autoFocus 
          keyboardType="phone-pad"
          // Xóa đường gạch chân mặc định của Android
          underlineColorAndroid="transparent" 
          // Ngăn chặn các hiệu ứng tự động của trình duyệt web
          autoCapitalize="none"
        />
      </View>

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/(auth)/verification')}>
        <Ionicons name="chevron-forward" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20, paddingTop: 60 },
  backBtn: { marginBottom: 40 },
  title: { fontSize: 26, fontWeight: 'bold', color: Colors.text, marginBottom: 30 },
  label: { fontSize: 16, color: Colors.gray, fontWeight: '600', marginBottom: 10 },
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: Colors.border, 
    paddingBottom: 10 
  },
  flag: { width: 30, height: 20, marginRight: 10 },
  prefix: { fontSize: 18, fontWeight: '600', marginRight: 10 },
  input: { 
    flex: 1, 
    fontSize: 18,
    color: Colors.text,
    // --- KHỬ Ô ĐEN VÀ KHUNG VIỀN CHO CẢ MOBILE & WEB ---
    paddingVertical: 0,      // Xóa khoảng cách mặc định trên Android/iOS
    borderWidth: 0,          // Chắc chắn không có border
    backgroundColor: 'transparent',
    ...Platform.select({
      web: {
        outlineStyle: 'none', // Xóa khung highlight khi nhấn vào trên Web
        boxShadow: 'none',    // Một số trình duyệt web thêm shadow
      },
    }),
    // --------------------------------------------------
  },
  fab: { 
    position: 'absolute', 
    bottom: 40, 
    right: 20, 
    width: 65, 
    height: 65, 
    borderRadius: 32.5, 
    backgroundColor: Colors.primary, 
    justifyContent: 'center', 
    alignItems: 'center', 
    shadowColor: Colors.primary, 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 10 
  }
});