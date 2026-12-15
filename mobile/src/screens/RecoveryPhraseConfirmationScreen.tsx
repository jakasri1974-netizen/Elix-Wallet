
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { useTheme } from '../theme/ThemeContext';

interface Props {
  phrase: string;
  onVerified: () => Promise<void> | void;
}

const positions = [2, 6, 10];

export default function RecoveryPhraseConfirmationScreen({
  phrase,
  onVerified,
}: Props) {
  const { theme } = useTheme();

  const words = phrase.trim().split(/\s+/);

  const [answers, setAnswers] = useState(['', '', '']);
  const [loading, setLoading] = useState(false);

  const allFilled = answers.every(
    answer => answer.trim().length > 0
  );

  async function verifyAnswers() {
    if (!allFilled || loading) {
      return;
    }

    const correct = positions.every((position, index) => {
      return (
        answers[index].trim().toLowerCase() ===
        words[position - 1].toLowerCase()
      );
    });

    if (!correct) {
      Alert.alert(
        'Incorrect Words',
        'Some words do not match your recovery phrase. Please try again.'
      );

      return;
    }

    try {
      setLoading(true);
      await onVerified();
    } finally {
      setLoading(false);
    }
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Confirm Recovery Phrase
      </Text>

      <Text
        style={[
          styles.subtitle,
          { color: theme.secondaryText },
        ]}
      >
        Enter the requested words from your recovery phrase
        to verify your backup.
      </Text>

      {positions.map((position, index) => (
        <View key={position} style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>
            Word #{position}
          </Text>

          <TextInput
            value={answers[index]}
            onChangeText={value => {
              setAnswers(previous => {
                const updated = [...previous];

                updated[index] = value
                  .toLowerCase()
                  .replace(/\s/g, '');

                return updated;
              });
            }}
            placeholder={`Enter word ${position}`}
            placeholderTextColor={theme.secondaryText}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!loading}
            style={[
              styles.input,
              {
                color: theme.text,
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          />
        </View>
      ))}

      <Pressable
        onPress={verifyAnswers}
        disabled={!allFilled || loading}
        style={[
          styles.button,
          {
            backgroundColor: allFilled
              ? theme.primary
              : theme.border,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            Verify Recovery Phrase
          </Text>
        )}
      </Pressable>

      <Text style={[styles.footer, { color: theme.secondaryText }]}>
        Your recovery phrase is checked locally on this device.
        Never share it with anyone.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 35,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footer: {
    fontSize: 12,
    lineHeight: 19,
    marginTop: 22,
  },
});
