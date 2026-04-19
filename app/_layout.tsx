import { Stack } from 'expo-router';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';

export default function RootLayout() {
  const { width } = useWindowDimensions();
  
  // Kiểm tra nếu là Web và màn hình rộng hơn 768px (máy tính)
  const isWebMobileView = Platform.OS === 'web' && width > 768;

  return (
    <View style={styles.outerContainer}>
      <View style={[
        styles.innerContainer, 
        isWebMobileView && styles.webConstraints
      ]}>
        <Stack screenOptions={{ headerShown: false }}>
          {/* 1. Màn hình khởi đầu */}
          <Stack.Screen name="index" />
          
          {/* 2. Khai báo các Nhóm chính (Groups) */}
          {/* Thay vì liệt kê từng file, chỉ cần khai báo tên thư mục nhóm */}
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(screens)" options={{ headerShown: false }} />
          
          {/* 3. Các màn hình Modal đặc biệt (vẫn giữ lại vì cần options riêng) */}
          <Stack.Screen 
            name="(screens)/checkout" 
            options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }} 
          />
          <Stack.Screen 
            name="(screens)/order-accepted" 
            options={{ presentation: 'modal', animation: 'slide_from_bottom' }} 
          />
          <Stack.Screen 
            name="(screens)/error" 
            options={{ presentation: 'transparentModal', animation: 'fade' }} 
          />
        </Stack>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#E2E2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#fff',
  },
  webConstraints: {
    maxWidth: 450, 
    maxHeight: 900, 
    marginVertical: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
});