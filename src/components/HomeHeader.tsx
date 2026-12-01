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

