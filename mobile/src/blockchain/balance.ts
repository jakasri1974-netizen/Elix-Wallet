
import { formatEther, type Address } from 'viem';

import { sepoliaClient } from './network';

export async function getSepoliaBalance(address: Address) {
  try {
    const balance = await sepoliaClient.getBalance({
      address,
    });

    return {
      wei: balance.toString(),
      eth: formatEther(balance),
      network: 'Sepolia Testnet',
    };
  } catch (error) {
    console.error('Balance fetching failed:', error);

    throw new Error(
      'Unable to fetch Sepolia ETH balance. Please try again.'
    );
  }
}
