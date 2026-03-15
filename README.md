# MediChain 🏥⛓️
### Blockchain-Based Medical Record Management System

---

## 🚀 How to Run (Frontend)

### Step 1 — Install Node.js
Download from: https://nodejs.org (version 18 or above)

### Step 2 — Open Terminal, go to this folder
```bash
cd medichain
```

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start the app
```bash
npm start
```

The app will open at: **http://localhost:3000**

---

## 📁 Project Structure

```
medichain/
├── src/
│   ├── App.jsx                  ← Main app with routing
│   ├── styles.css               ← Global styles (Blue & White theme)
│   ├── index.js                 ← Entry point
│   ├── components/
│   │   ├── Sidebar.jsx          ← Navigation sidebar
│   │   ├── Topbar.jsx           ← Top bar with blockchain status
│   │   └── Toast.jsx            ← Notification toasts
│   └── pages/
│       ├── Dashboard.jsx        ← Patient dashboard
│       ├── Records.jsx          ← Medical records with verify
│       ├── AccessControl.jsx    ← Grant/revoke access
│       ├── UploadRecord.jsx     ← Upload new records
│       ├── EmergencyQR.jsx      ← QR code for emergencies
│       └── BlockchainLog.jsx    ← Immutable audit trail
└── contracts/
    └── MediChain.sol            ← Solidity smart contracts
```

---

## ⛓️ Smart Contracts (Blockchain)

### Deploy using Hardhat or Remix IDE

Three contracts inside `contracts/MediChain.sol`:

| Contract | Purpose |
|---|---|
| `PatientRegistry` | Register patients, link wallet to patient ID |
| `MedicalRecord` | Upload records (IPFS hash), verify integrity |
| `MediChainAccess` | Grant / revoke access per doctor or hospital |

### Deploy with Remix IDE (Easiest)
1. Go to https://remix.ethereum.org
2. Create new file → paste contents of `MediChain.sol`
3. Compile with Solidity 0.8.20
4. Deploy each contract on testnet (Sepolia / Polygon Mumbai)
5. Copy contract addresses into your frontend

### Deploy with Hardhat
```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat init
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

---

## 🔧 Connect Frontend to Blockchain

Install ethers.js (already in package.json):
```bash
npm install ethers
```

Example — connect MetaMask wallet:
```javascript
import { ethers } from 'ethers';

async function connectWallet() {
  if (!window.ethereum) return alert('Install MetaMask!');
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer   = await provider.getSigner();
  const address  = await signer.getAddress();
  console.log('Connected:', address);
  return signer;
}
```

Example — call smart contract:
```javascript
import { ethers } from 'ethers';
import PatientRegistryABI from './abis/PatientRegistry.json';

const CONTRACT_ADDRESS = '0xYourDeployedAddress';

async function registerPatient(signer, patientId, name) {
  const contract = new ethers.Contract(CONTRACT_ADDRESS, PatientRegistryABI, signer);
  const tx = await contract.register(patientId, name, 'O+', 'None', '+91 99999 00000');
  await tx.wait();
  console.log('Patient registered! TX:', tx.hash);
}
```

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Lucide Icons, DM Sans font |
| Blockchain | Ethereum / Polygon (Solidity 0.8.20) |
| File Storage | IPFS (via Pinata or Web3.Storage) |
| Wallet | MetaMask + ethers.js v6 |
| Encryption | AES-256 (encrypt before IPFS upload) |

---

## 🛠️ Future Improvements

- [ ] Aadhaar / DigiLocker integration for Indian patients
- [ ] AI-based diagnosis pattern detection from records
- [ ] Multi-language support (Tamil, Hindi)
- [ ] Medicine reminder from prescriptions
- [ ] Insurance claim auto-submission
- [ ] Doctor mobile app (React Native)
- [ ] Zero-knowledge proof for privacy-preserving verification

---

Built with ❤️ for better healthcare in India
