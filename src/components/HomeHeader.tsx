import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ProgressRing from './ProgressRing';
import { colors, fonts, radius, shadow } from '../theme';
import { selectStats } from '../store/shoppingSlice';
import { HugeiconsIcon } from '@hugeicons/react-native'
import { WavingHand02Icon } from '@hugeicons/core-free-icons'

interface HomeHeaderProps {
  userName: string;
  stats: ReturnType<typeof selectStats>;
  onFilterPress: () => void;
}

// Picks the greeting based on the time of day
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

// Top of the home screen: greeting, avatar, summary card and the "My List" title
export default function HomeHeader({ userName, stats, onFilterPress }: HomeHeaderProps) {
  // Avatar shows the first two letters of the name
  const initials = userName.trim().slice(0, 2).toUpperCase();

  return (
    <View>
      <View style={styles.greetingRow}>
        <View style={styles.greetingText}>
          <Text accessibilityRole="header" style={styles.greeting}>
            {getGreeting()},{'\n'}
            {userName} <View>
              <HugeiconsIcon
                icon={WavingHand02Icon}
                size={34}
                color="black"
                strokeWidth={1.5}
              />
            </View>
          </Text>
          <Text style={styles.subtitle}>Here’s your shopping list.</Text>
        </View>
      </View>

      <View
        style={styles.summary}
        accessible
        accessibilityLabel={`${stats.total} items, ${stats.toBuy} to buy, ${stats.percent} percent purchased`}
      >
        <Ionicons name="bag-handle-outline" size={40} color={colors.accent} />

        <View style={styles.summaryText}>
          <Text style={styles.summaryTitle}>
            <Text style={styles.summaryNumber}>{stats.total}</Text> {stats.total === 1 ? 'Item' : 'Items'}
          </Text>
          <Text style={styles.summarySub}>{stats.toBuy} to buy</Text>
        </View>

        <ProgressRing percent={stats.percent} />
      </View>

      <View style={styles.listTitleRow}>

        <Pressable
          onPress={onFilterPress}
          hitSlop={10}
          style={styles.filterButton}
          accessibilityRole="button"
          accessibilityLabel="Filter and sort list"
        >
          <MaterialCommunityIcons name="filter-variant" size={28} color={colors.ink} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  greetingRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  greetingText: { flex: 1 },
  greeting: { fontFamily: fonts.extrabold, fontSize: 32, lineHeight: 38, letterSpacing: -0.8, color: colors.ink },
  subtitle: { fontFamily: fonts.regular, fontSize: 16, color: colors.muted, marginTop: 6 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.extrabold, fontSize: 17, color: colors.ink },
  summary: {
    ...shadow,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.large,
    padding: 16,
    marginTop: 20,
  },
  summaryText: { flex: 1, marginLeft: 14 },
  summaryTitle: { fontFamily: fonts.medium, fontSize: 18, color: colors.ink },
  summaryNumber: { fontFamily: fonts.extrabold, fontSize: 26 },
  summarySub: { fontFamily: fonts.regular, fontSize: 15, color: colors.muted, marginTop: 2 },
  listTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 26, marginBottom: 12 },
  listTitle: { fontFamily: fonts.extrabold, fontSize: 26, letterSpacing: -0.5, color: colors.ink },
  filterButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
