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

    // FlatList "key" resets the list when the number of columns changes.
    return (
        <View style={styles.screen}>
            <FlatList
                key={columns}
                data={visibleItems}
                keyExtractor={(item) => item.id}
                numColumns={columns}
                columnWrapperStyle={columns > 1 ? { gap } : undefined}
                ItemSeparatorComponent={() => <View style={{ height: gap }} />}
                ListHeaderComponent={
                    <HomeHeader userName={userName} stats={stats} onFilterPress={() => setFilterMenuOpen(true)} />
                }
                ListEmptyComponent={emptyMessage}
                renderItem={({ item }) => (
                    <ItemRow
                        item={item}
                        width={itemWidth}
                        onToggle={(id: string) => dispatch(toggleItem(id))}
                        onOpenMenu={setMenuItem}
                    />
                )}
                contentContainerStyle={{ paddingHorizontal: pad, paddingTop: 16, paddingBottom: 120 }}
                showsVerticalScrollIndicator={false}
            />

            <Pressable
                onPress={() => setEditor({ open: true, item: null })}
                accessibilityRole="button"
                accessibilityLabel="Add item"
                style={({ pressed }) => [styles.addButton, { right: pad }, pressed && styles.pressed]}
            >
                <Ionicons name="add" size={34} color={colors.ink} />
            </Pressable>

            <ItemEditor
                visible={editor.open}
                item={editor.item}
                onClose={() => setEditor({ ...editor, open: false })}
            />
            <ItemMenu item={menuItem} onEdit={handleEdit} onDelete={handleDelete} onClose={() => setMenuItem(null)} />
            <ConfirmDialog
                visible={itemToDelete !== null}
                title="Delete item?"
                message={`“${itemToDelete?.name ?? ''}” will be removed from your shopping list.`}
                onConfirm={confirmDelete}
                onCancel={() => setItemToDelete(null)}
            />
            <FilterMenu
                visible={filterMenuOpen}
                filter={filter}
                sort={sort}
                onFilterChange={setFilter}
                onSortChange={setSort}
                onClose={() => setFilterMenuOpen(false)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    addButton: {
        ...shadow,
        position: 'absolute',
        bottom: 20,
        width: 62,
        height: 62,
        borderRadius: 31,
        backgroundColor: colors.accent,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pressed: { opacity: 0.85 },
    empty: { alignItems: 'center', paddingVertical: 48, gap: 6 },
    emptyTitle: { fontFamily: fonts.extrabold, fontSize: 18, color: colors.ink, marginTop: 8 },
    emptyText: { fontFamily: fonts.regular, fontSize: 15, color: colors.muted, textAlign: 'center' },
});
