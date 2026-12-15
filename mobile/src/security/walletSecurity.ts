
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

import {
  entropyToMnemonic,
  validateMnemonic,
} from '@scure/bip39';

import { wordlist } from '@scure/bip39/wordlists/english.js';

const MNEMONIC_KEY = 'elix_wallet_recovery_phrase';

// Generate a secure 12-word recovery phrase
export async function createRecoveryPhrase(): Promise<string> {
  const entropy = await Crypto.getRandomBytesAsync(16);

  return entropyToMnemonic(
    new Uint8Array(entropy),
    wordlist
  );
}

// Validate recovery phrase
export function verifyRecoveryPhrase(phrase: string): boolean {
  return validateMnemonic(phrase.trim(), wordlist);
}

// Save recovery phrase securely on the device
export async function saveRecoveryPhrase(
  phrase: string
): Promise<void> {
  const cleanPhrase = phrase.trim().toLowerCase();

  if (!verifyRecoveryPhrase(cleanPhrase)) {
    throw new Error('Invalid recovery phrase');
  }

  await SecureStore.setItemAsync(
    MNEMONIC_KEY,
    cleanPhrase
  );
}

// Retrieve saved recovery phrase
export async function getRecoveryPhrase(): Promise<string | null> {
  return await SecureStore.getItemAsync(MNEMONIC_KEY);
}

// Delete saved recovery phrase
export async function deleteRecoveryPhrase(): Promise<void> {
  await SecureStore.deleteItemAsync(MNEMONIC_KEY);
}
