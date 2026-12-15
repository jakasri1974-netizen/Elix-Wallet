
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import type { Address } from 'viem';

import { useTheme } from '../theme/ThemeContext';
import { getSepoliaBalance } from '../blockchain/balance';

interface WalletHomeScreenProps {
  onCreateWallet: () => void;
  onReceive: () => void;
  onSend: () => void;
  onHistory: () => void;
  walletAddress: string | null;
}

export default function WalletHomeScreen({
  onCreateWallet,
  onReceive,
  onSend,
  onHistory,
  walletAddress,
}: WalletHomeScreenProps) {
  const { theme, mode, setMode } = useTheme();

  const [balance, setBalance] = useState('0');
  const [isLoading, setIsLoading] = useState(false);
  const [balanceError, setBalanceError] = useState('');

  async function loadBalance() {
    if (!walletAddress) {
      setBalance('0');
      return;
    }

    try {
      setIsLoading(true);
      setBalanceError('');

      const result = await getSepoliaBalance(
        walletAddress as Address
      );

      setBalance(result.eth);
    } catch (error) {
      setBalanceError('Unable to load balance. Please retry.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadBalance();
  }, [walletAddress]);

  function showComingSoon(feature: string) {
    Alert.alert(
      feature,
      `${feature} feature will be implemented in a future stage.`
    );
  }

  function shortenAddress(address: string) {
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  }

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
      contentContainerStyle={styles.content}
    >
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.logo, { color: theme.primary }]}>
            ELIX
          </Text>

          <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
            Your Web3 journey starts here
          </Text>
        </View>

        <Pressable
          onPress={() => showComingSoon('Settings')}
          style={[styles.settingsButton, { backgroundColor: theme.surface }]}
        >
          <Text style={{ fontSize: 20 }}>⚙️</Text>
        </Pressable>
      </View>

      {/* Balance Card */}
      <View
        style={[
          styles.balanceCard,
          { backgroundColor: theme.surface },
        ]}
      >
        <Text style={[styles.cardLabel, { color: theme.secondaryText }]}>
          Total Wallet Balance
        </Text>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color={theme.primary}
            style={styles.loader}
          />
        ) : (
          <Text style={[styles.balance, { color: theme.text }]}>
            {balance} ETH
          </Text>
        )}

        <Text style={[styles.network, { color: theme.success }]}>
          ● Sepolia Testnet
        </Text>

        {balanceError ? (
          <Text style={[styles.error, { color: theme.danger }]}>
            {balanceError}
          </Text>
        ) : null}

        <Pressable
          onPress={loadBalance}
          disabled={isLoading || !walletAddress}
          style={[styles.refreshButton, { borderColor: theme.border }]}
        >
          <Text style={{ color: theme.primary, fontWeight: '600' }}>
            ↻ Refresh Balance
          </Text>
        </Pressable>
      </View>

      {/* Wallet Address */}
      {walletAddress ? (
        <View
          style={[
            styles.addressCard,
            { backgroundColor: theme.surface },
          ]}
        >
          <Text style={[styles.cardLabel, { color: theme.secondaryText }]}>
            Your Wallet Address
          </Text>

          <Text style={[styles.address, { color: theme.text }]}>
            {shortenAddress(walletAddress)}
          </Text>

          <Text style={[styles.fullAddress, { color: theme.secondaryText }]}>
            {walletAddress}
          </Text>
        </View>
      ) : (
        <View
          style={[
            styles.addressCard,
            { backgroundColor: theme.surface },
          ]}
        >
          <Text style={[styles.cardLabel, { color: theme.text }]}>
            No Wallet Found
          </Text>

          <Text style={[styles.description, { color: theme.secondaryText }]}>
            Create your self-custodial wallet to get started.
          </Text>

          <Pressable
            onPress={onCreateWallet}
            style={[styles.primaryButton, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.primaryButtonText}>
              Create Wallet
            </Text>
          </Pressable>
        </View>
      )}

      {/* Quick Actions */}
      {walletAddress ? (
        <>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Quick Actions
          </Text>

          <View style={styles.actionsGrid}>
            <Pressable
              onPress={onSend}
              style={[styles.actionCard, { backgroundColor: theme.surface }]}
            >
              <Text style={styles.actionIcon}>↑</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>
                Send
              </Text>
            </Pressable>

            <Pressable
              onPress={onReceive}
              style={[styles.actionCard, { backgroundColor: theme.surface }]}
            >
              <Text style={styles.actionIcon}>↓</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>
                Receive
              </Text>
            </Pressable>

            <Pressable
              onPress={() => showComingSoon('Buy Crypto')}
              style={[styles.actionCard, { backgroundColor: theme.surface }]}
            >
              <Text style={styles.actionIcon}>＋</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>
                Buy
              </Text>
            </Pressable>

            <Pressable
              onPress={() => showComingSoon('Swap')}
              style={[styles.actionCard, { backgroundColor: theme.surface }]}
            >
              <Text style={styles.actionIcon}>⇄</Text>
              <Text style={[styles.actionText, { color: theme.text }]}>
                Swap
              </Text>
            </Pressable>
          </View>

          {/* Transaction History */}
          <Pressable
            onPress={onHistory}
            style={[
              styles.historyButton,
              { backgroundColor: theme.surface },
            ]}
          >
            <Text style={{ fontSize: 21 }}>📜</Text>

            <Text style={[styles.historyText, { color: theme.text }]}>
              Transaction History
            </Text>

            <Text style={{ color: theme.secondaryText, fontSize: 20 }}>
              →
            </Text>
          </Pressable>
        </>
      ) : null}

      {/* Theme Selector */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Appearance
      </Text>

      <View style={[styles.themeCard, { backgroundColor: theme.surface }]}>
        <Text style={[styles.cardLabel, { color: theme.secondaryText }]}>
          Choose your theme
        </Text>

        <View style={styles.themeOptions}>
          {(['light', 'dark', 'system'] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setMode(item)}
              style={[
                styles.themeOption,
                {
                  backgroundColor:
                    mode === item ? theme.primary : theme.background,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text
                style={{
                  color: mode === item ? '#FFFFFF' : theme.text,
                  fontWeight: '600',
                  textTransform: 'capitalize',
                }}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Text style={[styles.footer, { color: theme.secondaryText }]}>
        Elix Wallet • Self-Custody • Sepolia Testnet
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  settingsButton: {
    padding: 12,
    borderRadius: 12,
  },
  balanceCard: {
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  balance: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 12,
  },
  loader: {
    marginVertical: 12,
  },
  network: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: '600',
  },
  error: {
    fontSize: 12,
    marginTop: 10,
  },
  refreshButton: {
    marginTop: 18,
    padding: 11,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
  },
  addressCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 22,
  },
  address: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  fullAddress: {
    fontSize: 11,
    marginTop: 8,
  },
  description: {
    marginTop: 10,
    lineHeight: 20,
  },
  primaryButton: {
    padding: 14,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 14,
    marginTop: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  actionCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  actionIcon: {
    fontSize: 27,
    color: '#6C5CE7',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 14,
    marginBottom: 24,
    gap: 12,
  },
  historyText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  themeCard: {
    padding: 18,
    borderRadius: 16,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 15,
  },
  themeOption: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 30,
  },
});
