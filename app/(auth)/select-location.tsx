import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function SelectLocationScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={28} />
      </TouchableOpacity>

      <Image 
         source={require('../../assets/local.png')} 
        style={styles.illustration} 
      />

      <Text style={styles.title}>Select Your Location</Text>
      <Text style={styles.subtitle}>Switch on your location to stay in tune with{'\n'}what's happening in your area</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Your Zone</Text>
        <TouchableOpacity style={styles.picker}>
          <Text style={styles.pickerText}>Banasree</Text>
          <Ionicons name="chevron-down" size={20} color={Colors.gray} />
        </TouchableOpacity>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Your Area</Text>
        <TouchableOpacity style={styles.picker}>
          <Text style={styles.pickerPlaceholder}>Types of your area</Text>
          <Ionicons name="chevron-down" size={20} color={Colors.gray} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={() => router.push('/(auth)/login')}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20, paddingTop: 60 },
  backBtn: { marginBottom: 20 },
  illustration: { width: 150, height: 150, alignSelf: 'center', marginBottom: 30, resizeMode: 'contain' },
  title: { fontSize: 26, fontWeight: 'bold', color: Colors.text, textAlign: 'center', marginBottom: 10 },
  subtitle: { fontSize: 16, color: Colors.gray, textAlign: 'center', lineHeight: 24, marginBottom: 40 },
  inputGroup: { marginBottom: 30 },
  label: { fontSize: 16, color: Colors.gray, fontWeight: '600', marginBottom: 10 },
  picker: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: Colors.border, paddingBottom: 10 },
  pickerText: { fontSize: 18, color: Colors.text },
  pickerPlaceholder: { fontSize: 18, color: Colors.gray },
  submitBtn: { backgroundColor: Colors.primary, padding: 20, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  submitText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});