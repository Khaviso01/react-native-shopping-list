import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Geist_400Regular,
  Geist_500Medium,
  Geist_600SemiBold,
  Geist_700Bold,
  Geist_800ExtraBold,
} from '@expo-google-fonts/geist';

import { store } from './src/store/store';
import { hydrateItems, showNotice } from './src/store/shoppingSlice';
import { hydrateSettings } from './src/store/settingsSlice';
import { loadPersisted, attachPersistence } from './src/store/persistence';
import HomeScreen from './src/screens/HomeScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import BottomNav, { TabKey } from './src/components/BottomNav';
import Toast from './src/components/Toast';
import { colors } from './src/theme';
import useResponsive from './src/hooks/useResponsive';

// Which component to show for each tab
const SCREENS: Record<TabKey, React.ComponentType> = {
  home: HomeScreen,
  history: HistoryScreen,
  settings: SettingsScreen,
};

// The main layout: current screen, bottom tabs and the toast message
function MainLayout() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const { contentWidth } = useResponsive();

  const Screen = SCREENS[activeTab];

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <View style={[styles.column, { maxWidth: contentWidth }]}>
        <Screen />
      </View>
      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
      <Toast />
    </SafeAreaView>
  );
}

export default function App() {
  // Load the Geist font files
  const [fontsLoaded] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_700Bold,
    Geist_800ExtraBold,
  });

  // True once the saved list has been loaded from the device
  const [dataLoaded, setDataLoaded] = useState(false);

  // Runs once when the app starts: load saved data, then start saving changes
  useEffect(() => {
    let stopSaving: (() => void) | undefined;

    async function loadSavedData() {
      try {
        const saved = await loadPersisted();
        if (saved) {
          store.dispatch(hydrateItems(saved.items));
          store.dispatch(hydrateSettings({ userName: saved.userName }));
        }
      } catch {
        store.dispatch(showNotice({ type: 'error', message: 'We couldn’t load your saved list. Starting fresh.' }));
      }

      // Start saving only after loading, so an empty list never overwrites saved data
      stopSaving = attachPersistence(store, undefined, () => {
        store.dispatch(showNotice({ type: 'error', message: 'We couldn’t save your changes on this device.' }));
      });

      setDataLoaded(true);
    }

    loadSavedData();

    // Clean up when the app closes
    return () => {
      if (stopSaving) stopSaving();
    };
  }, []);

  // Wait for the fonts and saved data before showing the app
  const isReady = fontsLoaded && dataLoaded;

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <StatusBar style="dark" />
        {isReady ? (
          <MainLayout />
        ) : (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.accent} />
          </View>
        )}
      </Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, alignItems: 'center' },
  column: { flex: 1, width: '100%' },
  loading: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
});
