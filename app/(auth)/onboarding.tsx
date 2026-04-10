import { useRouter } from 'expo-router';
import { ImageBackground, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function Onboarding() {
  const router = useRouter();

  const handleGetStarted = () => {
    // router.replace sẽ thay thế màn hình hiện tại, 
    // giúp người dùng không thể nhấn "Back" để quay lại Onboarding sau khi đã vào app
    router.replace('/(auth)/sign-in');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground 
        // Đảm bảo file ảnh này tồn tại trong thư mục assets của bạn
        source={require('../../assets/onboarding.png')} 
        style={styles.background}
      >
        <View style={styles.overlay}>
          {/* Logo củ cà rốt (tùy chọn - nếu bạn muốn giống hình mẫu nhất) */}
          <Text style={styles.title}>Welcome{'\n'}to our store</Text>
          <Text style={styles.subtitle}>Get your groceries in as fast as one hour</Text>
          
          <TouchableOpacity 
            style={styles.button} 
            activeOpacity={0.8} // Tạo hiệu ứng nhấn cho nút
            onPress={handleGetStarted}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  overlay: {
    // Thêm gradient giả lập hoặc màu nền mờ để chữ dễ đọc hơn trên ảnh
    backgroundColor: 'rgba(0,0,0,0.35)', 
    padding: 30,
    paddingBottom: 60,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 55,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    backgroundColor: Colors.primary,
    width: '100%',
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  }
});