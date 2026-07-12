import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
} from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  FlatList,
  StyleSheet,
} from 'react-native';

import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { ProductCard } from '../components/ProductCard';
import { colors } from '../constants/theme';
import { useFavorites } from '../hooks/useFavorites';
import {
  RootStackParamList,
  RootTabParamList,
} from '../navigation/navigation.types';

type FavoritesScreenProps = CompositeScreenProps<
  BottomTabScreenProps<
    RootTabParamList,
    'Favorites'
  >,
  NativeStackScreenProps<RootStackParamList>
>;

export function FavoritesScreen({
  navigation,
}: FavoritesScreenProps) {
  const {
    favorites,
    isLoadingFavorites,
  } = useFavorites();

  if (isLoadingFavorites) {
    return <LoadingState />;
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() =>
            navigation.navigate('ProductDetails', {
              productId: item.id,
            })
          }
        />
      )}
      ListEmptyComponent={
        <EmptyState
          title="Nenhum favorito ainda"
          description="Favorite produtos para encontrá-los rapidamente aqui."
        />
      }
      contentContainerStyle={[
        styles.list,
        favorites.length === 0 &&
          styles.emptyList,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    backgroundColor: colors.background,
  },
  emptyList: {
    flexGrow: 1,
  },
});