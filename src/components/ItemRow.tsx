import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, shadow } from '../theme';
import type { Item } from '../store/shoppingSlice';

interface ItemRowProps {
    item: Item;
    width: number;
    onToggle: (id: string) => void;
    onOpenMenu: (item: Item) => void;
}

// One row in the shopping list:
// checkbox + name/details, quantity chip, and a ⋮ menu button.
export default function ItemRow({ item, width, onToggle, onOpenMenu }: ItemRowProps) {
    // Text read out by screen readers
    const label = `${item.name}, quantity ${item.quantity}${item.note ? `, ${item.note}` : ''}`;

    // Layout: tapping the left side ticks the item, the chip shows the quantity
    // and the button opens the edit / delete menu.
    return (
        <View style={[styles.card, { width }]}>
            <Pressable
                onPress={() => onToggle(item.id)}
                style={styles.main}
                accessibilityRole="checkbox"
                accessibilityLabel={label}
                accessibilityState={{ checked: item.purchased }}
                accessibilityHint={item.purchased ? 'Double tap to mark as not purchased' : 'Double tap to mark as purchased'}
            >
                <View style={[styles.checkbox, item.purchased && styles.checkboxChecked]}>
                    {item.purchased && <Ionicons name="checkmark" size={18} color={colors.ink} />}
                </View>

                <View style={styles.textArea}>
                    <Text numberOfLines={1} style={[styles.name, item.purchased && styles.nameDone]}>
                        {item.name}
                    </Text>
                    {!!item.note && (
                        <Text numberOfLines={1} style={styles.note}>
                            {item.note}
                        </Text>
                    )}
                </View>
            </Pressable>

            <View style={styles.chip} accessible={false}>
                <Text style={styles.chipText}>×{item.quantity}</Text>
            </View>

            <Pressable
                onPress={() => onOpenMenu(item)}
                hitSlop={8}
                style={styles.menuButton}
                accessibilityRole="button"
                accessibilityLabel={`More actions for ${item.name}`}
            >
                <Ionicons name="ellipsis-vertical" size={20} color={colors.ink} />
            </Pressable>

        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        ...shadow,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: radius.medium,
        paddingRight: 6,
        minHeight: 68,
    },
    main: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingVertical: 12,
        paddingLeft: 14,
        minHeight: 68,
    },
    checkbox: {
        width: 26,
        height: 26,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: '#8D877F',
        alignItems: 'center',
        justifyContent: 'center',
    },

    checkboxChecked: { backgroundColor: colors.accent, borderColor: colors.accent },
    textArea: { flex: 1 },
    name: { fontFamily: fonts.bold, fontSize: 18, color: colors.ink },
    nameDone: { textDecorationLine: 'line-through', color: colors.muted },
    note: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted, marginTop: 1 },
    chip: {
        backgroundColor: colors.chip,
        borderRadius: radius.pill,
        paddingHorizontal: 12,
        paddingVertical: 5,
        marginRight: 4,
    },
    chipText: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
    menuButton: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
});
