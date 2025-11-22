# Decentralized Voting Dapp 🗳️

A full-stack decentralized voting application built with Next.js, TypeScript, Tailwind CSS, Hardhat, Supabase, and CometChat. Features secure user authentication, profile management, blockchain voting, and real-time chat with advanced anti-fraud security measures.

![Poll Listing](./screenshots/0.png)
<center><figcaption>Poll Listing</figcaption></center>

![Poll Details with Candidates](./screenshots/1.png)
<center><figcaption>Poll Details with Candidates</figcaption></center>

![Poll Group Chat](./screenshots/2.gif)
<center><figcaption>Poll Group Chat</figcaption></center>

## ✨ Features

### 🔐 Authentication & Security
- **Professional Landing Page**: Welcome page with login/signup functionality
- **User Registration**: Secure account creation with profile management
- **Identity Verification**: Aadhaar/Voter ID linking for authentic voting
- **Wallet Integration**: MetaMask wallet linking with automatic account switching
- **Anti-Fraud Protection**: Prevents duplicate accounts, vote rigging, and identity theft
- **Immutable Credentials**: Aadhaar/Voter ID and wallet addresses locked after verification

### 🗳️ Voting System
- **Create Polls**: Set up elections with custom titles, descriptions, and time periods
- **Contest System**: Multiple candidates can register for each poll
- **Secure Voting**: Blockchain-based voting with MetaMask integration
- **Real-time Results**: Live vote counting and winner determination
- **One Person, One Vote**: Strict enforcement of voting integrity

### 💬 Communication & UI
- **Group Chat**: Discuss polls with other participants via CometChat
- **Profile Management**: View and edit personal information securely
- **Responsive Design**: Works on desktop and mobile devices
- **Professional Interface**: Modern, intuitive user experience

## 🛠️ Technology Stack

- **Frontend**: Next.js 13, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL database)
- **Blockchain**: Solidity, Hardhat, Ethers.js
- **Wallet**: MetaMask integration with automatic account switching
- **Authentication**: Custom auth system with profile management
- **Chat**: CometChat Pro
- **State Management**: Redux Toolkit
- **Security**: Row Level Security (RLS), credential validation, anti-fraud measures

## 🚀 Quick Start

### Prerequisites

