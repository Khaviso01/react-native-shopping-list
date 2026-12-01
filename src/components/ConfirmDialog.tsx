import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ModalShell from './ModalShell';
import Button from './Button';
import { colors, fonts } from '../theme';

// Props for a confirmation dialog with optional custom confirm label and cancel/confirm callbacks
interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// "Are you sure?" popup with a red bin icon.
// Used before deleting an item, clearing purchased items, or deleting everything.
export default function ConfirmDialog({
  visible, title, message, confirmLabel = 'Delete', onConfirm, onCancel,
}: ConfirmDialogProps) {
  return (
    <ModalShell visible={visible} onClose={onCancel} variant="dialog">
      <View style={styles.iconCircle}>
        <Ionicons name="trash-outline" size={30} color={colors.danger} />
      </View>

      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>

      <View style={styles.buttons}>
        <Button title={confirmLabel} onPress={onConfirm} />
        <Button title="Cancel" variant="secondary" onPress={onCancel} />
      </View>
    </ModalShell>
  );
}

const styles = StyleSheet.create({
  iconCircle: {
    alignSelf: 'center',
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: { fontFamily: fonts.extrabold, fontSize: 26, letterSpacing: -0.5, textAlign: 'center', color: colors.ink },
  message: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 23, textAlign: 'center', color: colors.muted, marginTop: 8 },
  buttons: { gap: 10, marginTop: 22 },
});
