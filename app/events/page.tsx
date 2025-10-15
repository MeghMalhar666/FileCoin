"use client";
import { useEthersProvider } from "@/hooks/useEthers";
import { fetchAllEvents } from "@/lib/ticketContract";
import { useEffect, useState } from "react";
import TicketCard from "@/components/TicketCard";
import Link from "next/link";
import Image from "next/image";

export default function EventsPage() {
  const provider = useEthersProvider();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const run = async () => {
      if (!provider) { setLoading(false); return; }
      try {
        setLoading(true); setError(null);
        const list = await fetchAllEvents(provider);
        setEvents(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load events');
      } finally { setLoading(false); }
    };
    run();
  }, [provider]);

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
            <h1 className="font-funnel-display text-3xl md:text-5xl font-bold" style={{ color: '#EEEEFF' }}>Events</h1>
            <p className="font-funnel-display text-lg" style={{ color: 'rgba(238,238,255,0.75)' }}>
              Browse available tickets with on-chain authenticity.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {loading && <div className="text-sm" style={{ color: 'rgba(238,238,255,0.75)' }}>Loading events...</div>}
              {error && <div className="text-sm" style={{ color: '#ff4d4d' }}>{error}</div>}
              {!loading && !error && events.length === 0 && (
                <div className="text-sm" style={{ color: 'rgba(238,238,255,0.75)' }}>No events found.</div>
              )}
              {events.map((e) => (
                <TicketCard key={e.id.toString()} {...e} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


