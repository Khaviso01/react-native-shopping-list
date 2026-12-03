import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { selectItems, selectStats, toggleItem, deleteItem, Item } from '../store/shoppingSlice';
import { selectUserName } from '../store/settingsSlice';
import HomeHeader from '../components/HomeHeader';
import ItemRow from '../components/ItemRow';
import ItemEditor from '../components/ItemEditor';
import ItemMenu from '../components/ItemMenu';
import ConfirmDialog from '../components/ConfirmDialog';
import FilterMenu, { FilterKey, SortKey } from '../components/FilterMenu';
import { colors, fonts, shadow } from '../theme';
import useResponsive from '../hooks/useResponsive';

export default function HomeScreen() {
  const dispatch = useDispatch();

  // Data from the Redux store
  const items = useSelector(selectItems);
  const stats = useSelector(selectStats);
  const userName = useSelector(selectUserName);