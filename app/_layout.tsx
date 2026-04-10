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
          {/* Màn hình khởi đầu */}
          <Stack.Screen name="index" />
          
          {/* Liệt kê chi tiết các màn hình trong nhóm (auth) để tránh lỗi Route */}
          <Stack.Screen name="(auth)/onboarding" />
          <Stack.Screen name="(auth)/sign-in" />
          <Stack.Screen name="(auth)/number" />
          <Stack.Screen name="(auth)/verification" />
          <Stack.Screen name="(auth)/select-location" />
          <Stack.Screen name="(auth)/login" />
          <Stack.Screen name="(auth)/sign-up" />
          
          {/* Khai báo nhóm (tabs) */}
          <Stack.Screen name="(tabs)/index" />
          <Stack.Screen name="(tabs)/explore" />
          <Stack.Screen name="(tabs)/cart" />
          <Stack.Screen name="(tabs)/favorites" />
          <Stack.Screen name="(tabs)/account" />
          
          {/* Nhóm màn hình Phụ trong (screens) */}
          <Stack.Screen name="(screens)/product-detail" />
          <Stack.Screen name="(screens)/beverages" />
          <Stack.Screen name="(screens)/filters" />
          <Stack.Screen name="(screens)/search-result" />
          
          {/* Các màn hình Modal cấu hình đặc biệt */}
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