import {
  allowAllModules,
  FREIGHTER_ID,
  StellarWalletsKit,
  WalletNetwork,
} from '@creit.tech/stellar-wallets-kit';
import type { ISupportedWallet } from '@creit.tech/stellar-wallets-kit';

const SELECTED_WALLET_ID = 'selectedWalletId';

function getSelectedWalletId(): string | null {
  return localStorage.getItem(SELECTED_WALLET_ID);
}

const kit = new StellarWalletsKit({
  modules: allowAllModules(),
  network: import.meta.env.VITE_STELLAR_NETWORK_PASSPHRASE as WalletNetwork,
  selectedWalletId: getSelectedWalletId() ?? FREIGHTER_ID,
});

export const signTransaction = kit.signTransaction.bind(kit);

export async function getPublicKey(): Promise<string | null> {
  if (!getSelectedWalletId()) return null;
  try {
    const { address } = await kit.getAddress();
    return address;
  } catch (error) {
    console.error('Error getting public key:', error);
    return null;
  }
}

export async function setWallet(walletId: string): Promise<void> {
  localStorage.setItem(SELECTED_WALLET_ID, walletId);
  kit.setWallet(walletId);
}

export async function disconnect(callback?: () => Promise<void>): Promise<void> {
  localStorage.removeItem(SELECTED_WALLET_ID);
  kit.disconnect();
  if (callback) await callback();
}

export async function connect(callback?: () => Promise<void>): Promise<void> {
  await kit.openModal({
    onWalletSelected: async (option: ISupportedWallet) => {
      try {
        await setWallet(option.id);
        if (callback) await callback();
      } catch (e) {
        console.error('Error connecting wallet:', e);
      }
      return option.id;
    },
  });
}
