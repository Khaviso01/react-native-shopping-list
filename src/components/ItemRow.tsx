import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, shadow } from '../theme';
import type { Item } from '../store/shoppingSlice';

interface ItemRowProps {
  item: Item;
  width: number;
  onToggle: (id: string) => void;
  onOpenMenu: (item: Item) => void;
}

// One row in the shopping list:
// checkbox + name/details, quantity chip, and a ⋮ menu button.
export default function ItemRow({ item, width, onToggle, onOpenMenu }: ItemRowProps) {
  // Text read out by screen readers
  const label = `${item.name}, quantity ${item.quantity}${item.note ? `, ${item.note}` : ''}`;

  // Layout: tapping the left side ticks the item, the chip shows the quantity
  // and the button opens the edit / delete menu.
  return (
    <View style={[styles.card, { width }]}>
      
    </View>
  );
}