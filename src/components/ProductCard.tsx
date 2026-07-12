import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors } from '../constants/theme';
import { useFavorites } from '../hooks/useFavorites';
import { Product } from '../types/product';
import { formatCurrency } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(product.id);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Abrir detalhes de ${product.title}`}
        style={styles.productContent}
      >
        <Image
          source={{ uri: product.image }}
          resizeMode="contain"
          style={styles.image}
        />

        <View style={styles.content}>
          <Text
            numberOfLines={2}
            style={styles.title}
          >
            {product.title}
          </Text>

          <Text style={styles.category}>
            {product.category}
          </Text>

          <Text style={styles.price}>
            {formatCurrency(product.price)}
          </Text>
        </View>
      </Pressable>

      <Pressable
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel={
          favorite
            ? 'Remover produto dos favoritos'
            : 'Adicionar produto aos favoritos'
        }
        onPress={() => {
          void toggleFavorite(product);
        }}
        style={styles.favoriteButton}
      >
        <Text
          style={[
            styles.favorite,
            favorite && styles.favoriteActive,
          ]}
        >
          {favorite ? '♥' : '♡'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  productContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  image: {
    width: 88,
    height: 88,
  },
  content: {
    flex: 1,
    marginHorizontal: 16,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  category: {
    marginTop: 5,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  price: {
    marginTop: 8,
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  favoriteButton: {
    padding: 16,
  },
  favorite: {
    color: colors.textSecondary,
    fontSize: 30,
  },
  favoriteActive: {
    color: colors.favorite,
  },
});