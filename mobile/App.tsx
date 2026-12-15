
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

import WalletHomeScreen from './src/screens/WalletHomeScreen';
import CreateWalletScreen from './src/screens/CreateWalletScreen';
import ReceiveScreen from './src/screens/ReceiveScreen';
import SendScreen from './src/screens/SendScreen';
import TransactionReviewScreen from './src/screens/TransactionReviewScreen';
import TransactionHistoryScreen from './src/screens/TransactionHistoryScreen';
import { getRecoveryPhrase } from './src/security/walletSecurity';
import { createWalletAccount } from './src/blockchain/wallet';

type Screen = 'home' | 'create' | 'receive' | 'send' | 'review' | 'history';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const [recipient, setRecipient] = useState('');
  const [sendAmount, setSendAmount] = useState('');

  const [isLoading, setIsLoading] = useState(true);

  const { theme } = useTheme();

  useEffect(() => {
    async function restoreWallet() {
      try {
        const savedPhrase = await getRecoveryPhrase();

        if (savedPhrase) {
          const wallet = createWalletAccount(savedPhrase);
          setWalletAddress(wallet.address);
        }
      } catch (error) {
        console.error('Wallet restoration failed:', error);
      } finally {
        setIsLoading(false);
      }
    }

    restoreWallet();
  }, []);

  if (isLoading) {
    return (
      <View style={{
        flex: 1,
        backgroundColor: theme.background,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={{ color: theme.text, marginTop: 15 }}>
          Restoring your Elix Wallet...
        </Text>
      </View>
    );
  }

  if (currentScreen === 'create') {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <Pressable
          onPress={() => setCurrentScreen('home')}
          style={{ padding: 16, paddingTop: 45 }}
        >
          <Text style={{ color: theme.primary, fontSize: 16 }}>
            ← Back to Home
          </Text>
        </Pressable>

        <CreateWalletScreen />
      </View>
    );
  }
  if (currentScreen === 'history') {
  return (
    <TransactionHistoryScreen
      onBack={() => setCurrentScreen('home')}
    />
  );
  }
  if (currentScreen === 'receive' && walletAddress) {
    return (
      <ReceiveScreen
        walletAddress={walletAddress}
        onBack={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'send' && walletAddress) {
    return (
      <SendScreen
        onBack={() => setCurrentScreen('home')}
        onReview={(to, amount) => {
          setRecipient(to);
          setSendAmount(amount);
          setCurrentScreen('review');
        }}
      />
    );
  }

  if (currentScreen === 'review' && walletAddress) {
    return (
      <TransactionReviewScreen
        walletAddress={walletAddress}
        recipient={recipient}
        amount={sendAmount}
        onBack={() => setCurrentScreen('send')}
        onConfirm={() => {
          Alert.alert(
            'Not implemented yet',
            'Transaction signing and submission will be added in the next step.'
          );
        }}
      />
    );
  }

  return (
    <WalletHomeScreen
      walletAddress={walletAddress}
      onCreateWallet={() => setCurrentScreen('create')}
      onReceive={() => setCurrentScreen('receive')}
      onSend={() => setCurrentScreen('send')}
      onHistory={() => setCurrentScreen('history')}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
