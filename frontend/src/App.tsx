import { useState, useEffect } from 'react';
import { ConnectWallet } from './components/ConnectWallet';
import { RegisterInstitution } from './components/RegisterInstitution';
import { CreateTrial } from './components/CreateTrial';
import { EnrollParticipant } from './components/EnrollParticipant';
import { TrialDashboard } from './components/TrialDashboard';
import { Client, networks } from './contracts/clinical-trials';
import { signTransaction } from './stellar-wallets-kit';
import './App.css';

type Tab = 'dashboard' | 'institutions' | 'trials' | 'participants';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [contractClient, setContractClient] = useState<Client | null>(null);

  useEffect(() => {
    // Initialize the contract client
    const client = new Client({
      networkPassphrase: networks.testnet.networkPassphrase,
      contractId: networks.testnet.contractId,
      rpcUrl: import.meta.env.VITE_STELLAR_RPC_URL,
      publicKey: undefined,
      signTransaction,
    });

    setContractClient(client);
  }, []);

  if (!contractClient) {
    return <div>Loading...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>🏥 Clinical Trials DApp</h1>
          <p className="subtitle">Secure clinical trial management on Stellar blockchain</p>
          <ConnectWallet />
        </div>
      </header>

      <main className="container">
        <nav className="tabs">
          <button
            className={activeTab === 'dashboard' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={activeTab === 'institutions' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('institutions')}
          >
            🏥 Institutions
          </button>
          <button
            className={activeTab === 'trials' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('trials')}
          >
            🔬 Trials
          </button>
          <button
            className={activeTab === 'participants' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('participants')}
          >
            👥 Participants
          </button>
        </nav>

        <div className="tab-content">
          {activeTab === 'dashboard' && (
            <TrialDashboard contractClient={contractClient} />
          )}
          
          {activeTab === 'institutions' && (
            <RegisterInstitution contractClient={contractClient} />
          )}
          
          {activeTab === 'trials' && (
            <CreateTrial contractClient={contractClient} />
          )}
          
          {activeTab === 'participants' && (
            <EnrollParticipant contractClient={contractClient} />
          )}
        </div>

        <div className="info-section">
          <h3>ℹ️ About This DApp</h3>
          <p>
            This decentralized application manages clinical trials on the Stellar blockchain,
            providing transparency and immutability for:
          </p>
          <ul>
            <li>Healthcare institution registration</li>
            <li>Clinical trial creation and management</li>
            <li>Participant enrollment with consent tracking</li>
            <li>Data integrity through blockchain verification</li>
          </ul>
          <div className="contract-info">
            <strong>Contract ID:</strong>{' '}
            <code>{import.meta.env.VITE_CONTRACT_ID}</code>
          </div>
          <div className="network-info">
            <strong>Network:</strong> Stellar Testnet
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Built with ❤️ on Stellar • Powered by Soroban Smart Contracts
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
