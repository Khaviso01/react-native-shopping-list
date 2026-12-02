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