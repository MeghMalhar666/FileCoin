"use client";
import Link from "next/link";

type TicketCardProps = {
  id: bigint;
  name: string;
  date: bigint;
  priceWei: bigint;
  supply: number;
  sold: number;
  active: boolean;
};

export default function TicketCard({ id, name, date, priceWei, supply, sold, active }: TicketCardProps) {
  const remaining = Math.max(0, supply - sold);
  const priceEth = Number(priceWei) / 1e18;
  const dateStr = new Date(Number(date) * 1000).toLocaleString();
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="font-funnel-display text-xl" style={{ color: 'var(--color-primary)' }}>{name}</h3>
        <span className="text-sm" style={{ color: 'var(--color-muted)' }}>#{id.toString()}</span>
      </div>
      <div className="text-sm" style={{ color: 'var(--color-muted)' }}>{dateStr}</div>
      <div className="flex items-center justify-between text-sm">
        <span style={{ color: 'var(--color-primary)' }}>Price: {priceEth} ETH</span>
        <span style={{ color: remaining > 0 ? 'var(--color-primary)' : '#ff4d4d' }}>{remaining} left</span>
      </div>
      <div className="mt-2 flex gap-2">
        <Link href={`/events/${id.toString()}`} className="w-full">
          <div className="w-full text-center btn-primary">View</div>
        </Link>
        <Link href={`/events/${id.toString()}?buy=1`} className="w-full">
          <div className="w-full text-center btn-outline">Buy</div>
        </Link>
      </div>
      {!active && (
        <div className="text-xs mt-2" style={{ color: '#ff4d4d' }}>Inactive</div>
      )}
    </div>
  );
}


