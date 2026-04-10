import { useRouter } from 'expo-router';
import { useEffect } from 'react';
// 1. Thêm 'Image' vào đây
import { Image, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/Colors';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(auth)/onboarding'); // Chuyển sang onboarding
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* 2. Thay thế dòng chữ bằng component Image */}
      {/* require(...) trỏ đến file ảnh trong thư mục assets */}
      <Image 
        source={require('../assets/logo.png')} // Đổi tên file ảnh của bạn ở đây
        style={styles.logoImage} // Thêm style để chỉnh kích thước
        resizeMode="contain" // Giúp ảnh không bị méo
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 3. Thêm style mới cho hình ảnh logo
  logoImage: {
    width: 200, // Chiều rộng của logo
    height: 100, // Chiều cao của logo
    marginBottom: 20, // Khoảng cách với dòng chữ dưới
  },
  subText: {
    fontSize: 14,
    color: '#fff',
    letterSpacing: 2,
  }
});