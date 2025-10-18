# Frontend-Contract Integration Reference

## How the Frontend Connects to the Smart Contract

### 1. Contract Client Initialization

**File**: `frontend/src/App.tsx`

```typescript
import { Client, networks } from './contracts/clinical-trials';
import { signTransaction } from './stellar-wallets-kit';

// Initialize contract client
const client = new Client({
  networkPassphrase: networks.testnet.networkPassphrase,
  contractId: networks.testnet.contractId,
  rpcUrl: import.meta.env.VITE_STELLAR_RPC_URL,
  publicKey: undefined,  // Set when user connects wallet
  signTransaction,       // Function to sign with wallet
});
```

### 2. Contract Method Calls

Each component calls contract methods using the generated TypeScript client:

#### Register Institution

**File**: `frontend/src/components/RegisterInstitution.tsx`

```typescript
// Set signing info
contractClient.options.publicKey = publicKey;
contractClient.options.signTransaction = signTransaction;

// Call contract method
const tx = await contractClient.register_institution({
  institution_address: institutionAddress,
  name: institutionName,
});

// Sign and submit transaction
await tx.signAndSend();
```

#### Create Trial

**File**: `frontend/src/components/CreateTrial.tsx`

```typescript
// Convert hex string to bytes
const trialIdBytes = Buffer.from(trialId, 'hex');

// Call contract
const tx = await contractClient.create_trial({
  trial_id: trialIdBytes,
  title: title,
  principal_investigator: publicKey,
  protocol_hash: protocolHash,
});

await tx.signAndSend();
```

#### Enroll Participant

**File**: `frontend/src/components/EnrollParticipant.tsx`

```typescript
const participantIdBytes = Buffer.from(participantId, 'hex');
const trialIdBytes = Buffer.from(trialId, 'hex');

const tx = await contractClient.enroll_participant({
  participant_id: participantIdBytes,
  trial_id: trialIdBytes,
  institution: publicKey,
  consent_hash: consentHash,
});

await tx.signAndSend();
```

#### Get Statistics

**File**: `frontend/src/components/TrialDashboard.tsx`

```typescript
// Read-only calls (no signature needed)
const trialCountTx = await contractClient.get_trial_count();
const participantCountTx = await contractClient.get_participant_count();

// Execute calls
const { result: trials } = await trialCountTx.signAndSend();
const { result: participants } = await participantCountTx.signAndSend();
```

### 3. Wallet Integration

**File**: `frontend/src/stellar-wallets-kit.ts`

```typescript
import { StellarWalletsKit } from '@creit.tech/stellar-wallets-kit';

// Initialize wallet kit
const kit = new StellarWalletsKit({
  modules: allowAllModules(),
  network: 'Test SDF Network ; September 2015',
  selectedWalletId: getSelectedWalletId() ?? FREIGHTER_ID,
});

// Export signing function for contract client
export const signTransaction = kit.signTransaction.bind(kit);

// Get user's public key
export async function getPublicKey() {
  const { address } = await kit.getAddress();
  return address;
}
```

### 4. Data Flow

```
User Action (UI)
    ↓
Component Event Handler
    ↓
Get Wallet Public Key
    ↓
Set Contract Client Options (publicKey, signTransaction)
    ↓
Call Contract Method (returns AssembledTransaction)
    ↓
signAndSend() - Opens Freighter for signature
    ↓
User Approves in Freighter
    ↓
Transaction Submitted to Stellar Network
    ↓
RPC Response with Result
    ↓
Update UI with Success/Error
```

### 5. Type Safety

The generated TypeScript client provides full type safety:

```typescript
// Generated types from contract
export interface ClinicalTrial {
  trial_id: Buffer;
  title: string;
  principal_investigator: string;
  protocol_hash: string;
  status: TrialStatus;
  participant_count: number;
  created_at: bigint;
}

export enum TrialStatus {
  Planning = 1,
  Recruiting = 2,
  Active = 3,
  Completed = 4,
}

// Error types
export const TrialError = {
  1: { message: "TrialAlreadyExists" },
  2: { message: "TrialNotFound" },
  3: { message: "Unauthorized" },
  4: { message: "ParticipantAlreadyEnrolled" },
  5: { message: "ParticipantNotFound" },
  6: { message: "TrialNotActive" },
  7: { message: "InstitutionNotAuthorized" }
};
```

### 6. Configuration

**File**: `frontend/.env`

