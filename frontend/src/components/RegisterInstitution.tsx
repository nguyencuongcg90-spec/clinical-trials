import { useState } from 'react';
import { getPublicKey, signTransaction } from '../stellar-wallets-kit';
import './RegisterInstitution.css';

interface RegisterInstitutionProps {
  contractClient: any;
  onSuccess?: () => void;
}

export function RegisterInstitution({ contractClient, onSuccess }: RegisterInstitutionProps) {
  const [institutionAddress, setInstitutionAddress] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

      contractClient.options.publicKey = publicKey;
      contractClient.options.signTransaction = signTransaction;

      const tx = await contractClient.register_institution({
        institution_address: institutionAddress,
        name: institutionName,
      });

      await tx.signAndSend();

      setSuccess(`Institution "${institutionName}" registered successfully!`);
      setInstitutionAddress('');
      setInstitutionName('');
      
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error('Error registering institution:', err);
      setError(err.message || 'Failed to register institution');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-institution">
      <h2>Register Healthcare Institution</h2>
      <p className="description">
        Register hospitals or research centers to participate in clinical trials
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="institution-address">Institution Address (Public Key)</label>
          <input
            id="institution-address"
            type="text"
            value={institutionAddress}
            onChange={(e) => setInstitutionAddress(e.target.value)}
            placeholder="G..."
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="institution-name">Institution Name</label>
          <input
            id="institution-name"
            type="text"
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder="City General Hospital"
            required
            disabled={loading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Registering...' : 'Register Institution'}
        </button>
      </form>
    </div>
  );
}
