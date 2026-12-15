
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

import { useTheme } from '../theme/ThemeContext';

interface Props {
  walletAddress: string;
  onBack: () => void;
}

export default function ReceiveScreen({
  walletAddress,
  onBack,
}: Props) {
  const { theme } = useTheme();

  async function copyAddress() {
    try {
      await Clipboard.setStringAsync(walletAddress);

      Alert.alert(
        'Copied!',
        'Your wallet address has been copied.'
      );
    } catch {
      Alert.alert('Error', 'Unable to copy wallet address.');
    }
  }

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
      contentContainerStyle={styles.content}
    >
      <Pressable onPress={onBack}>
        <Text style={{ color: theme.primary, fontSize: 16 }}>
          ← Back
        </Text>
      </Pressable>

      <Text style={[styles.title, { color: theme.text }]}>
        Receive Crypto
      </Text>

      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        Scan this QR code or share your wallet address to receive crypto.
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: theme.surface },
      ]}>
        <Text style={[styles.label, { color: theme.text }]}>
          Your Wallet QR Code
        </Text>

        <View style={styles.qrContainer}>
          <QRCode
            value={walletAddress}
            size={210}
            backgroundColor="#FFFFFF"
            color="#000000"
          />
        </View>

        <Text style={[styles.label, { color: theme.secondaryText }]}>
          Your Ethereum Address
        </Text>

        <Text
          selectable
          style={[styles.address, { color: theme.primary }]}
        >
          {walletAddress}
        </Text>

        <Pressable
          onPress={copyAddress}
          style={[
            styles.button,
            { backgroundColor: theme.primary },
          ]}
        >
          <Text style={styles.buttonText}>
            Copy Wallet Address
          </Text>
        </Pressable>
      </View>

      <View style={[
        styles.warningCard,
        { backgroundColor: theme.surface },
      ]}>
        <Text style={[styles.warningTitle, { color: theme.danger }]}>
          Important
        </Text>

        <Text style={[
          styles.warning,
          { color: theme.secondaryText },
        ]}>
          This wallet currently uses Sepolia Testnet.
          Only use Sepolia testnet ETH for testing.
          Do not send mainnet funds to this testnet address
          expecting them to appear on Sepolia.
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
    lineHeight: 22,
    marginTop: 12,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginTop: 30,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    alignSelf: 'flex-start',
  },
  qrContainer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginVertical: 25,
  },
  address: {
    fontSize: 13,
    lineHeight: 22,
    fontWeight: '600',
    marginTop: 15,
    textAlign: 'center',
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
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
