import React from 'react';
import { Pressable, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { colors, fonts, radius } from '../theme';

// Props for configuring button label, press handler, visual variant, and disabled state
interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
}

// Big rounded button. Use variant="secondary" for the grey version.
export default function Button({ title, onPress, variant = 'primary', disabled = false, style }: ButtonProps) {
    const isPrimary = variant === 'primary';

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={title}
            accessibilityState={{ disabled }}
            style={({ pressed }) => [
                styles.button,
                isPrimary ? styles.primary : styles.secondary,
                pressed && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
        >
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minHeight: 52,
        borderRadius: radius.pill,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    primary: { backgroundColor: colors.accent },
    secondary: { backgroundColor: colors.chip },
    pressed: { opacity: 0.8 },
    disabled: { opacity: 0.5 },
    text: { fontFamily: fonts.bold, fontSize: 16, color: colors.ink },
});