import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
// Import thêm Platform
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function VerificationScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={28} />
      </TouchableOpacity>

      <Text style={styles.title}>Enter your 4-digit code</Text>
      <Text style={styles.label}>Code</Text>

      <TextInput 
        style={styles.input} 
        placeholder="- - - -" 
        keyboardType="number-pad" 
        maxLength={4}
        autoFocus
        // Khử đường kẻ mặc định trên Android
        underlineColorAndroid="transparent"
      />

      <View style={styles.bottomRow}>
        <TouchableOpacity>
          <Text style={styles.resendText}>Resend Code</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.fab} onPress={() => router.push('/(auth)/select-location')}>
          <Ionicons name="chevron-forward" size={30} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20, paddingTop: 60 },
  backBtn: { marginBottom: 40 },
  title: { fontSize: 26, fontWeight: 'bold', color: Colors.text, marginBottom: 30 },
  label: { fontSize: 16, color: Colors.gray, fontWeight: '600', marginBottom: 10 },
  input: { 
    fontSize: 24, 
    borderBottomWidth: 1, 
    borderBottomColor: Colors.border, 
    paddingBottom: 10, 
    letterSpacing: 5,
    // --- KHỬ Ô ĐEN VÀ KHUNG VIỀN ---
    paddingVertical: 0, 
    borderWidth: 0,
    backgroundColor: 'transparent',
    ...Platform.select({
      web: {
        outlineStyle: 'none', // Xóa khung đen/xanh khi focus trên Web
        boxShadow: 'none',
      },
    }),
  },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', marginBottom: 40 },
  resendText: { fontSize: 16, color: Colors.primary, fontWeight: '600' },
  fab: { 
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