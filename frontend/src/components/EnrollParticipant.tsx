import { useState } from 'react';
import { Buffer } from 'buffer';
import { getPublicKey, signTransaction } from '../stellar-wallets-kit';
import './EnrollParticipant.css';

interface EnrollParticipantProps {
  contractClient: any;
  onSuccess?: () => void;
}

export function EnrollParticipant({ contractClient, onSuccess }: EnrollParticipantProps) {
  const [participantId, setParticipantId] = useState('');
  const [trialId, setTrialId] = useState('');
  const [consentHash, setConsentHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function generateParticipantId() {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    const hex = Array.from(array)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
    setParticipantId(hex);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const publicKey = await getPublicKey();
      if (!publicKey) {
        setError('Please connect your wallet first (institution)');
        return;
      }

      if (participantId.length !== 64 || trialId.length !== 64) {
        setError('IDs must be 32 bytes (64 hex characters)');
        return;
      }

      contractClient.options.publicKey = publicKey;
      contractClient.options.signTransaction = signTransaction;

      const participantIdBytes = Buffer.from(participantId, 'hex');
      const trialIdBytes = Buffer.from(trialId, 'hex');

      const tx = await contractClient.enroll_participant({
        participant_id: participantIdBytes,
        trial_id: trialIdBytes,
        institution: publicKey,
        consent_hash: consentHash,
      });

      await tx.signAndSend();

      setSuccess('Participant enrolled successfully!');
      setParticipantId('');
      setTrialId('');
      setConsentHash('');
      
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error('Error enrolling participant:', err);
      setError(err.message || 'Failed to enroll participant');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="enroll-participant">
      <h2>Enroll Participant</h2>
      <p className="description">
        Add a participant to a clinical trial with consent verification
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="participant-id">Participant ID (32 bytes hex)</label>
          <div className="input-with-button">
            <input
              id="participant-id"
              type="text"
              value={participantId}
              onChange={(e) => setParticipantId(e.target.value)}
              placeholder="64 character hex string"
              required
              disabled={loading}
              pattern="[a-fA-F0-9]{64}"
            />
            <button 
              type="button" 
              onClick={generateParticipantId}
              className="btn-secondary"
              disabled={loading}
            >
              Generate
            </button>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="trial-id">Trial ID (32 bytes hex)</label>
          <input
            id="trial-id"
            type="text"
            value={trialId}
            onChange={(e) => setTrialId(e.target.value)}
            placeholder="Trial ID from trial creation"
            required
            disabled={loading}
            pattern="[a-fA-F0-9]{64}"
          />
        </div>

        <div className="form-group">
          <label htmlFor="consent-hash">Consent Document Hash</label>
          <textarea
            id="consent-hash"
            value={consentHash}
            onChange={(e) => setConsentHash(e.target.value)}
            placeholder="Hash of signed consent form"
            required
            disabled={loading}
          />
          <small>Cryptographic hash of the participant's signed consent</small>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Enrolling...' : 'Enroll Participant'}
        </button>
      </form>
    </div>
  );
}
