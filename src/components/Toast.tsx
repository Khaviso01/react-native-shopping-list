import React, { useEffect, useRef } from 'react';
import { Animated, AccessibilityInfo, Platform, Text, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { selectNotice, dismissNotice } from '../store/shoppingSlice';
import { colors, fonts, radius, shadow } from '../theme';

// Small message at the top of the screen.
// It shows whatever is in state.shopping.notice (added, saved, deleted, errors).
export default function Toast() {
  const dispatch = useDispatch();
  const notice = useSelector(selectNotice);
  const insets = useSafeAreaInsets();

  // 0 = hidden, 1 = visible
  const opacity = useRef(new Animated.Value(0)).current;

  // Run every time a new message arrives
  useEffect(() => {
    if (!notice) return undefined;

    // The native driver is not available on web
    const useNativeDriver = Platform.OS !== 'web';

    // Let screen readers read the message out loud
    if (Platform.OS !== 'web') AccessibilityInfo.announceForAccessibility(notice.message);

    // Fade in, wait, fade out, then clear the message from the store
    Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver }).start();

    const showFor = notice.type === 'error' ? 3600 : 2400;
    const timer = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver }).start(() => {
        dispatch(dismissNotice());
      });
    }, showFor);

    return () => clearTimeout(timer);
  }, [notice?.seq]);

  if (!notice) return null;

  const isError = notice.type === 'error';

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.toast,
        { top: insets.top + 10, opacity, backgroundColor: isError ? colors.danger : colors.ink },
      ]}
    >
      <Ionicons
        name={isError ? 'alert-circle' : 'checkmark-circle'}
        size={20}
        color={isError ? colors.white : colors.accent}
      />
      <Text style={styles.text}>{notice.message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    ...shadow,
    position: 'absolute',
    alignSelf: 'center',
    maxWidth: 440,
    marginHorizontal: 16,
    zIndex: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
  },
  text: { fontFamily: fonts.semibold, fontSize: 14, color: colors.white, flexShrink: 1 },
});
