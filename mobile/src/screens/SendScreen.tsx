
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';

import { isAddress } from 'viem';

import { useTheme } from '../theme/ThemeContext';

interface Props {
  onBack: () => void;
  onReview: (recipient: string, amount: string) => void;
}

export default function SendScreen({
  onBack,
  onReview,
}: Props) {
  const { theme } = useTheme();

  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  function continueToReview() {
    const cleanAddress = recipient.trim();

    if (!isAddress(cleanAddress)) {
      Alert.alert(
        'Invalid Address',
        'Please enter a valid Ethereum wallet address.'
      );
      return;
    }

    const numericAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      Alert.alert(
        'Invalid Amount',
        'Please enter a valid ETH amount greater than zero.'
      );
      return;
    }

    onReview(cleanAddress, amount.trim());
  }

  const isFormValid =
    isAddress(recipient.trim()) &&
    amount.trim().length > 0 &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0;

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable onPress={onBack}>
        <Text style={{ color: theme.primary, fontSize: 16 }}>
          ← Back
        </Text>
      </Pressable>

      <Text style={[styles.title, { color: theme.text }]}>
        Send Crypto
      </Text>

      <Text style={[
        styles.subtitle,
        { color: theme.secondaryText },
      ]}>
        Transfer ETH to another wallet address.
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: theme.surface },
      ]}>
        <Text style={[styles.label, { color: theme.text }]}>
          Recipient Address
        </Text>

        <TextInput
          value={recipient}
          onChangeText={setRecipient}
          placeholder="0x..."
          placeholderTextColor={theme.secondaryText}
          autoCapitalize="none"
          autoCorrect={false}
          style={[
            styles.input,
            {
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
        />

        <Text style={[
          styles.label,
          { color: theme.text, marginTop: 25 },
        ]}>
          Amount (ETH)
        </Text>

        <TextInput
          value={amount}
          onChangeText={setAmount}
          placeholder="0.01"
          placeholderTextColor={theme.secondaryText}
          keyboardType="decimal-pad"
          style={[
            styles.input,
            {
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
        />

        <Pressable
          onPress={continueToReview}
          disabled={!isFormValid}
          style={[
            styles.button,
            {
              backgroundColor: isFormValid
                ? theme.primary
                : theme.secondaryText,
            },
          ]}
        >
          <Text style={styles.buttonText}>
            Continue
          </Text>
        </Pressable>
      </View>

      <View style={[
        styles.warningCard,
        { backgroundColor: theme.surface },
      ]}>
        <Text style={[
          styles.warningTitle,
          { color: theme.danger },
        ]}>
          Sepolia Testnet Only
        </Text>

        <Text style={[
          styles.warning,
          { color: theme.secondaryText },
        ]}>
          This screen is for testing ETH transfers on Sepolia.
          Always verify the recipient address and amount before
          approving a transaction.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 40,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 35,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 12,
    lineHeight: 22,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginTop: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    fontSize: 14,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  warningCard: {
    padding: 18,
    borderRadius: 14,
    marginTop: 22,
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  warning: {
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
});
