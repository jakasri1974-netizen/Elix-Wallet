import { mnemonicToAccount } from 'viem/accounts';

import { verifyRecoveryPhrase } from '../security/walletSecurity';
import { getRecoveryPhrase } from '../security/walletSecurity';

// Create wallet account from recovery phrase
export function createWalletAccount(mnemonic: string) {
  if (!verifyRecoveryPhrase(mnemonic)) {
    throw new Error('Invalid recovery phrase');
  }

  const account = mnemonicToAccount(mnemonic, {
    addressIndex: 0,
    accountIndex: 0,
  });

  return {
    address: account.address,
  };
}

// Retrieve wallet account securely for transaction signing
export async function getSigningAccount() {
  const mnemonic = await getRecoveryPhrase();

  if (!mnemonic) {
    throw new Error('Wallet recovery phrase not found');
  }

  if (!verifyRecoveryPhrase(mnemonic)) {
    throw new Error('Invalid recovery phrase');
  }

  return mnemonicToAccount(mnemonic, {
    addressIndex: 0,
    accountIndex: 0,
  });
}