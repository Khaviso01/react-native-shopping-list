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

    return (
        <ModalShell visible={visible} onClose={onClose}>
            <View style={styles.header}>
                <Text accessibilityRole="header" style={styles.title}>
                    {isEditing ? 'Edit Item' : 'Add Item'}
                </Text>
                <Pressable onPress={onClose} hitSlop={10} style={styles.closeButton} accessibilityRole="button" accessibilityLabel="Close">
                    <Ionicons name="close" size={28} color={colors.ink} />
                </Pressable>
            </View>

            <Text style={styles.label}>Item name</Text>
            <View style={[styles.field, !!error && styles.fieldError]}>
                <Ionicons name="bag-handle-outline" size={20} color={colors.muted} />
                <TextInput
                    value={name}
                    onChangeText={(text) => {
                        setName(text);
                        setError(null);
                    }}
                    placeholder="e.g. Apples"
                    placeholderTextColor="#9A948B"
                    maxLength={MAX_NAME + 10}
                    autoFocus={!isEditing}
                    accessibilityLabel="Item name"
                    style={styles.input}
                />
            </View>

            <Text style={styles.label}>Details (optional)</Text>
            <View style={styles.field}>
                <Ionicons name="pricetag-outline" size={20} color={colors.muted} />
                <TextInput
                    value={note}
                    onChangeText={setNote}
                    placeholder="e.g. 2 L, 1 loaf, 12 pack"
                    placeholderTextColor="#9A948B"
                    maxLength={MAX_NOTE + 10}
                    returnKeyType="done"
                    onSubmitEditing={handleSave}
                    accessibilityLabel="Details, optional"
                    style={styles.input}
                />
            </View>

            <Text style={styles.label}>Quantity</Text>
            <View style={styles.stepper}>
                <Pressable onPress={() => changeQuantity(-1)} style={styles.stepButton} accessibilityRole="button" accessibilityLabel="Decrease quantity">
                    <Ionicons name="remove" size={24} color={colors.ink} />
                </Pressable>
                <TextInput
                    value={quantityText}
                    onChangeText={(text) => {
                        // Only allow up to two digits
                        setQuantityText(text.replace(/[^0-9]/g, '').slice(0, 2));
                        setError(null);
                    }}
                    keyboardType="number-pad"
                    accessibilityLabel="Quantity"
                    style={styles.quantityInput}
                />
                <Pressable onPress={() => changeQuantity(1)} style={styles.stepButton} accessibilityRole="button" accessibilityLabel="Increase quantity">
                    <Ionicons name="add" size={24} color={colors.ink} />
                </Pressable>
            </View>

            {!!error && (
                <View style={styles.errorRow} accessibilityRole="alert" accessibilityLiveRegion="assertive">
                    <Ionicons name="alert-circle" size={18} color={colors.danger} />
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            )}

            <View style={styles.buttons}>
                <Button title={isEditing ? 'Save Changes' : 'Add to List'} onPress={handleSave} />
                <Button title="Cancel" variant="secondary" onPress={onClose} />
            </View>
        </ModalShell>
    );
}

// Removes the browser's default outline on inputs (web only)
const noOutline = Platform.select<TextStyle>({ web: { outlineStyle: 'none' } as TextStyle, default: {} });

const styles = StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
    title: { fontFamily: fonts.extrabold, fontSize: 28, letterSpacing: -0.5, color: colors.ink },
    closeButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    label: { fontFamily: fonts.semibold, fontSize: 14, color: colors.ink, marginTop: 12, marginBottom: 6 },
    field: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 52,
        paddingHorizontal: 14,
        borderRadius: radius.large,
        borderWidth: 1.5,
        borderColor: colors.line,
        backgroundColor: colors.card,
    },
    fieldError: { borderColor: colors.danger },
    input: { ...noOutline, flex: 1, fontFamily: fonts.medium, fontSize: 18, color: colors.ink, paddingVertical: 10 },
    stepper: {
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: radius.large,
        borderWidth: 1.5,
        borderColor: colors.line,
        overflow: 'hidden',
        backgroundColor: colors.chip,
    },
    stepButton: { width: 56, height: 52, alignItems: 'center', justifyContent: 'center' },
    quantityInput: {
        ...noOutline,
        width: 76,
        height: 52,
        textAlign: 'center',
        fontFamily: fonts.extrabold,
        fontSize: 20,
        color: colors.ink,
        backgroundColor: colors.card,
    },
    errorRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 14 },
    errorText: { flex: 1, fontFamily: fonts.semibold, fontSize: 14, color: colors.danger },
    buttons: { gap: 10, marginTop: 22 },

});