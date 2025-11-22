# Decentralized Voting Dapp Setup Guide

## Overview
This is a decentralized voting application built with Next.js, TypeScript, Tailwind CSS, Hardhat, Supabase, and CometChat. Features secure user authentication, profile management, blockchain voting, and real-time chat with advanced anti-fraud security measures.

## Prerequisites

### Required Software
1. **Node.js** (v16-v18) - [Download Node.js v18 LTS](https://nodejs.org/)
2. **npm** (comes with Node.js) or **Yarn** package manager
3. **Git** - [Download here](https://git-scm.com/)

### Required Browser Extension
4. **MetaMask Browser Extension** - [Install from Chrome Web Store](https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn)

### Required Accounts
5. **Supabase Account** - [Sign up here](https://supabase.com/) (free tier available)
6. **CometChat Account** - [Sign up here](https://try.cometchat.com/)

## MetaMask Setup

### Installation
1. Go to [MetaMask Chrome Extension](https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn)
2. Click "Add to Chrome" and follow installation prompts
3. Create a new wallet or import existing one
4. **IMPORTANT**: Save your seed phrase securely - never share it!

### Adding Hardhat Local Network
1. Open MetaMask extension
2. Click network dropdown (usually shows "Ethereum Mainnet")
3. Click "Add Network" → "Add a network manually"
4. Enter these details:
   - **Network Name**: Hardhat Local
   - **New RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency Symbol**: ETH
5. Click "Save"

### Import Hardhat Test Accounts
Hardhat provides test accounts with ETH for development:
1. In MetaMask, click account icon → "Import Account"
2. Select "Private Key" and paste one of these test private keys:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
   0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
   ```
3. **WARNING**: Only use these for local development - never on mainnet!
4. **IMPORTANT**: If you restart Hardhat node, account addresses change - import the new private keys from the terminal output

## Project Setup

### 1. Clone and Install Dependencies
```bash
# Navigate to your project directory
cd "d:\AMOL\Modding\MiniProjects\Voting Dapp\dappVote"

# Remove yarn.lock if using npm
del yarn.lock

# Install dependencies (choose one)
npm install --legacy-peer-deps
# OR
yarn install
```

### 2. Supabase Database Setup
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project (choose a region close to you)
3. Wait for project to be ready (takes 1-2 minutes)
4. Go to **SQL Editor** in the left sidebar
5. Create a new query and paste the contents of `sql/create_users_table.sql`
6. Click "Run" to create the users table
7. Go to **Settings** → **API** to get your credentials:
   - Copy **Project URL**
   - Copy **anon/public** key
8. Update the `.env.local` file with Supabase credentials

### 3. CometChat Configuration
1. Go to [CometChat Dashboard](https://app.cometchat.com/)
2. Create a new app or use existing one
3. Get your App ID, Auth Key, and Region from the dashboard
4. Create/update the `.env.local` file:
   ```env
   # Supabase Configuration (replace with your actual values)
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

   # RPC URL for server-side reads (Hardhat local node by default)
   NEXT_APP_RPC_URL=http://127.0.0.1:8545

   # CometChat Configuration (replace with your actual values)
   NEXT_PUBLIC_COMET_CHAT_APP_ID=123456789abcdef
   NEXT_PUBLIC_COMET_CHAT_AUTH_KEY=abc123def456ghi789
   NEXT_PUBLIC_COMET_CHAT_REGION=us
   ```

### 4. Start Hardhat Local Blockchain
Open a new terminal and run:
```bash
npx hardhat node
```
This will:
- Start a local Ethereum blockchain on http://127.0.0.1:8545
- Provide 20 test accounts with 10,000 ETH each
- Display account addresses and private keys

**Keep this terminal running throughout development!**

### 5. Deploy Smart Contract
Open another terminal and run:
```bash
npx hardhat run scripts/deploy.js --network localhost
```
This will:
- Compile the DappVotes smart contract
- Deploy it to your local blockchain
- Save the contract address to `artifacts/contractAddress.json`

### 6. Start the Frontend Application
In a third terminal, run:
```bash
npm run dev
```
The app will be available at http://localhost:3000

## Usage Guide

### First Time Setup
1. Open http://localhost:3000 in your browser (you'll see the landing page)
2. **Create Account**: Click "Login" → "Sign up" → Fill registration form with:
   - Full name, email, password
   - Aadhaar/Voter ID number
   - Phone number
3. **Login**: Use your email and password to access the main app
4. **Connect Wallet**: Click "Connect Wallet" and approve MetaMask connection (make sure you're on Hardhat Local network)
5. **Complete Profile**: Go to "Profile" to link your wallet address (it will auto-populate)
6. **Save Profile**: Click "Save" to lock your credentials (Aadhaar/Voter ID and wallet become immutable)
7. You can now create polls, contest in them, and vote!

### Creating a Poll
1. Click "Create Poll" button
2. Fill in poll details:
   - Title and description
   - Image URL (must be valid URL)
   - **Start date: Must be in the future**
   - **End date: Must be after start date**
3. Confirm the transaction in MetaMask
4. Wait for transaction confirmation

### Contesting in a Poll
1. Navigate to a poll details page
2. Click "Contest" button
3. Enter your name and image URL
4. Confirm transaction in MetaMask
5. **Note**: Each wallet address can only contest once per poll
6. **To add multiple contestants**: Switch to different MetaMask accounts

### Voting
1. Go to poll details page
2. Click "Vote" on your preferred candidate
3. Confirm transaction in MetaMask
4. Vote is recorded on blockchain

### Checking Results
1. Go to poll details page
2. Contestants are automatically sorted by vote count (highest first)
3. **The top contestant is the winner** 🏆
4. Results update in real-time as votes are cast

### Group Chat
- Each poll has an associated group chat powered by CometChat
- Connect your wallet to join poll discussions
- Real-time messaging with other participants

## Project Structure

```
dappVote/
├── contracts/          # Solidity smart contracts
├── scripts/           # Deployment scripts
├── components/        # React components
│   ├── LoginModal.tsx  # Authentication modal
│   └── Navbar.tsx      # Navigation with profile/logout
├── pages/            # Next.js pages
│   ├── landing.tsx     # Landing page with login
│   └── profile.tsx     # User profile management
├── services/         # Backend services
│   ├── blockchain.ts   # Blockchain interactions
│   ├── database.ts     # Supabase database operations
│   └── chat.ts         # CometChat integration
├── lib/              # External service configs
│   └── supabase.ts     # Supabase client setup
├── utils/            # Utility functions
│   ├── validation.ts   # Credential validation
│   ├── walletAuth.ts   # Wallet-based authentication
│   └── clearStorage.ts # Development utilities
├── sql/              # Database schemas
│   └── create_users_table.sql
├── store/            # Redux state management
├── styles/           # CSS and Tailwind styles
└── artifacts/        # Compiled contracts and addresses
```

## Troubleshooting

### Common Issues

**MetaMask not connecting:**
- Ensure you're on the Hardhat Local network (Chain ID: 31337)
- Check that Hardhat node is running on port 8545
- Reset MetaMask account: Settings → Advanced → Reset Account
- Try alternative RPC URLs: `http://localhost:8545` or `http://0.0.0.0:8545`
- Restart Hardhat with: `npx hardhat node --hostname 0.0.0.0`

**MetaMask extension crashing/not responding:**
- **COMPLETE REINSTALL** (most effective solution):
  1. Close all browser tabs and windows
  2. Go to Chrome Extensions (chrome://extensions/)
  3. Remove MetaMask extension completely
  4. Restart your browser
  5. Reinstall MetaMask from Chrome Web Store
  6. Import wallet using your seed phrase
  7. Re-add Hardhat Local network (RPC: http://127.0.0.1:8545, Chain ID: 31337)
  8. Import Hardhat test account: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- **Quick fixes to try first**:
  1. Disable/Enable MetaMask extension
  2. Clear browser cache and cookies
  3. Restart browser
  4. Reset MetaMask account (Settings → Advanced → Reset Account)
- **If extension keeps crashing**: Update Chrome browser to latest version

**Transaction failures ("Internal JSON-RPC error"):**
- **MOST COMMON**: Contract state mismatch - redeploy the contract:
  1. Stop frontend (Ctrl+C)
  2. `npx hardhat run scripts/deploy.js --network localhost`
  3. `npm run dev`
- Ensure you're using the correct Hardhat account in MetaMask
- Import Hardhat account: MetaMask → Import Account → Private Key → `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- Switch to the imported Hardhat account in MetaMask
- Ensure you're on Hardhat Local network (Chain ID: 31337)

**Supabase/Database issues:**
- Ensure you've created the users table using `sql/create_users_table.sql`
- Verify Supabase credentials in `.env.local`
- Check Supabase dashboard for any RLS policy issues
- Ensure your Supabase project is active and not paused

**Authentication not working:**
- Check browser console for Supabase connection errors
- Verify `.env.local` has correct Supabase URL and anon key
- Ensure users table exists in Supabase database
- Try the "Clear All Accounts" button on landing page for development

**Profile/Wallet linking issues:**
- Each Aadhaar/Voter ID can only be linked to one account
- Each wallet address can only be linked to one account
- Use different credentials or wallets for multiple test accounts
- Clear browser localStorage if switching between test accounts

**CometChat not working:**
- Verify your CometChat credentials in `.env.local`
- Check browser console for error messages
- Ensure you're connected with MetaMask

**Contract not found ("ENOENT: no such file or directory, contractAddress.json"):**
- **REQUIRED**: Deploy the contract first: `npx hardhat run scripts/deploy.js --network localhost`
- This creates the missing `artifacts/contractAddress.json` file
- Then start frontend: `npm run dev`

**"Call revert exception" or "getPoll" errors:**
- Contract state mismatch - redeploy the contract:
  1. Stop frontend (Ctrl+C)
  2. `npx hardhat run scripts/deploy.js --network localhost`
  3. `npm run dev`
- This happens when Hardhat restarts but contract isn't redeployed
- **NOTE**: Redeploying creates a fresh contract - all previous polls/data will be lost (this is normal for local development)

### Reset Everything
If you encounter persistent issues:
1. Stop all running processes (Ctrl+C)
2. Delete `.next` folder: `rmdir /s .next`
3. Restart Hardhat node: `npx hardhat node`
4. Redeploy contract: `npx hardhat run scripts/deploy.js --network localhost`
5. Restart frontend: `npm run dev`

## Development Commands

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local blockchain
npx hardhat node

# Deploy contract
npx hardhat run scripts/deploy.js --network localhost

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npx hardhat test

# Lint code
npm run lint
```

## Security Notes

- **Never use test private keys on mainnet**
- **Keep your seed phrase secure and private**
- **Only use this setup for development/testing**
- **For production, use proper environment variables and secure key management**

## Support

If you encounter issues:
1. Check this setup guide first
2. Review the [main README.md](./README.md)
3. Check browser console for error messages
4. Ensure all prerequisites are installed correctly

## Next Steps

Once everything is working:
1. Explore the code in `components/` and `services/`
2. Try creating multiple polls and testing voting
3. Experiment with the group chat feature
4. Consider deploying to a testnet for broader testing

Happy coding! 🚀