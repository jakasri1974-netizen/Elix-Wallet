
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useTheme } from '../theme/ThemeContext';

import {
  createRecoveryPhrase,
  saveRecoveryPhrase,
  getRecoveryPhrase,
} from '../security/walletSecurity';

import { createWalletAccount } from '../blockchain/wallet';

import RecoveryPhraseScreen from './RecoveryPhraseScreen';
import RecoveryPhraseConfirmationScreen from './RecoveryPhraseConfirmationScreen';

type WalletStep = 'start' | 'phrase' | 'confirm' | 'complete';

export default function CreateWalletScreen() {
  const { theme } = useTheme();

  const [step, setStep] = useState<WalletStep>('start');
  const [phrase, setPhrase] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCreateWallet() {
    try {
      setLoading(true);

      const existingPhrase = await getRecoveryPhrase();

      if (existingPhrase) {
        Alert.alert(
          'Wallet Already Exists',
          'A wallet is already saved on this device.'
        );
        return;
      }

      const newPhrase = await createRecoveryPhrase();

      setPhrase(newPhrase);
      setStep('phrase');
    } catch {
      Alert.alert(
        'Wallet Creation Failed',
        'Unable to generate a recovery phrase.'
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleVerified() {
    try {
      setLoading(true);

      const wallet = createWalletAccount(phrase);

      await saveRecoveryPhrase(phrase);

      setWalletAddress(wallet.address);
      setPhrase('');
      setStep('complete');
    } catch {
      Alert.alert(
        'Wallet Creation Failed',
        'Unable to complete wallet creation. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  if (step === 'phrase') {
    return (
      <RecoveryPhraseScreen
        phrase={phrase}
        onContinue={() => setStep('confirm')}
      />
    );
  }

  if (step === 'confirm') {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <RecoveryPhraseConfirmationScreen
          phrase={phrase}
          onVerified={handleVerified}
        />

        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={theme.primary} />
            <Text style={styles.loadingText}>
              Creating your wallet...
            </Text>
          </View>
        )}
      </View>
    );
  }

  if (step === 'complete') {
    return (
      <View style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}>
        <Text style={styles.successIcon}>✓</Text>

        <Text style={[
          styles.title,
          { color: theme.text },
        ]}>
          Wallet Created Successfully!
        </Text>

        <Text style={[
          styles.subtitle,
          { color: theme.secondaryText },
        ]}>
          Your Elix self-custodial wallet is ready.
        </Text>

        <View style={[
          styles.card,
          { backgroundColor: theme.surface },
        ]}>
          <Text style={[
            styles.cardTitle,
            { color: theme.text },
          ]}>
            Your Ethereum Address
          </Text>

          <Text style={[
            styles.address,
            { color: theme.primary },
          ]}>
            {walletAddress}
          </Text>

          <Text style={[
            styles.description,
            { color: theme.secondaryText },
          ]}>
            This is your public wallet address. You can share it
            to receive supported crypto assets.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[
      styles.container,
      { backgroundColor: theme.background },
    ]}>
      <Text style={[
        styles.title,
        { color: theme.text },
      ]}>
        Create Your Wallet
      </Text>

      <Text style={[
        styles.subtitle,
        { color: theme.secondaryText },
      ]}>
        Generate your own secure self-custodial Web3 wallet.
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: theme.surface },
      ]}>
        <Text style={[
          styles.cardTitle,
          { color: theme.text },
        ]}>
          Secure Wallet Setup
        </Text>

        <Text style={[
          styles.description,
          { color: theme.secondaryText },
        ]}>
          Elix Wallet will generate a unique 12-word recovery
          phrase directly on your device.
        </Text>

        <Text style={[
          styles.warning,
          { color: theme.danger },
        ]}>
          Never share your recovery phrase or private key.
        </Text>

        <Pressable
          onPress={handleCreateWallet}
          disabled={loading}
          style={[
            styles.button,
            { backgroundColor: theme.primary },
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Generate Recovery Phrase
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 35,
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 12,
    lineHeight: 22,
    textAlign: 'center',
  },
  card: {
    marginTop: 30,
    padding: 22,
    borderRadius: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 14,
  },
  warning: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 20,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  successIcon: {
    fontSize: 55,
    color: '#16A36A',
    textAlign: 'center',
    marginBottom: 20,
  },
  address: {
    fontSize: 14,
    lineHeight: 23,
    marginTop: 15,
    fontWeight: '600',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 12,
  },
});
