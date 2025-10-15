"use client";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import { WalletConnect } from "@/components/walletConnect";
import { useAccount } from "wagmi";
import { useSearchParams } from "next/navigation";
import { useEthersProvider } from "@/hooks/useEthers";
import { getTicketReadContract } from "@/lib/ticketContract";
import { useCallback, useEffect, useState } from "react";

export default function VerifyPage() {
  const { isConnected } = useAccount();
  const search = useSearchParams();
  const provider = useEthersProvider();
  const [tokenId, setTokenId] = useState("");
  const [owner, setOwner] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [uri, setUri] = useState<string | null>(null);

  const checkOwner = useCallback(async () => {
    if (!provider) {
      setError("Connect wallet to load network");
      return;
    }
    if (!tokenId) {
      setError("Enter a tokenId");
      return;
    }
    setChecking(true);
    setError(null);
    setOwner(null);
    setUri(null);
    try {
      const contract = getTicketReadContract(provider);
      const tid = BigInt(tokenId);
      const ownerAddress: string = await contract.ownerOf(tid);
      const tokenUri: string = await contract.tokenURI(tid);
      setOwner(ownerAddress);
      setUri(tokenUri);
    } catch (e) {
      const err = e as unknown as { reason?: string; shortMessage?: string; message?: string };
      setError(err?.reason || err?.shortMessage || err?.message || "Verification failed");
    } finally {
      setChecking(false);
    }
  }, [provider, tokenId]);

  // Auto-fill from query param
  useEffect(() => {
    const id = search?.get('id');
    if (id) setTokenId(id);
  }, [search]);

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
                Verify Ticket
              </h1>
              <p className="font-funnel-display text-lg" style={{ color: 'rgba(238,238,255,0.75)' }}>
                Enter token ID to check ownership on-chain.
              </p>
            </div>

            <div className="max-w-2xl space-y-4">
              <input
                value={tokenId}
                onChange={(e) => setTokenId(e.target.value)}
                placeholder="Token ID (number)"
                className="w-full input font-funnel-display"
              />
              <button
                onClick={checkOwner}
                disabled={!isConnected || checking}
                className={`btn-primary ${!isConnected || checking ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                {checking ? "Checking..." : "Verify"}
              </button>

              {error && (
                <p className="text-sm font-funnel-display" style={{ color: '#ff4d4d' }}>{error}</p>
              )}
              {owner && (
                <p className="text-sm font-funnel-display" style={{ color: '#00ffd5' }}>
                  Owner: {owner}
                </p>
              )}
              {uri && (
                <p className="text-sm font-funnel-display" style={{ color: '#EEEEFF' }}>
                  tokenURI: {uri}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


