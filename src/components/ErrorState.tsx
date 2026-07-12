import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors } from '../constants/theme';

interface ErrorStateProps {
  onRetry: () => void;
}

export function ErrorState({
  onRetry,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Não foi possível carregar os produtos
      </Text>

      <Text style={styles.description}>
        Verifique sua conexão e tente novamente.
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Tentar carregar novamente"
        onPress={onRetry}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          Tentar novamente
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    marginTop: 8,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  button: {
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  buttonText: {
    color: colors.surface,
    fontWeight: '700',
  },
});