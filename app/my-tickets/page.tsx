"use client";
import Link from "next/link";
import Image from "next/image";
import { useAccount } from "wagmi";
import { useEffect, useState } from "react";
import { useEthersProvider } from "@/hooks/useEthers";
import { fetchOwnedTokenIds, getTicketReadContract } from "@/lib/ticketContract";

export default function MyTicketsPage() {
  const { isConnected, address } = useAccount();
  const provider = useEthersProvider();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tokens, setTokens] = useState<{ id: string; uri: string }[]>([]);

  useEffect(() => {
    const run = async () => {
      if (!provider || !isConnected || !address) return;
      try {
        setLoading(true); setError(null);
        const ids = await fetchOwnedTokenIds(provider, address);
        const rc = getTicketReadContract(provider) as any;
        const entries: { id: string; uri: string }[] = [];
        for (const id of ids) {
          const uri = await rc.tokenURI(BigInt(id)).catch(() => '');
          entries.push({ id, uri });
        }
        setTokens(entries);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load tickets');
      } finally { setLoading(false); }
    };
    run();
  }, [provider, isConnected, address]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#28587B' }}>
      <section className="min-h-screen flex flex-col pb-10 md:pb-20">
        <div className="flex justify-between items-center pt-20 md:pt-32 container mx-auto px-4 md:px-16 ">
          <Link href="/">
            <Image className="cursor-pointer" src="/assets/logos/logo.svg" width={150} height={150} alt="Ticketchain Logo" />
          </Link>
          <div />
        </div>

        <div className="container mx-auto px-4 md:px-16">
          <div className="pt-10 md:pt-20">
            <h1 className="font-funnel-display text-3xl md:text-5xl font-bold" style={{ color: '#EEEEFF' }}>My Tickets</h1>
            {!isConnected && (
              <p className="mt-4" style={{ color: 'rgba(238,238,255,0.75)' }}>Connect your wallet to view your tickets.</p>
            )}
            {isConnected && (
              <div className="mt-6 space-y-4">
                {loading && <div style={{ color: 'rgba(238,238,255,0.75)' }}>Loading...</div>}
                {error && <div style={{ color: '#ff4d4d' }}>{error}</div>}
                {!loading && !error && tokens.length === 0 && (
                  <div style={{ color: 'rgba(238,238,255,0.75)' }}>No tickets found.</div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tokens.map((t) => (
                    <div key={t.id} className="card p-4">
                      <div className="flex items-center justify-between">
                        <div className="font-funnel-display text-xl" style={{ color: '#EEEEFF' }}>Token #{t.id}</div>
                        <Link href={`/verify?id=${t.id}`} className="underline" style={{ color: '#9FB4C7' }}>Verify</Link>
                      </div>
                      {t.uri && (
                        <div className="mt-2 text-sm" style={{ color: 'rgba(238,238,255,0.75)' }}>tokenURI: {t.uri}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}


