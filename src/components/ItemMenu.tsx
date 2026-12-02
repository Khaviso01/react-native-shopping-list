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