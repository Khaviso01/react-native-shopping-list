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
  visible: boolean;
  item: Item | null;
  onClose: () => void;
}

// Popup used for both adding and editing an item.
// Pass item={null} to add a new item, or an existing item to edit it.
export default function ItemEditor({ visible, item, onClose }: ItemEditorProps) {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const isEditing = item !== null;

  // What the user has typed so far
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [quantityText, setQuantityText] = useState('1');
  const [error, setError] = useState<string | null>(null);

  // Each time the popup opens, fill the form with the item (or empty values for a new item)
  useEffect(() => {
    if (!visible) return;
    setName(item?.name ?? '');
    setNote(item?.note ?? '');
    setQuantityText(String(item?.quantity ?? 1));
    setError(null);
  }, [visible, item]);

  // Turn the quantity text into a number (an empty box becomes NaN, which fails validation)
  const quantity = quantityText === '' ? NaN : parseInt(quantityText, 10);

  // Used by the − and + buttons. Keeps the quantity between 1 and 99.
  const changeQuantity = (amount: number) => {
    const current = Number.isInteger(quantity) ? quantity : MIN_QTY;
    const next = Math.min(MAX_QTY, Math.max(MIN_QTY, current + amount));
    setQuantityText(String(next));
    setError(null);
  };

    // Check the form, then add or edit the item in Redux
  const handleSave = () => {
    const values = { name, note, quantity };

    const problem = validateItem(values, items, item?.id ?? null);
    if (problem) {
      setError(problem);
      return;
    }

    if (item) {
      dispatch(editItem({ id: item.id, changes: values }));
    } else {
      dispatch(addItem(values));
    }
    onClose();
  };