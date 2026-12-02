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