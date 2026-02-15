import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FinanceProvider } from './src/context/FinanceContext';
import { AuthProvider } from './src/context/AuthContext';
import { SettingsProvider } from './src/context/SettingsContext';
import { Navigation } from './src/Navigation';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator, Platform } from 'react-native';
import { theme } from './src/theme';
import { Ionicons } from '@expo/vector-icons';
import mobileAds from 'react-native-google-mobile-ads';

// Web Infrastructure Fix: Local Font Strategy
if (Platform.OS === 'web') {
  try {
    // 1. Google AdSense
    const adScript = document.createElement('script');
    adScript.async = true;
    adScript.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5301344158860691";
    adScript.crossOrigin = "anonymous";
    document.head.appendChild(adScript);

    // 2. Ionicons - Optimization: useFonts handles the local 'Ionicons' family automatically.
    // We only provide a CSS insurance rule to force the font and a CDN fallback.
    const iconFontStyles = `
      @font-face {
        font-family: 'Ionicons-CDN';
        src: url('https://unpkg.com/ionicons@6.1.1/dist/ionicons/fonts/ionicons.ttf') format('truetype');
      }
      .ionicon, [data-icon], [style*="Ionicons"], [style*="ionicons"] {
        font-family: 'Ionicons', 'Ionicons-CDN', sans-serif !important;
        font-style: normal;
        font-weight: normal;
        font-variant: normal;
        font-size: inherit;
        text-rendering: auto;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    `;
    const styleTag = document.createElement('style');
    styleTag.innerHTML = iconFontStyles;
    document.head.appendChild(styleTag);
  } catch (e) {
    console.warn("Web injection failed:", e);
  }
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'Ionicons': require('./assets/fonts/ionicons.ttf'),
  });

  React.useEffect(() => {
    if (Platform.OS !== 'web') {
      mobileAds()
        .initialize()
        .then(adapterStatuses => {
          console.log('AdMob initialized:', adapterStatuses);
        })
        .catch(err => {
          console.warn('AdMob initialization failed:', err);
        });
    }
  }, []);

  // Log error but don't crash
  if (fontError) {
    console.warn("Font loading error:", fontError);
  }

  // Still show a quick spinner if loading, but if it takes too long on web it fails gracefully
  if (!fontsLoaded && Platform.OS !== 'web') {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  // Web fallback to avoid white screen
  if (!fontsLoaded && Platform.OS === 'web') {
    console.log("Web fonts still loading... rendering anyway.");
  }

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <AuthProvider>
          <FinanceProvider>
            <StatusBar style="light" />
            <Navigation />
          </FinanceProvider>
        </AuthProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