```env
VITE_STELLAR_NETWORK=testnet
VITE_STELLAR_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
VITE_CONTRACT_ID=CDWCWGS3JOCUPN6UQ2Y4GFS2M33PEK35FDMJCYLAJYHTE6HGDJAE6O24
```

### 7. Contract to Frontend Mapping

| Contract Function | Frontend Component | User Role | Description |
|-------------------|-------------------|-----------|-------------|
| `initialize` | N/A | Admin | Initial setup (done via script) |
| `register_institution` | RegisterInstitution | Admin | Add hospitals |
| `create_trial` | CreateTrial | PI | Start new trial |
| `update_trial_status` | Future feature | PI | Change trial phase |
| `enroll_participant` | EnrollParticipant | Institution | Add participant |
| `get_trial` | Future feature | Anyone | Query trial |
| `get_participant` | Future feature | Authorized | Query participant |
| `get_institution` | Future feature | Anyone | Query institution |
| `get_trial_count` | TrialDashboard | Anyone | Get total trials |
| `get_participant_count` | TrialDashboard | Anyone | Get total participants |

### 8. Transaction Flow Example

#### Creating a Trial

```typescript
// 1. User clicks "Create Trial" button
async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  
  // 2. Get connected wallet address
  const publicKey = await getPublicKey();
  if (!publicKey) {
    setError('Please connect your wallet first');
    return;
  }
  
  // 3. Configure contract client
  contractClient.options.publicKey = publicKey;
  contractClient.options.signTransaction = signTransaction;
  
  // 4. Prepare data
  const trialIdBytes = Buffer.from(trialId, 'hex');
  
  // 5. Build transaction
  const tx = await contractClient.create_trial({
    trial_id: trialIdBytes,
    title: title,
    principal_investigator: publicKey,
    protocol_hash: protocolHash,
  });
  
  // 6. Sign and submit (opens Freighter popup)
  const result = await tx.signAndSend();
  
  // 7. Handle success
  setSuccess(`Trial "${title}" created successfully!`);
}
```

### 9. Error Handling

```typescript
try {
  const tx = await contractClient.create_trial({ ... });
  await tx.signAndSend();
  setSuccess('Success!');
} catch (err: any) {
  console.error('Error:', err);
  
  // Check for specific contract errors
  if (err.message.includes('TrialAlreadyExists')) {
    setError('A trial with this ID already exists');
  } else if (err.message.includes('Unauthorized')) {
    setError('You are not authorized to perform this action');
  } else {
    setError(err.message || 'Transaction failed');
  }
}
```

### 10. Read vs Write Operations

**Read Operations** (no signature needed):
- `get_trial_count()`
- `get_participant_count()`
- `get_trial(id)`
- `get_participant(id)`
- `get_institution(address)`

**Write Operations** (requires signature):
- `register_institution(...)`
- `create_trial(...)`
- `update_trial_status(...)`
- `enroll_participant(...)`

### 11. Gas/Fee Handling

Stellar automatically handles transaction fees:
- User pays fees in XLM from their connected wallet
- Freighter shows fee amount before signing
- Typical fee: ~0.00001 XLM per operation

### 12. Event Listening

The contract emits events that could be listened to:

```rust
// Contract events
env.events().publish((symbol_short!("init"),), admin);
env.events().publish((symbol_short!("inst_reg"),), institution_address);
env.events().publish((symbol_short!("trial_cr"), trial_id), principal_investigator);
env.events().publish((symbol_short!("enroll"), trial_id, participant_id), institution);
```

Future frontend enhancement could listen for these events to update UI in real-time.

### 13. Generated Client Location

After running `npm run generate:client`, the TypeScript client is at:
```
frontend/src/contracts/clinical-trials/
├── dist/                    # Compiled JavaScript
├── src/
│   └── index.ts            # Generated TypeScript client
├── package.json
└── README.md
```

### 14. Importing the Client

```typescript
// Import the generated client
import { Client, networks } from './contracts/clinical-trials';

// Or import specific types
import { 
  Client, 
  networks, 
  TrialStatus, 
  TrialError,
  type ClinicalTrial,
  type Participant,
  type Institution
} from './contracts/clinical-trials';
```

## Summary

The frontend integrates with the Stellar smart contract through:

1. **Generated TypeScript Client** - Type-safe contract methods
2. **StellarWalletsKit** - Wallet connection and transaction signing
3. **Stellar SDK** - Low-level blockchain interaction
4. **React Components** - User interface for contract interactions

This provides a secure, type-safe, and user-friendly way to interact with the clinical trials smart contract on the Stellar blockchain.
