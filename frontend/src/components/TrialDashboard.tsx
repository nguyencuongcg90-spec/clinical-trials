import { useState, useEffect } from 'react';
import './TrialDashboard.css';

interface TrialDashboardProps {
  contractClient: any;
}

export function TrialDashboard({ contractClient }: TrialDashboardProps) {
  const [trialCount, setTrialCount] = useState<number>(0);
  const [participantCount, setParticipantCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    setLoading(true);
    setError('');
    try {
      // For read-only calls, use simulate() instead of signAndSend()
      const trialCountTx = await contractClient.get_trial_count();
      const participantCountTx = await contractClient.get_participant_count();
      
      const { result: trials } = await trialCountTx.simulate();
      const { result: participants } = await participantCountTx.simulate();
      
      setTrialCount(trials);
      setParticipantCount(participants);
    } catch (err: any) {
      console.error('Error loading stats:', err);
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="trial-dashboard">
      <h2>Clinical Trials Dashboard</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{loading ? '...' : trialCount}</div>
          <div className="stat-label">Total Trials</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{loading ? '...' : participantCount}</div>
          <div className="stat-label">Total Participants</div>
        </div>
      </div>

      <button 
        onClick={loadStats} 
        disabled={loading}
        className="btn-secondary refresh-btn"
      >
        {loading ? 'Refreshing...' : 'Refresh Stats'}
      </button>
    </div>
  );
}
