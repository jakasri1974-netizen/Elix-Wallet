
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useTheme } from '../theme/ThemeContext';

interface RecoveryPhraseScreenProps {
  phrase: string;
  onContinue: () => void;
}

export default function RecoveryPhraseScreen({
  phrase,
  onContinue,
}: RecoveryPhraseScreenProps) {
  const { theme } = useTheme();
  const words = phrase.split(' ');

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Your Recovery Phrase
      </Text>

      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        Write down these 12 words in the correct order.
        They are the key to recovering your wallet.
      </Text>

      <View style={styles.grid}>
        {words.map((word, index) => (
          <View
            key={index}
            style={[
              styles.wordCard,
              { backgroundColor: theme.surface,
                borderColor: theme.border },
            ]}
          >
            <Text style={{ color: theme.secondaryText }}>
              {index + 1}.
            </Text>
            <Text style={[styles.word, { color: theme.text }]}>
              {word}
            </Text>
          </View>
        ))}
      </View>

      <View style={[
        styles.warningCard,
        { backgroundColor: theme.card },
      ]}>
        <Text style={[styles.warning, { color: theme.danger }]}>
          Never share your recovery phrase with anyone.
          Elix Wallet support will never ask for it.
        </Text>
      </View>

      <Text
        style={[styles.continueButton, { backgroundColor: theme.primary }]}
        onPress={onContinue}
      >
        I have saved my recovery phrase
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 22,
    paddingTop: 35,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 25,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  wordCard: {
    width: '31%',
    minHeight: 55,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  word: {
    fontSize: 13,
    fontWeight: '600',
  },
  warningCard: {
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
  },
  warning: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
  },
  continueButton: {
    overflow: 'hidden',
    color: '#FFFFFF',
    textAlign: 'center',
    padding: 16,
    borderRadius: 12,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 30,
  },
});
