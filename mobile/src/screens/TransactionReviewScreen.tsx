
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import type { Address } from 'viem';

import { useTheme } from '../theme/ThemeContext';
import { estimateTransferFee } from '../blockchain/transaction';

interface Props {
  walletAddress: string;
  recipient: string;
  amount: string;
  onBack: () => void;
  onConfirm: () => void;
}

interface FeeDetails {
  gasLimit: string;
  gasPrice: string;
  estimatedFee: string;
  totalCost: string;
}

export default function TransactionReviewScreen({
  walletAddress,
  recipient,
  amount,
  onBack,
  onConfirm,
}: Props) {
  const { theme } = useTheme();

  const [feeDetails, setFeeDetails] = useState<FeeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadFee() {
      try {
        setLoading(true);
        setError('');

        const result = await estimateTransferFee(
          walletAddress as Address,
          recipient as Address,
          amount
        );

        if (active) {
          setFeeDetails(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to estimate gas fee.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadFee();

    return () => {
      active = false;
    };
  }, [walletAddress, recipient, amount]);

  function confirmTransaction() {
    if (!feeDetails) {
      Alert.alert('Fee unavailable', 'Please estimate the fee again.');
      return;
    }

    onConfirm();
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
        Review Transaction
      </Text>

      <Text style={[
        styles.subtitle,
        { color: theme.secondaryText },
      ]}>
        Check the details carefully before proceeding.
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: theme.surface },
      ]}>
        <Text style={[styles.label, { color: theme.secondaryText }]}>
          Sending Amount
        </Text>

        <Text style={[styles.amount, { color: theme.text }]}>
          {amount} ETH
        </Text>

        <View style={styles.divider} />

        <Text style={[styles.label, { color: theme.secondaryText }]}>
          From
        </Text>

        <Text selectable style={[styles.address, { color: theme.text }]}>
          {walletAddress}
        </Text>

        <Text style={[styles.label, { color: theme.secondaryText }]}>
          To
        </Text>

        <Text selectable style={[styles.address, { color: theme.text }]}>
          {recipient}
        </Text>

        <View style={styles.divider} />

        <Text style={[styles.label, { color: theme.secondaryText }]}>
          Network
        </Text>

        <Text style={[styles.value, { color: theme.text }]}>
          Sepolia Testnet
        </Text>

        <View style={styles.divider} />

        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Network Fee Estimate
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={theme.primary}
            style={{ marginVertical: 20 }}
          />
        ) : error ? (
          <Text style={{ color: theme.danger, marginTop: 12 }}>
            {error}
          </Text>
        ) : feeDetails ? (
          <>
            <View style={styles.feeRow}>
              <Text style={[styles.label, { color: theme.secondaryText }]}>
                Gas Limit
              </Text>
              <Text style={[styles.value, { color: theme.text }]}>
                {feeDetails.gasLimit}
              </Text>
            </View>

            <View style={styles.feeRow}>
              <Text style={[styles.label, { color: theme.secondaryText }]}>
                Estimated Network Fee
              </Text>
              <Text style={[styles.value, { color: theme.text }]}>
                {feeDetails.estimatedFee} ETH
              </Text>
            </View>

            <View style={styles.feeRow}>
              <Text style={[styles.label, { color: theme.secondaryText }]}>
                Estimated Total
              </Text>
              <Text style={[styles.total, { color: theme.primary }]}>
                {feeDetails.totalCost} ETH
              </Text>
            </View>
          </>
        ) : null}
      </View>

      <Text style={[
        styles.warning,
        { color: theme.secondaryText },
      ]}>
        Gas fees are estimates and may change before the transaction
        is submitted. Your wallet must have enough ETH for both the
        transfer and network fee.
      </Text>

      <Pressable
        onPress={confirmTransaction}
        disabled={loading || !feeDetails || !!error}
        style={[
          styles.button,
          {
            backgroundColor:
              loading || !feeDetails || !!error
                ? theme.secondaryText
                : theme.primary,
          },
        ]}
      >
        <Text style={styles.buttonText}>
          Continue to Confirmation
        </Text>
      </Pressable>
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
    marginTop: 28,
  },
  label: {
    fontSize: 13,
    marginBottom: 8,
  },
  amount: {
    fontSize: 29,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  address: {
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 20,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#88888833',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
    gap: 12,
  },
  total: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  warning: {
    fontSize: 13,
    lineHeight: 21,
    marginTop: 20,
  },
  button: {
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
