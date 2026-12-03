import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, Platform, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserName, setUserName, MAX_USER_NAME } from '../store/settingsSlice';
import { selectStats, clearAll, showNotice } from '../store/shoppingSlice';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import { colors, fonts, radius, shadow } from '../theme';
import useResponsive from '../hooks/useResponsive';

export default function SettingsScreen() {
    const dispatch = useDispatch();
    const userName = useSelector(selectUserName);
    const stats = useSelector(selectStats);
    const { pad } = useResponsive();

    // What the user is typing (saved to Redux only when they press "Save name")
    const [name, setName] = useState(userName);
    const [confirmOpen, setConfirmOpen] = useState(false);

    // Keep the text box in sync if the saved name changes
    useEffect(() => {
        setName(userName);
    }, [userName]);

    // Save the new name, or show an error if the box is empty
    const handleSaveName = () => {
        if (!name.trim()) {
            dispatch(showNotice({ type: 'error', message: 'Enter a name to show in your greeting.' }));
            return;
        }

        dispatch(setUserName(name));
        dispatch(showNotice({ type: 'success', message: 'Name updated' }));
    };

    // Delete every item after the user confirms
    const handleDeleteAll = () => {
        dispatch(clearAll());
        setConfirmOpen(false);
    };

    return (
        <ScrollView contentContainerStyle={{ padding: pad, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
            <Text accessibilityRole="header" style={styles.title}>Settings</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Your name</Text>
                <TextInput
                    value={name}
                    onChangeText={setName}
                    maxLength={MAX_USER_NAME}
                    returnKeyType="done"
                    onSubmitEditing={handleSaveName}
                    accessibilityLabel="Your name"
                    style={styles.input}
                />
                <Button title="Save name" onPress={handleSaveName} style={styles.cardButton} />
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Your list</Text>
                <Text style={styles.body}>
                    {stats.total} {stats.total === 1 ? 'item' : 'items'} saved on this device, {stats.purchased} purchased.
                </Text>
                <Button
                    title="Delete all items"
                    variant="secondary"
                    disabled={stats.total === 0}
                    onPress={() => setConfirmOpen(true)}
                    style={styles.cardButton}
                />
            </View>

            <ConfirmDialog
                visible={confirmOpen}
                title="Delete all items?"
                message="Everything on your shopping list will be removed. This can’t be undone."
                confirmLabel="Delete all"
                onConfirm={handleDeleteAll}
                onCancel={() => setConfirmOpen(false)}
            />
        </ScrollView>
    );
}

// Removes the browser's default outline on inputs (web only)
const noOutline = Platform.select({ web: { outlineStyle: 'none' }, default: {} });

const styles = StyleSheet.create({
    title: { fontFamily: fonts.extrabold, fontSize: 32, letterSpacing: -0.8, color: colors.ink, marginBottom: 8 },
    card: { ...shadow, backgroundColor: colors.card, borderRadius: radius.large, padding: 18, marginTop: 16 },
    label: { fontFamily: fonts.semibold, fontSize: 14, color: colors.muted, marginBottom: 8 },
    body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 23, color: colors.ink },
    input: {
        ...noOutline,
        minHeight: 52,
        paddingHorizontal: 14,
        borderRadius: radius.large,
        borderWidth: 1.5,
        borderColor: colors.line,
        backgroundColor: colors.white,
        fontFamily: fonts.medium,
        fontSize: 18,
        color: colors.ink,
    },
     cardButton: { marginTop: 14 },
});
