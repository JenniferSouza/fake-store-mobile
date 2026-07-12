import { StatusBar } from 'expo-status-bar';

import { FavoritesProvider } from './src/contexts/FavoritesContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </FavoritesProvider>
  );
}