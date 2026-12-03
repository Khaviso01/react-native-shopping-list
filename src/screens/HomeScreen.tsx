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

   // Layout sizes for the current screen
  const { pad, columns, gap, itemWidth } = useResponsive();

  // Filter and sort choices
  const [filter, setFilter] = useState<FilterKey>('all');
  const [sort, setSort] = useState<SortKey>('newest');

  // Which popups are open
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [editor, setEditor] = useState<{ open: boolean; item: Item | null }>({ open: false, item: null }); // item = null means "add new"
  const [menuItem, setMenuItem] = useState<Item | null>(null); // item whose ⋮ menu is open
  const [itemToDelete, setItemToDelete] = useState<Item | null>(null); // item waiting for delete confirmation

    // Apply the filter, then the sort
  let visibleItems = items;
  if (filter === 'toBuy') visibleItems = visibleItems.filter((item) => !item.purchased);
  if (filter === 'purchased') visibleItems = visibleItems.filter((item) => item.purchased);
  if (sort === 'az') visibleItems = [...visibleItems].sort((a, b) => a.name.localeCompare(b.name));

   // Edit chosen from the ⋮ menu: close the menu and open the editor
  const handleEdit = (item: Item) => {
    setMenuItem(null);
    setEditor({ open: true, item });
  };

  // Delete chosen from the ⋮ menu: close the menu and ask for confirmation
  const handleDelete = (item: Item) => {
    setMenuItem(null);
    setItemToDelete(item);
  };

  // Delete confirmed
  const confirmDelete = () => {
    if (itemToDelete) dispatch(deleteItem(itemToDelete.id));
    setItemToDelete(null);
  };

  // Shown when there is nothing to display
  const emptyMessage = (
    <View style={styles.empty}>
      <Ionicons name="cart-outline" size={44} color={colors.muted} />
      <Text style={styles.emptyTitle}>{items.length ? 'Nothing matches this filter' : 'Your list is empty'}</Text>
      <Text style={styles.emptyText}>
        {items.length ? 'Change the filter to see more items.' : 'Tap the + button to add your first item.'}
      </Text>
    </View>
  );