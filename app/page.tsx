"use client";
import Link from "next/link";
import Footer from "@/components/Footer";
import { Ticket, Lock, Globe, Zap } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12 md:pt-24 md:pb-20">
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="font-funnel-display text-4xl md:text-6xl font-bold leading-tight heading-gradient">
                Decentralized tickets on Filecoin + NFTs
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-4 text-lg md:text-xl text-white/80 font-funnel-sans">
                Create, trade, and verify event access on-chain. Fraud-resistant. Open and interoperable.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Reveal delay={220}>
                <Link href="/tickets" className="w-full sm:w-auto">
                  <span className="btn-primary inline-flex items-center justify-center w-full sm:w-auto">
                    Explore tickets
                  </span>
                </Link>
              </Reveal>
              <Reveal delay={280}>
                <Link href="/my-tickets" className="w-full sm:w-auto">
                  <span className="btn-outline inline-flex items-center justify-center w-full sm:w-auto">
                    My tickets
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Reveal delay={0}>
            <div className="card p-6">
              <Ticket className="text-white/80 icon-float" />
              <h3 className="mt-3 font-funnel-display text-xl text-white">NFT-backed access</h3>
              <p className="mt-1 text-white/70">Tickets are NFTs. Transfer, list, or verify ownership anywhere.</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card p-6">
              <Lock className="text-white/80 icon-float" />
              <h3 className="mt-3 font-funnel-display text-xl text-white">Anti-fraud</h3>
              <p className="mt-1 text-white/70">On-chain provenance and signatures reduce counterfeit risk.</p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="card p-6">
              <Globe className="text-white/80 icon-float" />
              <h3 className="mt-3 font-funnel-display text-xl text-white">Open ecosystem</h3>
              <p className="mt-1 text-white/70">Built on Filecoin. Interact via standard wallets and tools.</p>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="card p-6">
              <Zap className="text-white/80 icon-float" />
              <h3 className="mt-3 font-funnel-display text-xl text-white">Fast onboarding</h3>
              <p className="mt-1 text-white/70">Issue and manage tickets with a few clicks. No lock-in.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="card p-6">
              <div className="text-white/60 text-sm">Step 1</div>
              <h4 className="mt-1 font-funnel-display text-2xl text-white">Connect wallet</h4>
              <p className="mt-2 text-white/70">Use your preferred wallet to authenticate and manage assets.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card p-6">
              <div className="text-white/60 text-sm">Step 2</div>
              <h4 className="mt-1 font-funnel-display text-2xl text-white">Discover tickets</h4>
              <p className="mt-2 text-white/70">Browse live events, verify ownership, or purchase from peers.</p>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="card p-6">
              <div className="text-white/60 text-sm">Step 3</div>
              <h4 className="mt-1 font-funnel-display text-2xl text-white">Enter with confidence</h4>
              <p className="mt-2 text-white/70">Show the NFT ticket and pass gate checks securely.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
