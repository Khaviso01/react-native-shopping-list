import React from 'react';
import { Text, StyleSheet } from 'react-native';
import ModalShell from './ModalShell';
import Button from './Button';
import { colors, fonts } from '../theme';
import type { Item } from '../store/shoppingSlice';

interface ItemMenuProps {
  item: Item | null;
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
  onClose: () => void;
}

// Small popup opened by the ⋮ button on an item. It is visible whenever an item is passed in.
export default function ItemMenu({ item, onEdit, onDelete, onClose }: ItemMenuProps) {
  return (
    <ModalShell visible={item !== null} onClose={onClose} variant="dialog">
      <Text numberOfLines={1} accessibilityRole="header" style={styles.title}>
        {item?.name}
      </Text>

      <Button title="Edit item" onPress={() => item && onEdit(item)} style={styles.button} />
      <Button title="Delete item" variant="secondary" onPress={() => item && onDelete(item)} style={styles.button} />
      <Button title="Cancel" variant="secondary" onPress={onClose} style={styles.button} />
    </ModalShell>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.extrabold, fontSize: 22, letterSpacing: -0.5, textAlign: 'center', color: colors.ink, marginBottom: 10 },
  button: { marginTop: 10 },
});
