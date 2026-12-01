import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ProgressRing from './ProgressRing';
import { colors, fonts, radius, shadow } from '../theme';
import { selectStats } from '../store/shoppingSlice';

// Props for rendering the user greeting, shopping progress summary, and filter action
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
                        {userName} 👋
                    </Text>
                    <Text style={styles.subtitle}>Here’s your shopping list.</Text>
                </View>

                <View style={styles.avatar} accessibilityLabel={`Signed in as ${userName}`}>
                    <Text style={styles.avatarText}>{initials}</Text>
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
                <Text accessibilityRole="header" style={styles.listTitle}>My List</Text>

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