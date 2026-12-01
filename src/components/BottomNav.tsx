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

export default function BottomNav({ activeTab, onChange }: BottomNavProps) {
  const insets = useSafeAreaInsets();

  // Same width as the main app column, so the nav lines up with the content above it
  const { contentWidth } = useResponsive();

  // The selected tab shows a filled icon, the others show an outline icon.
  return (
    <View
      style={[styles.bar, { maxWidth: contentWidth, paddingBottom: Math.max(insets.bottom, 8) }]}
      accessibilityRole="tablist"
    >
     <View style={styles.row}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <Pressable
              key={tab.key}
              onPress={() => onChange(tab.key)}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: isActive }}
              style={styles.tabWrapper}
            >
              <View style={[styles.tab, isActive && styles.tabActive]}>
                <Ionicons name={isActive ? tab.icon : tab.iconOutline} size={24} color={colors.ink} />
                <Text style={[styles.label, isActive && styles.labelActive]}>{tab.label}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The bar fills the width of the app column (maxWidth is set above)
  bar: {
    width: '100%',
    backgroundColor: colors.bg,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
  },
  // Tabs are spread evenly across the full bar
  row: { width: '100%', flexDirection: 'row', paddingHorizontal: 12 },
  tabWrapper: { flex: 1, alignItems: 'center' },
  tab: {
    minWidth: 76,
    minHeight: 56,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabActive: { backgroundColor: colors.accentSoft },
  label: { fontFamily: fonts.medium, fontSize: 12, color: colors.ink },
  labelActive: { fontFamily: fonts.bold },
});