# Clinical Trials DApp - Complete Setup Guide

## 🎉 Congratulations!

Your Clinical Trials DApp frontend has been successfully created and is running at:
**http://localhost:5173**

## 📋 What Has Been Created

### Frontend Structure
```
stellar-clinical-trials/
├── frontend/
│   ├── src/
│   │   ├── components/              # React Components
│   │   │   ├── ConnectWallet.tsx    # Wallet connection with Freighter
│   │   │   ├── RegisterInstitution.tsx  # Register hospitals/research centers
│   │   │   ├── CreateTrial.tsx      # Create clinical trials
│   │   │   ├── EnrollParticipant.tsx    # Enroll participants
│   │   │   └── TrialDashboard.tsx   # View statistics
│   │   ├── contracts/
│   │   │   └── clinical-trials/     # Generated TypeScript client
│   │   ├── stellar-wallets-kit.ts   # Wallet integration utilities
│   │   ├── App.tsx                  # Main application
│   │   └── main.tsx                 # Entry point
│   ├── .env                         # Configuration (Contract ID, Network)
│   ├── package.json
│   └── README.md
```

## 🚀 Quick Start

### 1. Install Freighter Wallet

1. Go to https://freighter.app/
2. Install the browser extension (Chrome, Firefox, or Brave)
3. Create a new wallet or import existing one
4. Go to Settings → Enable "Experimental Mode"
5. Switch to "Test Net" network
6. Fund your account using Friendbot (click the button in Freighter)

### 2. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### 3. Connect Your Wallet

1. Click "Connect Wallet" button in the top-right corner
2. Select "Freighter" from the wallet options
3. Approve the connection in your Freighter extension
4. Your public key will appear (e.g., "Connected: GDCELYJ...U2EDQUSR")

## 📖 How to Use Each Feature

### Dashboard Tab (📊)

**Purpose**: View overall statistics

**Features**:
- Total Trials count
- Total Participants count
- Refresh button to update stats

**Steps**:
1. Click "Dashboard" tab
2. View the statistics cards
3. Click "Refresh Stats" to update numbers

### Institutions Tab (🏥)

**Purpose**: Register healthcare institutions

**Who can use**: Only the contract admin (wallet used during initialization)

**Steps**:
1. Click "Institutions" tab
2. Enter the Institution's Stellar address (public key starting with G)
3. Enter the Institution name (e.g., "City General Hospital")
4. Click "Register Institution"
5. Approve the transaction in Freighter
6. Wait for success message

**Example**:
- Address: `GBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`
- Name: `Memorial Medical Center`

### Trials Tab (🔬)

**Purpose**: Create new clinical trials

**Who can use**: Principal Investigators (any connected wallet)

**Steps**:
1. Click "Trials" tab
2. Click "Generate" to create a random Trial ID (or paste existing one)
3. Enter Trial Title (e.g., "Phase III Cancer Treatment Study")
4. Enter Protocol Hash (hash of the protocol document, e.g., IPFS hash or SHA-256)
5. Click "Create Trial"
6. Approve the transaction in Freighter
7. Save the Trial ID for participant enrollment

**Example**:
- Trial ID: `a1b2c3d4e5f6...` (64 hex characters)
- Title: `Phase III Study of Drug X for Diabetes`
- Protocol Hash: `QmX1b2c3d4e5f6... (IPFS hash)`

### Participants Tab (👥)

**Purpose**: Enroll participants in trials

**Who can use**: Registered institutions

**Steps**:
1. Click "Participants" tab
2. Click "Generate" to create a Participant ID
3. Enter the Trial ID (from trial creation step)
4. Enter Consent Hash (hash of signed consent form)
5. Click "Enroll Participant"
6. Approve the transaction (as institution)
7. Wait for success message

**Example**:
- Participant ID: `x9y8z7w6v5u4...` (auto-generated)
- Trial ID: `a1b2c3d4e5f6...` (from trial creation)
- Consent Hash: `sha256:abc123def456...`