- Node.js (v16-v18)
- MetaMask browser extension
- Supabase account (free tier available)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dappVote
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up Supabase Database**
   - Create account at [supabase.com](https://supabase.com)
   - Create new project
   - Go to SQL Editor and run the script from `sql/create_users_table.sql`
   - Copy your project URL and anon key

4. **Set up environment variables**
   ```bash
   # Create .env.local file with:
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_APP_RPC_URL=http://127.0.0.1:8545
   NEXT_PUBLIC_COMET_CHAT_APP_ID=your_app_id
   NEXT_PUBLIC_COMET_CHAT_AUTH_KEY=your_auth_key
   NEXT_PUBLIC_COMET_CHAT_REGION=your_region
   ```

5. **Start local blockchain**
   ```bash
   npx hardhat node
   ```

6. **Deploy smart contract**
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```

7. **Start the application**
   ```bash
   npm run dev
   ```

8. **Configure MetaMask**
   - Add Hardhat Local network (RPC: http://127.0.0.1:8545, Chain ID: 31337)
   - Import test account: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

## 📖 How to Use

### Getting Started
1. **Visit Landing Page**: Navigate to the application
2. **Create Account**: Click "Login" → "Sign up" → Fill registration form
3. **Login**: Use your email and password to access the app
4. **Connect Wallet**: Click "Connect Wallet" and approve MetaMask connection
5. **Complete Profile**: Go to "Profile" to link your Aadhaar/Voter ID and wallet

### Creating a Poll
1. Connect your MetaMask wallet
2. Click "Create Poll"
3. Fill in poll details (title, description, image URL, dates)
4. Confirm transaction in MetaMask

### Adding Contestants
1. Navigate to poll details page
2. Click "Contest" button
3. Enter contestant name and image URL
4. **Note**: Each wallet can only contest once per poll
5. Use different MetaMask accounts for multiple contestants

### Voting
1. Go to poll details page
2. Click "Vote" on your preferred candidate
3. Confirm transaction in MetaMask
4. Results update in real-time

### Checking Winners
- Contestants are automatically sorted by vote count
- The top contestant is the winner 🏆
- Results are visible immediately after voting

## 🔧 Development

### Project Structure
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
└── styles/           # CSS and Tailwind styles
```

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start           # Start production server
npx hardhat node    # Start local blockchain
npx hardhat test    # Run smart contract tests
```

## 🐛 Troubleshooting

### Common Issues

**MetaMask Connection Issues**
- Ensure you're on Hardhat Local network (Chain ID: 31337)
- Import the correct Hardhat test account
- Reset MetaMask account if needed
- **If "could not fetch chain id" error persists**: Reinstall MetaMask extension completely

**MetaMask Extension Crashes/Not Responding**
- **Complete MetaMask Reset** (most effective):
  1. Close all browser tabs
  2. Go to Chrome Extensions (chrome://extensions/)
  3. Remove MetaMask extension completely
  4. Restart browser
  5. Reinstall MetaMask from Chrome Web Store
  6. Import your wallet using seed phrase
  7. Add Hardhat Local network again
  8. Import Hardhat test account
- **Alternative Quick Fix**:
  1. MetaMask → Settings → Advanced → Reset Account
  2. Re-import Hardhat test account
  3. Switch to Hardhat Local network
- **If still crashing**: Clear browser cache and cookies
- **Memory issues**: Close other browser tabs, restart browser

**Transaction Failures**
- Redeploy contract after restarting Hardhat:
  ```bash
  npx hardhat run scripts/deploy.js --network localhost
  ```

**"Already Contested" Error**
- This is expected! Each wallet can only contest once
- Switch to a different MetaMask account to add more contestants

**Missing Polls After Restart**
- Normal behavior - redeploying creates a fresh contract
- All previous data is lost (this is how local blockchain works)

**Authentication Issues**
- Ensure Supabase database table is created using the provided SQL script
- Check environment variables are set correctly in `.env.local`
- Verify Supabase project URL and anon key are correct

**Profile/Wallet Linking Issues**
- Clear browser localStorage if switching between test accounts
- Use the "Clear All Accounts" button on landing page for development
- Ensure each wallet address is only linked to one account

**"Account already linked" Errors**
- Each Aadhaar/Voter ID can only be used once across all accounts
- Each wallet address can only be linked to one account
- Switch to a different wallet or use different credentials

### Reset Everything
```bash
# Stop all processes (Ctrl+C)
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
npm run dev
```

## 🔐 Security Features

### Anti-Fraud Protection
- **Unique Identity Verification**: Each Aadhaar/Voter ID can only be linked to one account
- **Wallet Address Locking**: Once linked, wallet addresses cannot be changed
- **Automatic Account Switching**: System switches accounts when wallet changes in MetaMask
- **Duplicate Prevention**: Prevents multiple accounts with same credentials
- **Immutable Credentials**: Critical fields locked after first verification

### Database Security
- **Row Level Security (RLS)**: Supabase database protection
- **Encrypted Storage**: Secure credential storage
- **Real-time Validation**: Live duplicate checking
- **Audit Trail**: Timestamp tracking for all changes

### Development Security Notes
- **Never use test private keys on mainnet**
- **Keep your seed phrase secure**
- **This setup is for development only**
- **For production, use proper key management**
- **Environment variables should be kept secure**

## 📚 Learning Resources

- [Hardhat Documentation](https://hardhat.org/)
- [MetaMask Developer Docs](https://docs.metamask.io/)
- [Ethers.js Documentation](https://docs.ethers.io/)
- [Next.js Documentation](https://nextjs.org/docs)
- [CometChat Documentation](https://www.cometchat.com/docs/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🔗 Useful Links

- 🦊 [MetaMask](https://metamask.io/) - Crypto wallet browser extension
- ⚡ [Hardhat](https://hardhat.org/) - Ethereum development environment
- 📊 [Supabase](https://supabase.com/) - Open source Firebase alternative
- 🚀 [CometChat](https://try.cometchat.com/) - Real-time chat platform
- 🔥 [Next.js](https://nextjs.org/) - React framework
- 📘 [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- 🎨 [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- 🔗 [Ethers.js](https://docs.ethers.org/v5/) - Ethereum library
- 💎 [Solidity](https://soliditylang.org/) - Smart contract language