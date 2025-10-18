import { useState, useEffect } from 'react';
import { getPublicKey, connect, disconnect } from '../stellar-wallets-kit';
import './ConnectWallet.css';

export function ConnectWallet() {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  async function checkConnection() {
    const key = await getPublicKey();
    setPublicKey(key);
  }

  async function handleConnect() {
    setLoading(true);
    try {
      await connect(async () => {
        await checkConnection();
      });
    } catch (error) {
      console.error('Connection error:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDisconnect() {
    setLoading(true);
    try {
      await disconnect(async () => {
        setPublicKey(null);
      });
    } catch (error) {
      console.error('Disconnect error:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="connect-wallet">
      {publicKey ? (
        <div className="wallet-info">
          <span className="public-key" title={publicKey}>
            Connected: {publicKey.substring(0, 8)}...{publicKey.substring(publicKey.length - 8)}
          </span>
          <button 
            onClick={handleDisconnect} 
            disabled={loading}
            className="btn-secondary"
          >
            {loading ? 'Disconnecting...' : 'Disconnect'}
          </button>
        </div>
      ) : (
        <button 
          onClick={handleConnect} 
          disabled={loading}
          className="btn-primary"
        >
          {loading ? 'Connecting...' : 'Connect Wallet'}
        </button>
      )}
    </div>
  );
}
