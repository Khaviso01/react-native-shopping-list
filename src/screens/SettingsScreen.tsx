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