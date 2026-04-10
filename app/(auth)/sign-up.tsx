import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function SignUpScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/carot.png')}  style={styles.logo} />
      
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>Enter your credentials to continue</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Username</Text>
        <TextInput style={styles.input} placeholder="Afsar Hossen Shuvo" />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <View style={styles.rowInput}>
          <TextInput style={[styles.input, { flex: 1, borderBottomWidth: 0, marginBottom: 0 }]} placeholder="imshuvo97@gmail.com" keyboardType="email-address" />
          <Ionicons name="checkmark" size={24} color={Colors.primary} />
        </View>
        <View style={styles.divider} />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <View style={styles.rowInput}>
          <TextInput style={[styles.input, { flex: 1, borderBottomWidth: 0, marginBottom: 0 }]} placeholder="********" secureTextEntry={!showPassword} />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color={Colors.gray} />
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />
      </View>

      <Text style={styles.termsText}>
        By continuing you agree to our <Text style={styles.termsLink}>Terms of Service</Text> and <Text style={styles.termsLink}>Privacy Policy.</Text>
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.signupText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20 },
  logo: { width: 40, height: 40, alignSelf: 'center', marginTop: 50, marginBottom: 50 },
  title: { fontSize: 26, fontWeight: 'bold', color: Colors.text, marginBottom: 10 },
  subtitle: { fontSize: 16, color: Colors.gray, marginBottom: 40 },
  inputContainer: { marginBottom: 25 },
  label: { fontSize: 16, color: Colors.gray, fontWeight: '600', marginBottom: 10 },
  input: { fontSize: 18, borderBottomWidth: 1, borderBottomColor: Colors.border, paddingBottom: 10, color: Colors.text },
  rowInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  divider: { height: 1, backgroundColor: Colors.border, marginTop: 5 },
  termsText: { fontSize: 14, color: Colors.gray, lineHeight: 22, marginBottom: 30 },
  termsLink: { color: Colors.primary },
  button: { backgroundColor: Colors.primary, padding: 20, borderRadius: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { fontSize: 14, color: Colors.text, fontWeight: '600' },
  signupText: { fontSize: 14, color: Colors.primary, fontWeight: 'bold' }
});