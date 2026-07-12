import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';

import { colors } from '../constants/theme';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (
    category: string | null
  ) => void;
}

const ALL_CATEGORY = '__all__';

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const data = [ALL_CATEGORY, ...categories];

  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(item) => item}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => {
        const category =
          item === ALL_CATEGORY ? null : item;

        const isSelected =
          selectedCategory === category;

        return (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              onSelectCategory(category)
            }
            style={[
              styles.button,
              isSelected && styles.selectedButton,
            ]}
          >
            <Text
              style={[
                styles.text,
                isSelected && styles.selectedText,
              ]}
            >
              {category ?? 'Todos'}
            </Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: 14,
  },
  button: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  selectedButton: {
    backgroundColor: colors.primary,
  },
  text: {
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  selectedText: {
    color: colors.surface,
    fontWeight: '700',
  },
});