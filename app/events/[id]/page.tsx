"use client";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAccount } from "wagmi";
import { useEthersProvider, useEthersSigner } from "@/hooks/useEthers";
import { getTicketReadContract, getTicketWriteContract } from "@/lib/ticketContract";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ethers } from "ethers";
import Footer from "@/components/Footer";
import QRBadge from "@/components/QRBadge";

export default function EventDetailPage() {
  const params = useParams();
  const search = useSearchParams();
  const eventId = useMemo(() => BigInt(params?.id as string), [params]);
  const doBuy = search?.get('buy') === '1';
  const { isConnected, address } = useAccount();
  const provider = useEthersProvider();
  const signer = useEthersSigner();

  const [info, setInfo] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [buying, setBuying] = useState(false);
  const [lastTokenId, setLastTokenId] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!provider) { setLoading(false); return; }
      try {
        setLoading(true); setError(null);
        const rc = getTicketReadContract(provider) as any;
        const e = await rc.getEventInfo(eventId);
        setInfo(e);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load event');
      } finally { setLoading(false); }
    };
    run();
  }, [provider, eventId]);

  const buyNow = useCallback(async () => {
    if (!signer || !info) return;
    try {
      setBuying(true); setError(null);
      const wc = getTicketWriteContract(signer);
      const tx = await wc.buyTicket(eventId, { value: info.priceWei });
      const receipt = await tx.wait();
      const transferLog = receipt?.logs?.find((l: any) => l.topics?.length && l.topics[0]?.toLowerCase().includes("ddf252ad"));
      if (transferLog && transferLog.topics?.[3]) {
        const id = parseInt(transferLog.topics[3], 16).toString();
        setLastTokenId(id);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Purchase failed');
    } finally { setBuying(false); }
  }, [signer, info, eventId]);

  useEffect(() => {
    if (doBuy && isConnected && info && !buying) {
      buyNow();
    }
  }, [doBuy, isConnected, info, buying, buyNow]);

  const priceEth = info ? Number(info.priceWei) / 1e18 : 0;
  const dateStr = info ? new Date(Number(info.date) * 1000).toLocaleString() : '';
  const verifyUrl = lastTokenId ? `${location.origin}/verify?id=${lastTokenId}` : '';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#28587B' }}>
      <section className="min-h-screen flex flex-col pb-10 md:pb-20">
        <div className="flex justify-between items-center pt-20 md:pt-32 container mx-auto px-4 md:px-16 ">
          <Link href="/events">
            <Image className="cursor-pointer" src="/assets/logos/logo.svg" width={150} height={150} alt="Ticketchain Logo" />
          </Link>
          <div />
        </div>
        <div className="container mx-auto px-4 md:px-16">
          <div className="pt-10 md:pt-20">
            {loading && <div style={{ color: 'rgba(238,238,255,0.75)' }}>Loading...</div>}
            {error && <div style={{ color: '#ff4d4d' }}>{error}</div>}
            {!loading && !error && info && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card p-6">
                  <h1 className="font-funnel-display text-3xl md:text-5xl font-bold" style={{ color: '#EEEEFF' }}>{info.name}</h1>
                  <div className="mt-2" style={{ color: 'rgba(238,238,255,0.75)' }}>{dateStr}</div>
                  <div className="mt-4" style={{ color: '#EEEEFF' }}>Price: {priceEth} ETH</div>
                  <div className="mt-1" style={{ color: '#EEEEFF' }}>Available: {Number(info.supply) - Number(info.sold)}</div>
                </div>
                <div className="card p-6 flex flex-col gap-4">
                  <button disabled={!isConnected || buying} onClick={buyNow} className={`btn-primary ${!isConnected || buying ? 'opacity-60 cursor-not-allowed' : ''}`}>{buying ? 'Processing...' : 'Buy Now'}</button>
                  {/* Pre-purchase QR link to trigger buy
                      Users can scan this to open the same page with ?buy=1 */}
                  <div className="flex flex-col gap-2">
                    <div className="label">Scan to Buy</div>
                    <QRBadge text={`${typeof window !== 'undefined' ? window.location.origin : ''}/events/${eventId.toString()}?buy=1`} />
                  </div>
                  {lastTokenId && (
                    <div className="flex flex-col gap-2">
                      <div className="label">Your Ticket QR</div>
                      <QRBadge text={verifyUrl} />
                      <Link href={`/verify?id=${lastTokenId}`} className="underline" style={{ color: '#9FB4C7' }}>Open verification</Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}


