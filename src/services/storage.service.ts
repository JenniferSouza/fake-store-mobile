import AsyncStorage from '@react-native-async-storage/async-storage';

export const storageService = {
  async get<T>(key: string): Promise<T | null> {
    const value = await AsyncStorage.getItem(key);

    if (value === null) {
      return null;
    }

    return JSON.parse(value) as T;
  },

  async set<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(
      key,
      JSON.stringify(value)
    );
  },
};