
import {
  parseEther,
  formatEther,
  type Address,
} from 'viem';

import { sepoliaClient } from './network';

export async function estimateTransferFee(
  from: Address,
  to: Address,
  amount: string
) {
  try {
    const value = parseEther(amount);

    if (value <= 0n) {
      throw new Error('Amount must be greater than zero');
    }

    const gasPrice = await sepoliaClient.getGasPrice();

    const gasLimit = await sepoliaClient.estimateGas({
      account: from,
      to,
      value,
    });

    const estimatedFee = gasLimit * gasPrice;

    return {
      gasLimit: gasLimit.toString(),
      gasPrice: formatEther(gasPrice),
      estimatedFee: formatEther(estimatedFee),
      totalCost: formatEther(value + estimatedFee),
    };
  } catch (error) {
    console.error('Gas estimation failed:', error);
    throw new Error(
      'Unable to estimate transaction fee. Please try again.'
    );
  }
}
import { createWalletClient, http } from 'viem';
import { sepolia } from 'viem/chains';
import { getSigningAccount } from './wallet';
export async function sendSepoliaTransaction(
  recipient: Address,
  amount: string
) {
  const account = await getSigningAccount();

  const walletClient = createWalletClient({
    account,
    chain: sepolia,
    transport: http(
      'https://ethereum-sepolia-rpc.publicnode.com'
    ),
  });

  const hash = await walletClient.sendTransaction({
    account,
    to: recipient,
    value: parseEther(amount),
  });

  return hash;
}
export async function waitForTransaction(hash: `0x${string}`) {
  try {
    const receipt = await sepoliaClient.waitForTransactionReceipt({
      hash,
    });

    return {
      transactionHash: receipt.transactionHash,
      status: receipt.status,
      blockNumber: receipt.blockNumber.toString(),
    };
  } catch (error) {
    console.error('Transaction confirmation failed:', error);

    throw new Error(
      'Unable to confirm transaction. Please check the network.'
    );
  }
}