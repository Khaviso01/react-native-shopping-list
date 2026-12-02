import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, Platform, StyleSheet, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import ModalShell from './ModalShell';
import Button from './Button';
import {
  addItem, editItem, selectItems, validateItem, Item, MAX_NAME, MAX_NOTE, MIN_QTY, MAX_QTY,
} from '../store/shoppingSlice';
import { colors, fonts, radius } from '../theme';

// Props for ItemEditor modal; passing a non-null item switches into edit mode
interface ItemEditorProps {
interface ItemEditorProps {
  visible: boolean;
  item: Item | null;
  onClose: () => void;
}