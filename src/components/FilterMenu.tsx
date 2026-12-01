import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ModalShell from './ModalShell';
import Button from './Button';
import { colors, fonts, radius } from '../theme';

// Supported shopping list filter modes
export type FilterKey = 'all' | 'toBuy' | 'purchased';

// Supported shopping list sort orders
export type SortKey = 'newest' | 'az';

// The choices shown in the menu
export const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All items' },
  { key: 'toBuy', label: 'To buy' },
  { key: 'purchased', label: 'Purchased' },
];

// Sort choices shown in the list filter and sort modal
export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'newest', label: 'Newest first' },
  { key: 'az', label: 'A to Z' },
];

// Props for a generic selectable option group
interface OptionGroupProps<Key extends string> {
  title: string;
  options: { key: Key; label: string }[];
  selected: Key;
  onSelect: (key: Key) => void;
}