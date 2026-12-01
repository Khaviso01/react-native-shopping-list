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
