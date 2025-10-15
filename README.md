Ticketchain — Decentralized Ticketing MVP (Filecoin + NFTs)

Ticketchain is an MVP demonstrating NFT ticket minting, IPFS/Filecoin metadata storage, wallet connection, and on-chain verification.

Tech Stack
- Frontend: Next.js (App Router), React, Tailwind
- Wallets: RainbowKit + wagmi + MetaMask
- Contracts: Solidity ERC-721 (interface expected), ethers.js v6
- Storage: IPFS/Filecoin via Lighthouse (web3.storage compatible later)
- Chain: configurable (e.g., Base Sepolia, Avalanche Fuji)

Quick Start
1) Install
```
npm install
```

2) Environment
Create `.env.local` at the project root:
```
# RPC for read-only fallbacks (used on the Store demo page). Optional but recommended
NEXT_PUBLIC_RPC_URL=https://sepolia.base.org

# Deployed Ticket NFT contract address (ERC-721 with mintTicket(to, tokenURI))
NEXT_PUBLIC_TICKET_CONTRACT_ADDRESS=0xYourTicketContract

# Lighthouse API key for IPFS uploads (only needed when enabling upload flow)
NEXT_PUBLIC_LIGHTHOUSE_API_KEY=your_lighthouse_key

# Optional Spline scene URL (background; currently disabled/commented)
NEXT_PUBLIC_SPLINE_URL=https://my.spline.design/your-scene/
```

3) Run
```
npm run dev
```
Open `http://localhost:3000` in your browser. Hard refresh (Ctrl+F5) if the UI doesn’t update.

Project Features & How-To

Wallet Connect
- Click “Connect Wallet” wherever the wallet button appears (home/store/organizer/verify pages).
- MetaMask will prompt you to connect and switch network if needed.

Mint a Ticket (Organizer)
- Route: `/organizer`
- Prerequisites:
  - `NEXT_PUBLIC_TICKET_CONTRACT_ADDRESS` points to a deployed ERC-721 supporting `mintTicket(address to, string tokenURI)`.
  - Your connected wallet must have permissions (e.g., minter role) if required by your contract.
- Steps:
  1. Connect your wallet.
  2. Prepare a `tokenURI` that points to metadata JSON (e.g., `ipfs://<CID>` or a gateway URL).
  3. Paste the `tokenURI` and click “Mint Ticket”.
  4. Wait for the transaction. On success, the new token ID will be displayed.

Verify Ownership (QR Gate/Scanner MVP)
- Route: `/verify`
- Steps:
  1. Connect wallet (loads the network/provider).
  2. Enter the `tokenId` you want to verify.
  3. Click “Verify” to call `ownerOf(tokenId)` on-chain and display the owner address.

Store to IPFS/Filecoin (Demo — Lighthouse)
- Route: `/store`
- This demo page uploads an image to IPFS via Lighthouse and stores the returned CID in a sample on-chain contract present in `lib/contract.ts`.
- To enable uploads, set `NEXT_PUBLIC_LIGHTHOUSE_API_KEY` in `.env.local`.
- Note: The MVP mint flow on `/organizer` expects you to supply a full `tokenURI`. We can wire the upload step to generate metadata JSON (event, seat, date, image) and use its CID as `tokenURI`.

Contract Expectations
- The front-end expects a Ticket NFT contract with:
  - `function mintTicket(address to, string memory tokenURI) external returns (uint256)`
  - Standard ERC-721 view methods: `ownerOf(uint256)`, `tokenURI(uint256)`
- Update `NEXT_PUBLIC_TICKET_CONTRACT_ADDRESS` after deployment.
- Utilities live in `lib/ticketContract.ts` for read/write via ethers v6.

Routes Overview
- `/` — Home + navigation to features
- `/organizer` — Mint a ticket by tokenURI
- `/verify` — Verify ownership via `ownerOf`
- `/store` — Demo: upload to IPFS via Lighthouse and store CID on a sample contract

Metadata Format (example)
```
{
  "name": "Ticketchain — Row A Seat 12",
  "description": "General Admission to Event X on 2025-11-01",
  "image": "ipfs://<CID_of_image>",
  "attributes": [
    { "trait_type": "Event", "value": "Event X" },
    { "trait_type": "Seat", "value": "A-12" },
    { "trait_type": "Date", "value": "2025-11-01" }
  ]
}
```
Upload this JSON to IPFS (via Lighthouse or web3.storage) and use its CID as the `tokenURI`.

Design Notes
- Minimal, futuristic theme (blue/gold direction).
- Spline 3D background support exists but is currently removed/commented from the UI. Re-enable later by wiring `NEXT_PUBLIC_SPLINE_URL` and the background component.

Troubleshooting
- UI didn’t update: restart `npm run dev` and hard refresh (Ctrl+F5).
- Wrong network: use the wallet network switch prompt.
- Mint failing: ensure your contract matches the expected ABI and your wallet has permissions.
- IPFS upload errors: verify `NEXT_PUBLIC_LIGHTHOUSE_API_KEY` and retry smaller files.

Planned Enhancements
- Integrate metadata builder + upload flow on `/organizer` (auto-generate JSON, upload, then mint).
- Add QR generation + scanner to pass `tokenId` into `/verify` automatically.
- Events catalog with pricing + buy flow that mints directly to purchaser.

License
MIT (for the MVP template). Replace or update per your project’s needs.


