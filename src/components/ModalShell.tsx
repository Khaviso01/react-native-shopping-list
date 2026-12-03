import React from 'react';
import { Modal, Pressable, View, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';
import useResponsive from '../hooks/useResponsive';

interface ModalShellProps {
  visible: boolean;
  onClose: () => void;
  variant?: 'sheet' | 'dialog';
  children: React.ReactNode;
}

// Shared popup wrapper.
// - Phones: slides up from the bottom as a sheet.
// - Tablets, or variant="dialog": a centred card.
export default function ModalShell({ visible, onClose, variant = 'sheet', children }: ModalShellProps) {
  const { isTablet } = useResponsive();
  const insets = useSafeAreaInsets();

  const isCentered = variant === 'dialog' || isTablet;

  // Layout: a dark backdrop wraps the card, and tapping the backdrop closes the popup.
  // The inner Pressable stops taps on the card itself from closing it.
  return (
    <Modal
      visible={visible}
      transparent
      animationType={isCentered ? 'fade' : 'slide'}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.fill}>
        <Pressable
          onPress={onClose}
          accessible={false}
          style={[styles.backdrop, isCentered ? styles.backdropCentered : styles.backdropBottom]}
        >
          <Pressable
            onPress={() => {}}
            accessible={false}
            style={[
              styles.card,
              isCentered ? styles.cardCentered : styles.cardSheet,
              { maxWidth: variant === 'dialog' ? 420 : 520 },
              // Keep the buttons above the phone's home bar
              !isCentered && { paddingBottom: Math.max(insets.bottom, 16) + 8 },
            ]}
          >
            {!isCentered && <View style={styles.handle} />}
            {children}
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  backdrop: { flex: 1, backgroundColor: colors.overlay, alignItems: 'center' },
  backdropCentered: { justifyContent: 'center', padding: 20 },
  backdropBottom: { justifyContent: 'flex-end' },
  card: { width: '100%', backgroundColor: colors.bg, padding: 20 },
  cardSheet: { borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  cardCentered: { borderRadius: 28, padding: 24 },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#CFC8BF',
    marginBottom: 14,
  },
});
