import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { selectItems, toggleItem, deleteItem, clearPurchased, Item } from '../store/shoppingSlice';
import ConfirmDialog from '../components/ConfirmDialog';
import { colors, fonts, radius, shadow } from '../theme';
import useResponsive from '../hooks/useResponsive';

// Turns a timestamp into a short date like "12 Mar"
const formatDate = (timestamp: number | null) =>
  timestamp ? new Date(timestamp).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '';

// Shows everything you have already bought
export default function HistoryScreen() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const { pad } = useResponsive();
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Only purchased items, most recently bought first
  const purchasedItems = items
    .filter((item) => item.purchased)
    .sort((a, b) => (b.purchasedAt ?? 0) - (a.purchasedAt ?? 0));

  const count = purchasedItems.length;

  // Title, count and the "Clear purchased" button
  const header = (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={styles.title}>History</Text>
      <Text style={styles.subtitle}>
        {count} purchased {count === 1 ? 'item' : 'items'}
      </Text>

      {count > 0 && (
        <Pressable
          onPress={() => setConfirmOpen(true)}
          style={styles.clearButton}
          accessibilityRole="button"
          accessibilityLabel="Clear all purchased items"
        >
          <Ionicons name="trash-outline" size={18} color={colors.danger} />
          <Text style={styles.clearText}>Clear purchased</Text>
        </Pressable>
      )}
    </View>
  );