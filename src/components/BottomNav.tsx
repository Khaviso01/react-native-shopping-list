import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius } from '../theme';
import useResponsive from '../hooks/useResponsive';

// Supported bottom navigation destinations
export type TabKey = 'home' | 'history' | 'settings';

// Ionicons glyph name union derived from component props
type IconName = React.ComponentProps<typeof Ionicons>['name'];

// The three tabs at the bottom of the screen (each has a filled and an outline icon)
const TABS: { key: TabKey; label: string; icon: IconName; iconOutline: IconName }[] = [
  { key: 'home', label: 'Home', icon: 'home', iconOutline: 'home-outline' },
  { key: 'history', label: 'History', icon: 'time', iconOutline: 'time-outline' },
  { key: 'settings', label: 'Settings', icon: 'settings', iconOutline: 'settings-outline' },
];

// Props for controlling the active destination and tab switch handler
interface BottomNavProps {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}