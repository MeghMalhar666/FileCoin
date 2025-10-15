import { ethers } from "ethers";

// Replace with your deployed Ticket NFT contract address
export const TICKET_CONTRACT_ADDRESS = "0xc8DBfCa420D252A5D217d0731d6764A3014Ed9Cf";

// Minimal ERC-721 + custom mint interface for tickets
export const TICKET_CONTRACT_ABI = [
  // --- ERC721 ---
  {
    inputs: [{ internalType: "uint256", name: "tokenId", type: "uint256" }],
    name: "ownerOf",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "tokenId", type: "uint256" }],
    name: "tokenURI",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalSupply",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  // --- Custom mint function ---
  // Recommended signature: function mintTicket(address to, string memory tokenURI) external returns (uint256)
  {
    inputs: [
      { internalType: "address", name: "to", type: "address" },
      { internalType: "string", name: "tokenURI", type: "string" },
    ],
    name: "mintTicket",
    outputs: [{ internalType: "uint256", name: "tokenId", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  // --- Event model (MVP expected) ---
  // struct Event { uint256 id; string name; uint64 date; uint256 priceWei; uint32 supply; uint32 sold; string baseURI; address organizer; bool active; }
  {
    inputs: [
      { internalType: "string", name: "name_", type: "string" },
      { internalType: "uint64", name: "date_", type: "uint64" },
      { internalType: "uint256", name: "priceWei_", type: "uint256" },
      { internalType: "uint32", name: "supply_", type: "uint32" },
      { internalType: "string", name: "baseURI_", type: "string" },
    ],
    name: "createEvent",
    outputs: [{ internalType: "uint256", name: "eventId", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "eventId", type: "uint256" }],
    name: "getEventInfo",
    outputs: [
      { internalType: "uint256", name: "id", type: "uint256" },
      { internalType: "string", name: "name", type: "string" },
      { internalType: "uint64", name: "date", type: "uint64" },
      { internalType: "uint256", name: "priceWei", type: "uint256" },
      { internalType: "uint32", name: "supply", type: "uint32" },
      { internalType: "uint32", name: "sold", type: "uint32" },
      { internalType: "string", name: "baseURI", type: "string" },
      { internalType: "address", name: "organizer", type: "address" },
      { internalType: "bool", name: "active", type: "bool" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getEventCount",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "eventId", type: "uint256" }],
    name: "buyTicket",
    outputs: [{ internalType: "uint256", name: "tokenId", type: "uint256" }],
    stateMutability: "payable",
    type: "function",
  },
  // Events
  { anonymous: false, inputs: [
      { indexed: true, internalType: "uint256", name: "eventId", type: "uint256" },
      { indexed: true, internalType: "address", name: "organizer", type: "address" }
    ], name: "EventCreated", type: "event" },
  { anonymous: false, inputs: [
      { indexed: true, internalType: "uint256", name: "eventId", type: "uint256" },
      { indexed: true, internalType: "uint256", name: "tokenId", type: "uint256" },
      { indexed: true, internalType: "address", name: "buyer", type: "address" }
    ], name: "TicketPurchased", type: "event" },
] as const satisfies ethers.InterfaceAbi;

export function getTicketReadContract(provider: ethers.Provider) {
  return new ethers.Contract(
    TICKET_CONTRACT_ADDRESS,
    TICKET_CONTRACT_ABI as ethers.InterfaceAbi,
    provider
  );
}

export function getTicketWriteContract(signer: ethers.Signer) {
  return new ethers.Contract(
    TICKET_CONTRACT_ADDRESS,
    TICKET_CONTRACT_ABI as ethers.InterfaceAbi,
    signer
  );
}

// Helpers
export type EventInfo = {
  id: bigint; name: string; date: bigint; priceWei: bigint; supply: number; sold: number; baseURI: string; organizer: string; active: boolean;
};

export async function fetchOwnedTokenIds(provider: ethers.Provider, owner: string): Promise<string[]> {
  const contract = getTicketReadContract(provider) as any;
  // Fallback approach: iterate totalSupply and check ownerOf
  const total: any = await (contract as any).totalSupply().catch(() => 0);
  const n = typeof total === 'bigint' ? Number(total) : Number(total || 0);
  const owned: string[] = [];
  for (let i = 1; i <= n; i++) {
    try {
      const o: string = await contract.ownerOf(BigInt(i));
      if (o.toLowerCase() === owner.toLowerCase()) owned.push(String(i));
    } catch {}
  }
  return owned;
}

export async function fetchAllEvents(provider: ethers.Provider): Promise<EventInfo[]> {
  const contract = getTicketReadContract(provider) as any;
  // Validate contract address has code on this network
  const code = await (provider as any).getCode(TICKET_CONTRACT_ADDRESS);
  if (!code || code === '0x') {
    throw new Error('No contract code at NEXT_PUBLIC_TICKET_CONTRACT_ADDRESS on the connected network');
  }
  const count: any = await contract.getEventCount();
  const total = typeof count === 'bigint' ? Number(count) : Number(count || 0);
  const events: EventInfo[] = [];
  // IDs start at 1 per contract
  for (let i = 1; i <= total; i++) {
    const e: any = await contract.getEventInfo(BigInt(i));
    events.push({
      id: e.id as bigint,
      name: e.name as string,
      date: e.date as bigint,
      priceWei: e.priceWei as bigint,
      supply: Number(e.supply),
      sold: Number(e.sold),
      baseURI: e.baseURI as string,
      organizer: e.organizer as string,
      active: e.active as boolean,
    });
  }
  return events;
}


