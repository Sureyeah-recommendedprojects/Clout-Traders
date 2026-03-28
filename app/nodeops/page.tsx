'use client';
import { useEffect, useState, useRef } from 'react';
import { Terminal, Shield, CheckCircle } from 'lucide-react';

export default function NodeOpsPage() {
    const [logs, setLogs] = useState<string[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Mock Log generation
    useEffect(() => {
        const interval = setInterval(() => {
            const actions = ['VERIFIED_ORACLE_PACKET', 'SYNCED_BLOCK_HEADER', 'VALIDATED_SENTIMENT_SCORE', 'CHECKED_LIQUIDITY_DEPTH'];
            const creators = ['TECHB', 'SAMAY', 'BEAST', 'MKBHD'];
            const newLog = `[${new Date().toISOString().slice(11, 19)}] ${actions[Math.floor(Math.random() * actions.length)]} >> ${creators[Math.floor(Math.random() * creators.length)]} // HASH: 0x${Math.random().toString(16).slice(2, 10)}`;

            setLogs(prev => [...prev.slice(-15), newLog]);
        }, 800);
        return () => clearInterval(interval);
    }, []);

    // Auto scroll
    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [logs]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Left Column: Info */}
                <div>
                    <h1 className="text-5xl font-serif font-bold mb-6">NODEOPS <span className="text-[#D4AF37]">.</span></h1>
                    <p className="text-white/50 leading-relaxed mb-8">
                        Clout-Traders utilizes a decentralized network of "Sentiment Oracles" powered by NodeOps technology.
                        We aggregate social signals from X (Twitter), YouTube, and Instagram API endpoints, verify them cryptographically,
                        and push them on-chain to the Monad Devnet.
                    </p>

                    <div className="space-y-6">
                        <div className="p-6 border border-white/5 bg-white/[0.02] rounded-xl flex items-start gap-4">
                            <Shield className="text-[#D4AF37] w-8 h-8 shrink-0" />
                            <div>
                                <h3 className="font-bold mb-1">Cryptographic Proofs</h3>
                                <p className="text-sm text-white/40">Every data point is signed by a whitelisted validator node.</p>
                            </div>
                        </div>
                        <div className="p-6 border border-white/5 bg-white/[0.02] rounded-xl flex items-start gap-4">
                            <CheckCircle className="text-green-500 w-8 h-8 shrink-0" />
                            <div>
                                <h3 className="font-bold mb-1">99.9% Uptime</h3>
                                <p className="text-sm text-white/40">Redundant node cluster across 3 availability zones.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Terminal */}
                <div className="border border-[#D4AF37]/30 bg-black rounded-lg overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.1)]">
                    <div className="bg-[#111] px-4 py-2 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Terminal size={14} className="text-[#D4AF37]" />
                            <span className="text-xs font-mono tracking-widest text-[#D4AF37]">ORACLE_LIVE_STREAM</span>
                        </div>
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                        </div>
                    </div>
                    <div
                        ref={scrollRef}
                        className="h-[400px] p-4 font-mono text-xs overflow-y-auto space-y-2 text-green-500/80"
                    >
                        {logs.map((log, i) => (
                            <div key={i} className="border-l-2 border-[#D4AF37]/20 pl-2">
                                {log}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
