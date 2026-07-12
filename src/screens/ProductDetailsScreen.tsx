import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  useCallback,
  useEffect,
  useState,
} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { colors } from '../constants/theme';
import { useFavorites } from '../hooks/useFavorites';
import { RootStackParamList } from '../navigation/navigation.types';
import { productService } from '../services/product.service';
import { Product } from '../types/product';
import { formatCurrency } from '../utils/currency';

type ProductDetailsScreenProps =
  NativeStackScreenProps<
    RootStackParamList,
    'ProductDetails'
  >;

export function ProductDetailsScreen({
  route,
}: ProductDetailsScreenProps) {
  const { productId } = route.params;

  const [product, setProduct] =
    useState<Product | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const { isFavorite, toggleFavorite } = useFavorites();

  const loadProduct = useCallback(
    async (): Promise<void> => {
      try {
        setIsLoading(true);
        setHasError(false);

        const productData =
          await productService.getProductById(productId);

        setProduct(productData);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    },
    [productId]
  );

  useEffect(() => {
    void loadProduct();
  }, [loadProduct]);

  if (isLoading) {
    return <LoadingState />;
  }

  if (hasError || product === null) {
    return <ErrorState onRetry={loadProduct} />;
  }

  const favorite = isFavorite(product.id);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Image
        source={{ uri: product.image }}
        resizeMode="contain"
        style={styles.image}
      />

      <Text style={styles.category}>
        {product.category}
      </Text>

      <Text style={styles.title}>
        {product.title}
      </Text>

      <Text style={styles.price}>
        {formatCurrency(product.price)}
      </Text>

      <Text style={styles.rating}>
        ★ {product.rating.rate} ·{' '}
        {product.rating.count} avaliações
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          void toggleFavorite(product);
        }}
        style={styles.favoriteButton}
      >
        <Text style={styles.favoriteButtonText}>
          {favorite
            ? 'Remover dos favoritos'
            : 'Adicionar aos favoritos'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: 320,
  },
  category: {
    marginTop: 24,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  title: {
    marginTop: 8,
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  price: {
    marginTop: 16,
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  rating: {
    marginTop: 12,
    color: colors.textSecondary,
  },
  description: {
    marginTop: 24,
    color: colors.text,
    fontSize: 16,
    lineHeight: 25,
  },
  favoriteButton: {
    marginTop: 32,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  favoriteButtonText: {
    color: colors.surface,
    fontWeight: '700',
    textAlign: 'center',
  },
});