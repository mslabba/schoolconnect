import { ActionSheetProvider } from '@expo/react-native-action-sheet';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ActionSheetProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="messages" 
            options={{ 
              headerShown: true,
              headerTitle: "Messages",
              headerTintColor: 'rgb(78, 113, 149)',
              headerBackTitle: "Back",
            }} 
          />
          <Stack.Screen name="student-details" 
            options={{ 
              headerShown: true,
              headerTitle: "Student Details",
              headerTintColor: 'rgb(78, 113, 149)',
              headerBackTitle: "Back",
            }} 
          />
          <Stack.Screen 
            name="message-details" 
            options={{ 
              headerShown: true,
              headerTitle: "Message Details",
              headerTintColor: 'rgb(78, 113, 149)',
              headerBackTitle: "Back",
            }} 
          />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ActionSheetProvider>
  );
}
