import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ModalShell from './ModalShell';
import Button from './Button';
import { colors, fonts, radius } from '../theme';

// Supported shopping list filter modes
export type FilterKey = 'all' | 'toBuy' | 'purchased';

// Supported shopping list sort orders
export type SortKey = 'newest' | 'az';

// The choices shown in the menu
export const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All items' },
  { key: 'toBuy', label: 'To buy' },
  { key: 'purchased', label: 'Purchased' },
];

// Sort choices shown in the list filter and sort modal
export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'newest', label: 'Newest first' },
  { key: 'az', label: 'A to Z' },
];

// Props for a generic selectable option group
interface OptionGroupProps<Key extends string> {
  title: string;
  options: { key: Key; label: string }[];
  selected: Key;
  onSelect: (key: Key) => void;
}

// A titled list of options where one is selected (used for both "Show" and "Sort by")
function OptionGroup<Key extends string>({ title, options, selected, onSelect }: OptionGroupProps<Key>) {
  return (
    <View accessibilityRole="radiogroup" style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>

      {options.map((option) => {
        const isSelected = option.key === selected;

        return (
          <Pressable
            key={option.key}
            onPress={() => onSelect(option.key)}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ selected: isSelected }}
            style={[styles.option, isSelected && styles.optionSelected]}
          >
            <Text style={styles.optionText}>{option.label}</Text>
            {isSelected && <Ionicons name="checkmark" size={20} color={colors.ink} />}
          </Pressable>
        );
      })}
    </View>
  );
}

interface FilterMenuProps {
  visible: boolean;
  filter: FilterKey;
  sort: SortKey;
  onFilterChange: (filter: FilterKey) => void;
  onSortChange: (sort: SortKey) => void;
  onClose: () => void;
}

// Popup opened by the filter icon on the home screen
export default function FilterMenu({ visible, filter, sort, onFilterChange, onSortChange, onClose }: FilterMenuProps) {
  return (
    <ModalShell visible={visible} onClose={onClose} variant="dialog">
      <Text accessibilityRole="header" style={styles.title}>Filter and sort</Text>

      <OptionGroup title="Show" options={FILTER_OPTIONS} selected={filter} onSelect={onFilterChange} />
      <OptionGroup title="Sort by" options={SORT_OPTIONS} selected={sort} onSelect={onSortChange} />

      <Button title="Done" onPress={onClose} style={styles.doneButton} />
    </ModalShell>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.extrabold, fontSize: 24, letterSpacing: -0.5, color: colors.ink },
  group: { marginTop: 14 },
  groupTitle: { fontFamily: fonts.semibold, fontSize: 14, color: colors.muted, marginBottom: 6 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: radius.medium,
  },
  optionSelected: { backgroundColor: colors.accentSoft },
  optionText: { fontFamily: fonts.semibold, fontSize: 16, color: colors.ink },
  doneButton: { marginTop: 20 },
});
