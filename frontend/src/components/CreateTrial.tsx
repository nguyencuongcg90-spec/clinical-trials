import { useState } from 'react';
import { Buffer } from 'buffer';
import { getPublicKey, signTransaction } from '../stellar-wallets-kit';
import './CreateTrial.css';

interface CreateTrialProps {
  contractClient: any;
  onSuccess?: () => void;
}

export function CreateTrial({ contractClient, onSuccess }: CreateTrialProps) {
  const [trialId, setTrialId] = useState('');
  const [title, setTitle] = useState('');
  const [protocolHash, setProtocolHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Generate random trial ID
  function generateTrialId() {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    const hex = Array.from(array)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
    setTrialId(hex);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const publicKey = await getPublicKey();
      if (!publicKey) {
        setError('Please connect your wallet first');
        return;
      }

      if (trialId.length !== 64) {
        setError('Trial ID must be 32 bytes (64 hex characters)');
        return;
      }

      contractClient.options.publicKey = publicKey;
      contractClient.options.signTransaction = signTransaction;

      // Convert hex string to BytesN<32>
      const trialIdBytes = Buffer.from(trialId, 'hex');

      const tx = await contractClient.create_trial({
        trial_id: trialIdBytes,
        title: title,
        principal_investigator: publicKey,
        protocol_hash: protocolHash,
      });

      await tx.signAndSend();

      setSuccess(`Clinical trial "${title}" created successfully!`);
      setTrialId('');
      setTitle('');
      setProtocolHash('');
      
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error('Error creating trial:', err);
      setError(err.message || 'Failed to create trial');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="create-trial">
      <h2>Create Clinical Trial</h2>
      <p className="description">
        Initialize a new clinical trial with protocol details
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="trial-id">Trial ID (32 bytes hex)</label>
          <div className="input-with-button">
            <input
              id="trial-id"
              type="text"
              value={trialId}
              onChange={(e) => setTrialId(e.target.value)}
              placeholder="64 character hex string"
              required
              disabled={loading}
              pattern="[a-fA-F0-9]{64}"
            />
            <button 
              type="button" 
              onClick={generateTrialId}
              className="btn-secondary"
              disabled={loading}
            >
              Generate
            </button>
          </div>
          <small>Click "Generate" to create a random trial ID</small>
        </div>

        <div className="form-group">
          <label htmlFor="title">Trial Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Phase III Study of Treatment X"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="protocol-hash">Protocol Document Hash</label>
          <textarea
            id="protocol-hash"
            value={protocolHash}
            onChange={(e) => setProtocolHash(e.target.value)}
            placeholder="IPFS hash or SHA-256 of protocol document"
            required
            disabled={loading}
          />
          <small>Hash of the trial protocol document (for verification)</small>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Creating Trial...' : 'Create Trial'}
        </button>
      </form>
    </div>
  );
}
