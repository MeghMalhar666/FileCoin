"use client";
import Link from "next/link";
import Image from "next/image";
import { useAccount } from "wagmi";
import { useEthersProvider, useEthersSigner } from "@/hooks/useEthers";
import { getTicketWriteContract } from "@/lib/ticketContract";
import { ethers } from "ethers";
import { useCallback, useState } from "react";
import Footer from "@/components/Footer";
import { WalletConnect } from "@/components/walletConnect";

export default function OrganizerMintPage() {
  const { isConnected, address } = useAccount();
  const signer = useEthersSigner();
  const provider = useEthersProvider();
  const [tokenUri, setTokenUri] = useState("");
  const [evName, setEvName] = useState("");
  const [evDate, setEvDate] = useState("");
  const [evPriceEth, setEvPriceEth] = useState("");
  const [evSupply, setEvSupply] = useState("");
  const [evBaseURI, setEvBaseURI] = useState("");
  const [creating, setCreating] = useState(false);
  const [createMsg, setCreateMsg] = useState<string | null>(null);
  const [isMinting, setIsMinting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mintedTokenId, setMintedTokenId] = useState<string | null>(null);

  const mint = useCallback(async () => {
    if (!isConnected) return;
    if (!signer || !provider) {
      setError("Please connect your wallet");
      return;
    }
    if (!tokenUri) {
      setError("Please provide a tokenURI (IPFS CID or URL)");
      return;
    }
    setIsMinting(true);
    setError(null);
    setMintedTokenId(null);
    try {
      const contract = getTicketWriteContract(signer);
      const tx = await contract.mintTicket(address!, tokenUri);
      const receipt = await tx.wait();
      // Try to parse tokenId from events if emitted as Transfer(from=0x0, to=address, tokenId)
      const transferLog = receipt?.logs?.find((l: any) => l.topics?.length && l.topics[0]?.toLowerCase().includes("ddf252ad"));
      if (transferLog && transferLog.topics?.[3]) {
        const id = parseInt(transferLog.topics[3], 16).toString();
        setMintedTokenId(id);
      }
    } catch (e) {
      const err = e as unknown as { reason?: string; shortMessage?: string; message?: string };
      setError(err?.reason || err?.shortMessage || err?.message || "Mint failed");
    } finally {
      setIsMinting(false);
    }
  }, [isConnected, signer, provider, tokenUri, address]);

  const createEvent = useCallback(async () => {
    if (!isConnected) return;
    if (!signer || !provider) {
      setError("Please connect your wallet");
      return;
    }
    try {
      setCreating(true); setCreateMsg(null);
      const wc = getTicketWriteContract(signer);
      const dateUnix = Math.floor(new Date(evDate).getTime() / 1000);
      const priceWei = ethers.parseEther(evPriceEth || "0");
      const supplyNum = Number(evSupply || "0");
      const tx = await wc.createEvent(evName, dateUnix, priceWei, supplyNum, evBaseURI || "");
      const r = await tx.wait();
      setCreateMsg("Event created successfully");
    } catch (e) {
      const err = e as unknown as { reason?: string; shortMessage?: string; message?: string };
      setError(err?.reason || err?.shortMessage || err?.message || "Create event failed");
    } finally { setCreating(false); }
  }, [isConnected, signer, provider, evName, evDate, evPriceEth, evSupply, evBaseURI]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#28587B' }}>
      <section className="min-h-screen flex flex-col justify-between pb-10 md:pb-20">
        <div className="flex justify-between items-center pt-20 md:pt-32 container mx-auto px-4 md:px-16 ">
          <Link href="/">
            <Image
              className="cursor-pointer"
              src="/assets/logos/logo.svg"
              width={150}
              height={150}
              alt="Ticketchain Logo"
            />
          </Link>
          <div className="flex items-center">
            <WalletConnect />
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-16">
          <div className="pt-10 md:pt-20">
            <div className="space-y-4 md:space-y-6 mb-10 md:mb-16">
              <h1 className="font-funnel-display text-3xl md:text-5xl font-bold" style={{ color: '#EEEEFF' }}>
                Organizer: Mint Ticket
              </h1>
              <p className="font-funnel-display text-lg" style={{ color: 'rgba(238,238,255,0.75)' }}>
                Provide a tokenURI (IPFS URL or CID). We'll wire metadata upload next.
              </p>
            </div>

            <div className="max-w-2xl space-y-8">
              <div className="space-y-3 card p-4">
                <h2 className="font-funnel-display text-2xl" style={{ color: '#EEEEFF' }}>Create Event</h2>
                <div>
                  <div className="label">Event name</div>
                  <input className="input w-full" value={evName} onChange={(e) => setEvName(e.target.value)} placeholder="Event X" />
                </div>
                <div>
                  <div className="label">Date</div>
                  <input className="input w-full" type="datetime-local" value={evDate} onChange={(e) => setEvDate(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="label">Price (ETH)</div>
                    <input className="input w-full" value={evPriceEth} onChange={(e) => setEvPriceEth(e.target.value)} placeholder="0.01" />
                  </div>
                  <div>
                    <div className="label">Supply</div>
                    <input className="input w-full" value={evSupply} onChange={(e) => setEvSupply(e.target.value)} placeholder="100" />
                  </div>
                </div>
                <div>
                  <div className="label">Base URI (optional)</div>
                  <input className="input w-full" value={evBaseURI} onChange={(e) => setEvBaseURI(e.target.value)} placeholder="ipfs://..." />
                </div>
                <button onClick={createEvent} disabled={!isConnected || creating} className={`btn-primary ${!isConnected || creating ? 'opacity-60 cursor-not-allowed' : ''}`}>{creating ? 'Creating...' : 'Create Event'}</button>
                {createMsg && <p className="text-sm" style={{ color: '#EEEEFF' }}>{createMsg}</p>}
              </div>

              <div className="space-y-3">
              <input
                value={tokenUri}
                onChange={(e) => setTokenUri(e.target.value)}
                placeholder="ipfs://<CID> or https://gateway/..."
                className="w-full input font-funnel-display"
              />
              <button
                onClick={mint}
                disabled={!isConnected || isMinting}
                className={`btn-primary ${!isConnected || isMinting ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                {isMinting ? "Minting..." : "Mint Ticket"}
              </button>

              {error && (
                <p className="text-sm font-funnel-display" style={{ color: '#ff4d4d' }}>{error}</p>
              )}
              {mintedTokenId && (
                <p className="text-sm font-funnel-display" style={{ color: '#00ffd5' }}>Minted token ID: {mintedTokenId}</p>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


