import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import { useTheme } from '../theme/ThemeContext';

interface Props {
  onBack: () => void;
}

export default function TransactionHistoryScreen({
  onBack,
}: Props) {
  const { theme } = useTheme();

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <Pressable onPress={onBack}>
        <Text style={{ color: theme.primary, fontSize: 16 }}>
          ← Back
        </Text>
      </Pressable>

      <Text style={[styles.title, { color: theme.text }]}>
        Transaction History
      </Text>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface },
        ]}
      >
        <Text style={[styles.emptyTitle, { color: theme.text }]}>
          No Transactions Yet
        </Text>

        <Text
          style={[
            styles.description,
            { color: theme.secondaryText },
          ]}
        >
          Your confirmed Sepolia transactions will appear here.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 55,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 25,
  },
  card: {
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
  },
});