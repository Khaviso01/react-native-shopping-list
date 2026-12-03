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

  // Shown when nothing has been bought yet
  const emptyMessage = (
    <View style={styles.empty}>
      <Ionicons name="time-outline" size={44} color={colors.muted} />
      <Text style={styles.emptyTitle}>No purchases yet</Text>
      <Text style={styles.emptyText}>Items you check off on Home will show up here.</Text>
    </View>
  );

  // One row per purchased item, with "move back" and "delete" buttons
  const renderRow = ({ item }: { item: Item }) => (
    <View style={styles.row}>
      <View style={styles.rowText}>
        <Text numberOfLines={1} style={styles.rowName}>
          {item.name}  ×{item.quantity}
        </Text>
        <Text style={styles.rowDate}>Bought {formatDate(item.purchasedAt)}</Text>
      </View>

      <Pressable
        onPress={() => dispatch(toggleItem(item.id))}
        style={styles.iconButton}
        accessibilityRole="button"
        accessibilityLabel={`Move ${item.name} back to your list`}
      >
        <Ionicons name="arrow-undo-outline" size={22} color={colors.ink} />
      </Pressable>

      <Pressable
        onPress={() => dispatch(deleteItem(item.id))}
        style={styles.iconButton}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.name}`}
      >
        <Ionicons name="trash-outline" size={22} color={colors.danger} />
      </Pressable>
    </View>
  );

    return (
    <View style={styles.screen}>
      <FlatList
        data={purchasedItems}
        keyExtractor={(item) => item.id}
        renderItem={renderRow}
        ListHeaderComponent={header}
        ListEmptyComponent={emptyMessage}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        contentContainerStyle={{ paddingHorizontal: pad, paddingTop: 16, paddingBottom: 40 }}
      />

      <ConfirmDialog
        visible={confirmOpen}
        title="Clear purchased?"
        message="All purchased items will be removed from your shopping list."
        confirmLabel="Clear"
        onConfirm={() => {
          dispatch(clearPurchased());
          setConfirmOpen(false);
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { marginBottom: 16 },
  title: { fontFamily: fonts.extrabold, fontSize: 32, letterSpacing: -0.8, color: colors.ink },
  subtitle: { fontFamily: fonts.regular, fontSize: 16, color: colors.muted, marginTop: 6 },
  clearButton: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', marginTop: 14, minHeight: 44 },
  clearText: { fontFamily: fonts.bold, fontSize: 15, color: colors.danger },
  row: {
    ...shadow,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.medium,
    paddingLeft: 16,
    paddingRight: 6,
    minHeight: 64,
  },
  rowText: { flex: 1 },
  rowName: { fontFamily: fonts.bold, fontSize: 17, color: colors.ink },
  rowDate: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 2 },
  iconButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', paddingVertical: 56, gap: 6 },
  emptyTitle: { fontFamily: fonts.extrabold, fontSize: 18, color: colors.ink, marginTop: 8 },
  emptyText: { fontFamily: fonts.regular, fontSize: 15, color: colors.muted, textAlign: 'center' },
});