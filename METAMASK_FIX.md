# MetaMask Troubleshooting Guide 🦊

## Common Issue: MetaMask Extension Crashes/Not Responding

This is a frequent issue when developing with local blockchain networks. Here are proven solutions:

## 🔧 Solution 1: Complete MetaMask Reinstall (Most Effective)

### Step 1: Backup Your Wallet
1. Open MetaMask (if it's working)
2. Go to Settings → Security & Privacy
3. **Write down your Secret Recovery Phrase** (12 words)
4. **IMPORTANT**: Keep this phrase safe - you'll need it to restore your wallet

### Step 2: Complete Removal
1. Close ALL browser tabs and windows
2. Go to `chrome://extensions/` in Chrome
3. Find MetaMask extension
4. Click "Remove" to uninstall completely
5. Restart your browser

### Step 3: Fresh Installation
1. Go to [Chrome Web Store](https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn)
2. Click "Add to Chrome"
3. Follow installation prompts
4. **Import existing wallet** using your 12-word phrase
5. Set up your password

### Step 4: Reconfigure for Development
1. **Add Hardhat Local Network**:
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`

2. **Import Hardhat Test Account**:
   - Click account icon → "Import Account"
   - Select "Private Key"
   - Paste: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

## 🚀 Solution 2: Quick Fixes (Try These First)

### Reset MetaMask Account
1. Open MetaMask
2. Settings → Advanced → Reset Account
3. Confirm reset
4. Re-import Hardhat test account
5. Switch to Hardhat Local network

### Clear Browser Data
1. Chrome Settings → Privacy and Security → Clear browsing data
2. Select "All time"
3. Check: Cookies, Cached images and files
4. Click "Clear data"
5. Restart browser

### Disable/Enable Extension
1. Go to `chrome://extensions/`
2. Toggle MetaMask off, then on
3. Refresh your dapp page

## 🔍 Solution 3: Alternative Network Setup

If MetaMask keeps crashing with `127.0.0.1`, try:

### Option A: Use localhost
- RPC URL: `http://localhost:8545`
- Chain ID: `31337`

### Option B: Use 0.0.0.0 (requires Hardhat restart)
1. Stop Hardhat node (Ctrl+C)
2. Start with: `npx hardhat node --hostname 0.0.0.0`
3. Use RPC URL: `http://0.0.0.0:8545`

## 🛠️ Solution 4: Development Environment Reset

### Complete Reset Process
```bash
# 1. Stop all processes
# Press Ctrl+C in all terminals

# 2. Restart Hardhat
npx hardhat node

# 3. Redeploy contract (in new terminal)
npx hardhat run scripts/deploy.js --network localhost

# 4. Restart frontend (in new terminal)
npm run dev
```

### Clear Application Data
1. Open browser DevTools (F12)
2. Application tab → Storage
3. Clear: Local Storage, Session Storage, Cookies
4. Refresh page

## 🔄 Solution 5: Browser-Specific Fixes

### Chrome Issues
- Update Chrome to latest version
- Disable other crypto extensions temporarily
- Try Chrome Incognito mode
- Clear Chrome cache: `chrome://settings/clearBrowserData`

### Memory Issues
- Close unnecessary browser tabs
- Restart browser completely
- Check available RAM (MetaMask needs sufficient memory)

## 📋 Prevention Tips

### Best Practices
1. **Don't switch networks rapidly** - give MetaMask time to process
2. **Close unused tabs** - reduces memory pressure
3. **Regular browser restarts** - especially during development
4. **Keep MetaMask updated** - check for extension updates
5. **Use dedicated development browser** - separate from daily browsing

### Development Workflow
1. Start Hardhat node first
2. Deploy contract
3. Then start frontend
4. Connect MetaMask last
5. Avoid rapid network switching

## 🆘 Emergency Recovery

If you lose access to your accounts:

### Hardhat Test Accounts
These private keys are always available:
```
Account #0: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
Account #1: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
Account #2: 0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
```

### Your Main Wallet
- Use your 12-word recovery phrase
- Import into fresh MetaMask installation
- **Never share your recovery phrase with anyone**

## 🎯 Quick Checklist

When MetaMask crashes, try in this order:

- [ ] Reset MetaMask account (Settings → Advanced → Reset Account)
- [ ] Clear browser cache and cookies
- [ ] Restart browser
- [ ] Disable/enable MetaMask extension
- [ ] Complete MetaMask reinstall (if above fails)
- [ ] Try alternative RPC URLs
- [ ] Restart development environment

## 💡 Still Having Issues?

1. Check browser console for error messages (F12)
2. Verify Hardhat node is running (`npx hardhat node`)
3. Ensure contract is deployed (`npx hardhat run scripts/deploy.js --network localhost`)
4. Try a different browser (Firefox, Edge)
5. Check if antivirus is blocking MetaMask

Remember: MetaMask crashes are common in development. The complete reinstall method works 99% of the time! 🚀