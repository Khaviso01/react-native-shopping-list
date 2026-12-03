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