"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { WalletConnect } from "@/components/walletConnect";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            className="cursor-pointer"
            src="/assets/logos/logo.svg"
            width={140}
            height={48}
            alt="Ticketchain logo"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/tickets" className="hover:opacity-80 font-funnel-display" style={{ color: "#EEEEFF" }}>
            Tickets
          </Link>
          <Link href="/my-tickets" className="hover:opacity-80 font-funnel-display" style={{ color: "#EEEEFF" }}>
            My Tickets
          </Link>
          <a href="https://docs.filecoin.io/" target="_blank" className="hover:opacity-80 font-funnel-display" style={{ color: "#9FB4C7" }}>
            Docs
          </a>
        </nav>

        <div className="hidden md:block">
          <WalletConnect />
        </div>

        <button aria-label="Toggle menu" onClick={() => setOpen((v) => !v)} className="md:hidden inline-flex items-center justify-center rounded-md border border-white/10 px-3 py-2 text-sm" style={{ color: "#EEEEFF" }}>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-white/5 backdrop-blur">
          <div className="px-4 py-3 space-y-3">
            <Link href="/tickets" className="block font-funnel-display" style={{ color: "#EEEEFF" }} onClick={() => setOpen(false)}>
              Tickets
            </Link>
            <Link href="/my-tickets" className="block font-funnel-display" style={{ color: "#EEEEFF" }} onClick={() => setOpen(false)}>
              My Tickets
            </Link>
            <a href="https://docs.filecoin.io/" target="_blank" className="block font-funnel-display" style={{ color: "#9FB4C7" }}>
              Docs
            </a>
            <div className="pt-2">
              <WalletConnect />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
