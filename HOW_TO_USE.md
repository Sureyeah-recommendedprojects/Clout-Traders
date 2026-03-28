# HOW TO USE 🛠️

Follow these steps to get **Clout-Traders** running on your local machine.

## 1. Prerequisites
- **Node.js** (v18+)
- **pnpm** (preferred) or npm/yarn
- **Python 3.11+** (for the AI Oracle)
- **Metamask** or any EIP-1193 wallet

## 2. Frontend Setup
Launch the high-fidelity trading dashboard.

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm run dev
```
The app will be available at `http://localhost:3000`.

## 3. AI Oracle Backend
The backend simulates social sentiment and feeds it to the frontend via `/api/markets`.

```bash
cd backend
# Install dependencies
pip install -r requirements.txt

# Start the Python server
python main.py
```

## 4. Trading on Monad Testnet
To trade "Creator Keys", you need to connect your wallet to the **Monad Testnet**.
1. **Connect Wallet**: Use the button in the top right.
2. **Swipe to Trade**: Right for **Buy**, Left for **Sell**.
3. **Transaction**: Confirm the transaction in your wallet. The contract will handle the bonding curve logic and refund excess MON.

## 5. Development Flags
Since we use a custom Webpack configuration for PWA and optimization, always run with:
```bash
next dev --webpack
```
*(This is already configured in `pnpm run dev`)*

---

*For technical documentation, please refer to the main [README.md](./README.md).*
