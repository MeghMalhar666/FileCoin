"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useEthersProvider } from "@/hooks/useEthers";
import { fetchAllEvents } from "@/lib/ticketContract";
import TicketCard from "@/components/TicketCard";

export default function TicketsPage() {
  const provider = useEthersProvider();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [useMock, setUseMock] = useState(false);

  useEffect(() => {
    const run = async () => {
      if (!provider) { setLoading(false); setUseMock(true); return; }
      try {
        setLoading(true); setError(null);
        const list = await fetchAllEvents(provider);
        setEvents(list);
        setUseMock(false);
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'Failed to load events';
        setError(msg + '\nEnsure NEXT_PUBLIC_TICKET_CONTRACT_ADDRESS points to your Base Sepolia contract and MetaMask is on the same network.');
        setUseMock(true);
      } finally { setLoading(false); }
    };
    run();
  }, [provider]);

  const filtered = useMemo(() => {
    if (!q) return events;
    const s = q.toLowerCase();
    return events.filter((e) => (e.name || '').toLowerCase().includes(s));
  }, [events, q]);

  // Lightweight mock generator shown when chain events are unavailable or empty
  const mockEvents = useMemo(() => {
    if (!q) return [] as Array<{ id: string; name: string; dateStr: string; price: string }>;
    const now = Date.now();
    const baseNames = [
      `${q} Live`,
      `${q} World Tour`,
      `${q} Unplugged`,
      `${q} Night`,
      `${q} Festival`,
      `${q} Showcase`,
    ];
    return baseNames.slice(0, 6).map((name, i) => {
      const dt = new Date(now + (i + 1) * 86400000);
      const price = (0.001 + i * 0.0005).toFixed(4);
      return { id: `mock-${i+1}`, name, dateStr: dt.toLocaleString(), price };
    });
  }, [q]);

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
            <h1 className="font-funnel-display text-3xl md:text-5xl font-bold" style={{ color: '#EEEEFF' }}>Search Tickets</h1>
            <div className="mt-6 max-w-2xl">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by event name"
                className="input w-full"
              />
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {loading && <div className="text-sm" style={{ color: 'rgba(238,238,255,0.75)' }}>Loading events...</div>}
              {error && <div className="text-sm" style={{ color: '#ff4d4d' }}>{error}</div>}
              {/* On-chain events */}
              {filtered.map((e) => (
                <TicketCard key={e.id.toString()} {...e} />
              ))}
              {/* Mock suggestions when no on-chain results */}
              {!loading && useMock && filtered.length === 0 && mockEvents.length > 0 && (
                <>
                  {mockEvents.map((m) => (
                    <div key={m.id} className="card p-5 flex flex-col gap-2">
                      <div className="font-funnel-display text-xl" style={{ color: '#EEEEFF' }}>{m.name}</div>
                      <div className="text-sm" style={{ color: 'rgba(238,238,255,0.75)' }}>{m.dateStr}</div>
                      <div className="text-sm" style={{ color: '#EEEEFF' }}>Est. Price: {m.price} ETH</div>
                      <div className="text-xs" style={{ color: 'rgba(238,238,255,0.6)' }}>Preview result (no on-chain listing yet)</div>
                    </div>
                  ))}
                </>
              )}
              {!loading && !error && !useMock && filtered.length === 0 && (
                <div className="text-sm" style={{ color: 'rgba(238,238,255,0.75)' }}>No tickets found.</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


