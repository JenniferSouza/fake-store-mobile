import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { STORAGE_KEYS } from '../constants/storage';
import { storageService } from '../services/storage.service';
import { Product } from '../types/product';

interface FavoritesContextValue {
  favorites: Product[];
  isLoadingFavorites: boolean;
  isFavorite: (productId: number) => boolean;
  toggleFavorite: (product: Product) => Promise<void>;
}

interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesContext = createContext<
  FavoritesContextValue | undefined
>(undefined);

export function FavoritesProvider({
  children,
}: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isLoadingFavorites, setIsLoadingFavorites] =
    useState(true);

  useEffect(() => {
    async function loadFavorites(): Promise<void> {
      try {
        const storedFavorites =
          await storageService.get<Product[]>(
            STORAGE_KEYS.FAVORITES
          );

        setFavorites(storedFavorites ?? []);
      } catch {
        setFavorites([]);
      } finally {
        setIsLoadingFavorites(false);
      }
    }

    void loadFavorites();
  }, []);

  const isFavorite = useCallback(
    (productId: number): boolean =>
      favorites.some(
        (product) => product.id === productId
      ),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (product: Product): Promise<void> => {
      const previousFavorites = favorites;

      const productIsFavorite = previousFavorites.some(
        (favorite) => favorite.id === product.id
      );

      const updatedFavorites = productIsFavorite
        ? previousFavorites.filter(
            (favorite) => favorite.id !== product.id
          )
        : [...previousFavorites, product];

      setFavorites(updatedFavorites);

      try {
        await storageService.set(
          STORAGE_KEYS.FAVORITES,
          updatedFavorites
        );
      } catch {
        setFavorites(previousFavorites);

        throw new Error(
          'Não foi possível atualizar os favoritos.'
        );
      }
    },
    [favorites]
  );

  const contextValue = useMemo(
    () => ({
      favorites,
      isLoadingFavorites,
      isFavorite,
      toggleFavorite,
    }),
    [
      favorites,
      isLoadingFavorites,
      isFavorite,
      toggleFavorite,
    ]
  );

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
}