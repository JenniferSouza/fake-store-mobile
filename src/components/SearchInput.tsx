import {
  StyleSheet,
  TextInput,
} from 'react-native';

import { colors } from '../constants/theme';

interface SearchInputProps {
  value: string;
  onChangeText: (value: string) => void;
}

export function SearchInput({
  value,
  onChangeText,
}: SearchInputProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="Buscar produtos pelo nome..."
      placeholderTextColor={colors.textSecondary}
      autoCorrect={false}
      returnKeyType="search"
      accessibilityLabel="Buscar produtos pelo nome"
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 16,
  },
});