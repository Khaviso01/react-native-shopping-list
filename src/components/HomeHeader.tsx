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
      
    </View>
  );
}