## 🔐 Security & Privacy

### Data Stored On-Chain
- Trial metadata (ID, title, protocol hash, status)
- Participant enrollment records (ID, trial ID, consent hash)
- Institution registry (address, name, approval status)
- Timestamps and counts

### Data NOT Stored On-Chain
- Personal identifiable information (PII)
- Medical records
- Actual consent documents
- Protocol documents

### Privacy Features
- Participant IDs are pseudonymous
- Document hashes allow verification without exposing content
- Only approved institutions can enroll participants
- Principal investigators control their trials

## 🛠️ Development Commands

### Start Development Server
```bash
cd frontend
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Regenerate Contract Bindings
```bash
npm run generate:client
```

## 🔄 Complete Workflow Example

### Scenario: Running a Clinical Trial

1. **Admin registers hospital**
   - Tab: Institutions
   - Input: Hospital address, name
   - Result: Hospital can now enroll participants

2. **Researcher creates trial**
   - Tab: Trials
   - Input: Generate ID, title, protocol hash
   - Result: Trial created with Planning status

3. **Hospital enrolls participant**
   - Tab: Participants
   - Input: Participant ID, Trial ID, consent hash
   - Result: Participant enrolled in trial

4. **Monitor progress**
   - Tab: Dashboard
   - View: Total trials and participants
   - Action: Refresh to see updates

## 📊 Contract Functions Used

| Function | Tab | Purpose |
|----------|-----|---------|
| `register_institution` | Institutions | Add hospital/research center |
| `create_trial` | Trials | Initialize new clinical trial |
| `enroll_participant` | Participants | Add participant to trial |
| `get_trial_count` | Dashboard | Count total trials |
| `get_participant_count` | Dashboard | Count total participants |

## 🐛 Troubleshooting

### "Please connect your wallet first"
**Solution**: Click "Connect Wallet" and approve Freighter connection

### "Contract not found" or 403 errors
**Solution**: 
- Check that you're connected to Testnet in Freighter
- Verify the contract ID in `.env` file
- Testnet might be down - try again later

### Transaction fails with "Insufficient funds"
**Solution**: 
- Fund your Testnet account using Friendbot
- In Freighter, click "Fund with Friendbot" button

### "Trial ID must be 64 hex characters"
**Solution**: 
- Click the "Generate" button
- Or ensure your hex string is exactly 64 characters (32 bytes)

### Buffer errors in console
**Solution**: Already handled - Buffer is polyfilled in vite.config.ts

## 🌐 Deployment Options

### Deploy to Vercel
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the `dist` folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm run build
# Copy dist folder to gh-pages branch
```

## 📚 Resources

- **Stellar Documentation**: https://developers.stellar.org/
- **Soroban Docs**: https://developers.stellar.org/docs/build/smart-contracts
- **Freighter Wallet**: https://freighter.app/
- **Contract Explorer**: https://stellar.expert/explorer/testnet/contract/CDWCWGS3JOCUPN6UQ2Y4GFS2M33PEK35FDMJCYLAJYHTE6HGDJAE6O24

## 🎯 Next Steps

1. **Test all features** with your Freighter wallet
2. **Deploy frontend** to hosting service
3. **Add more features**:
   - Trial status updates
   - Participant data submission
   - Query specific trials
   - Institution approval workflow
4. **Integrate with off-chain storage** (IPFS, Arweave)
5. **Build mobile app** using same contract client

## 📝 Notes

- This is connected to **Stellar Testnet** (not production)
- Testnet XLM has no value (use Friendbot freely)
- Contract ID: `CDWCWGS3JOCUPN6UQ2Y4GFS2M33PEK35FDMJCYLAJYHTE6HGDJAE6O24`
- All transactions are publicly visible on Stellar blockchain
- Keep your private keys secure (never share seed phrase)

---

**Built with ❤️ using React, TypeScript, Vite, and Stellar Soroban**
