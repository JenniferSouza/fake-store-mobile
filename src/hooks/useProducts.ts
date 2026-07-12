import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { productService } from '../services/product.service';
import { Product } from '../types/product';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasError, setHasError] = useState(false);

  const loadInitialData = useCallback(
    async (): Promise<void> => {
      try {
        setHasError(false);

        const [productsData, categoriesData] =
          await Promise.all([
            productService.getProducts(),
            productService.getCategories(),
          ]);

        setProducts(productsData);
        setCategories(categoriesData);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  const selectCategory = useCallback(
    async (category: string | null): Promise<void> => {
      try {
        setIsLoading(true);
        setHasError(false);
        setSelectedCategory(category);

        const productsData = category
          ? await productService.getProductsByCategory(
              category
            )
          : await productService.getProducts();

        setProducts(productsData);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const refresh = useCallback(async (): Promise<void> => {
    try {
      setIsRefreshing(true);
      setHasError(false);

      const productsData = selectedCategory
        ? await productService.getProductsByCategory(
            selectedCategory
          )
        : await productService.getProducts();

      setProducts(productsData);
    } catch {
      setHasError(true);
    } finally {
      setIsRefreshing(false);
    }
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLocaleLowerCase();

    if (!normalizedSearch) {
      return products;
    }

    return products.filter((product) =>
      product.title
        .toLocaleLowerCase()
        .includes(normalizedSearch)
    );
  }, [products, searchTerm]);

  return {
    products: filteredProducts,
    categories,
    searchTerm,
    selectedCategory,
    isLoading,
    isRefreshing,
    hasError,
    setSearchTerm,
    selectCategory,
    refresh,
    retry: loadInitialData,
  };
}