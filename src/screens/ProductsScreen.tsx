import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
} from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { CategoryFilter } from '../components/CategoryFilter';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ProductCard } from '../components/ProductCard';
import { SearchInput } from '../components/SearchInput';
import { colors } from '../constants/theme';
import { useProducts } from '../hooks/useProducts';
import {
  RootStackParamList,
  RootTabParamList,
} from '../navigation/navigation.types';

type ProductsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<
    RootTabParamList,
    'Products'
  >,
  NativeStackScreenProps<RootStackParamList>
>;

export function ProductsScreen({
  navigation,
}: ProductsScreenProps) {
  const {
    products,
    categories,
    searchTerm,
    selectedCategory,
    isLoading,
    isRefreshing,
    hasError,
    setSearchTerm,
    selectCategory,
    refresh,
    retry,
  } = useProducts();

  if (isLoading) {
    return <LoadingState />;
  }

  if (hasError) {
    return <ErrorState onRetry={retry} />;
  }

  return (
    <View style={styles.container}>
      <SearchInput
        value={searchTerm}
        onChangeText={setSearchTerm}
      />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(category) => {
          void selectCategory(category);
        }}
      />

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate(
                'ProductDetails',
                {
                  productId: item.id,
                }
              )
            }
          />
        )}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => {
              void refresh();
            }}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="Nenhum produto encontrado"
            description="Tente alterar sua busca."
          />
        }
        contentContainerStyle={[
          styles.list,
          products.length === 0 &&
            styles.emptyList,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.background,
  },
  list: {
    paddingBottom: 24,
  },
  emptyList: {
    flexGrow: 1,
  },
});