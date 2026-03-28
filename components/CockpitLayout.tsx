'use client';
import { ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, X, Radio, Activity, Globe, Zap,
    MessageSquare, Users, Settings, Bell, Download, Cpu
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useAppKit, useAppKitAccount } from '@reown/appkit/react';

export default function CockpitLayout({ children }: { children: ReactNode }) {
    const [leftOpen, setLeftOpen] = useState(false);
    const [rightOpen, setRightOpen] = useState(true); // Desktop default
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [isDesktop, setIsDesktop] = useState(false); // Fix hydration: default to false (mobile-first or consistent baseline)
    const pathname = usePathname();
    const { open } = useAppKit();
    const { address, isConnected } = useAppKitAccount();

    useEffect(() => {
        // Detect desktop on mount to ensure safe hydration
        const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
        checkDesktop();
        window.addEventListener('resize', checkDesktop);
        return () => window.removeEventListener('resize', checkDesktop);
    }, []);

    useEffect(() => {
        const handler = (e: any) => {
            /* ... rest of logic checks ... */
            e.preventDefault();
            setDeferredPrompt(e);
        };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setDeferredPrompt(null);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--space-black)] text-white font-sans overflow-hidden relative selection:bg-[var(--neon-cyan)] selection:text-black flex flex-col">

            {/* --- AMBIENT BACKGROUND --- */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--deep-void)_0%,_#000000_100%)]" />
                <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay animate-flicker" />
            </div>

            {/* --- TOP HUD --- */}
            <header className="fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-4 md:px-6 border-b border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <button onClick={() => setLeftOpen(!leftOpen)} className="p-2 hover:bg-white/5 rounded-lg lg:hidden text-[var(--neon-cyan)]">
                        <Menu size={20} />
                    </button>

                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded bg-[var(--neon-gold)] flex items-center justify-center text-black font-black italic shadow-[0_0_15px_var(--neon-gold)] group-hover:scale-110 transition-transform">
                            O
                        </div>
                        <span className="text-xl font-bold tracking-widest font-serif hidden md:block">
                            OZY <span className="text-[var(--neon-gold)]">PROTOCOL</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6 ml-8 text-xs font-mono text-white/50">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
                            <span>SYSTEM NORMAL</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Globe size={14} className="text-[var(--neon-cyan)]" />
                            <span>MONAD TESTNET</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* Ticker / Status - Hidden on Mobile */}
                    <div className="hidden xl:flex items-center gap-4 px-4 py-1 rounded-full border border-[var(--glass-border)] bg-black/40">
                        <span className="text-[var(--neon-cyan)] text-xs font-mono">BTC $104,230</span>
                        <span className="text-[var(--neon-purple)] text-xs font-mono">ETH $7,840</span>
                    </div>

                    {/* Desktop Install App Button */}
                    {deferredPrompt && (
                        <button
                            onClick={handleInstallClick}
                            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--neon-green)]/10 text-[var(--neon-green)] border border-[var(--neon-green)]/20 hover:bg-[var(--neon-green)]/20 transition-all text-xs font-bold tracking-wider animate-pulse"
                        >
                            <Download size={16} />
                            <span>INSTALL APP</span>
                        </button>
                    )}

                    <button
                        onClick={() => setRightOpen(!rightOpen)}
                        className={`p-2 rounded-lg transition-colors ${rightOpen ? 'text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/10' : 'text-white/50 hover:text-white'}`}
                    >
                        <MessageSquare size={20} />
                    </button>

                    <button
                        onClick={() => open()}
                        className="flex items-center gap-2 px-1 py-1 pr-3 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-blue-600 border border-white/20 hover:scale-105 transition-transform"
                    >
                        <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
                            {isConnected ? (
                                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                            ) : (
                                <Zap size={14} className="text-white" />
                            )}
                        </div>
                        <span className="text-xs font-bold font-mono hidden sm:block">
                            {isConnected && address ? `${address.slice(0, 4)}...${address.slice(-4)}` : 'CONNECT'}
                        </span>
                    </button>
                </div>
            </header>

            {/* --- MAIN CONTENT AREA --- */}
            <div className="pt-16 flex-1 flex overflow-hidden relative">

                {/* LEFT NAVIGATION DRAWER (Mobile Overlay / Desktop Sidebar) */}
                <AnimatePresence>
                    {(leftOpen || isDesktop) && (
                        <>
                            {/* Mobile Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setLeftOpen(false)}
                                className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-30 lg:hidden ${leftOpen ? 'block' : 'hidden'}`}
                            />

                            <motion.aside
                                initial={{ x: '-100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '-100%' }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className={`fixed lg:static inset-y-0 left-0 z-40 w-[85vw] max-w-xs lg:w-64 bg-[var(--cockpit-panel)] border-r border-[var(--glass-border)] flex flex-col pt-20 lg:pt-4 ${!leftOpen && 'lg:flex hidden'} shadow-2xl lg:shadow-none`}
                            >
                                <nav className="flex-1 px-4 space-y-2 overflow-y-auto pb-safe-area">
                                    <NavButton icon={<Cpu />} label="Home" href="/" active={pathname === '/'} onClick={() => setLeftOpen(false)} />
                                    <NavButton icon={<Activity />} label="Dashboard" href="/dashboard" active={pathname === '/dashboard'} onClick={() => setLeftOpen(false)} />
                                    <NavButton icon={<Radio />} label="Market Feed" href="/feed" active={pathname === '/feed'} onClick={() => setLeftOpen(false)} />
                                    <NavButton icon={<Zap />} label="Flash Swaps" href="/markets" active={pathname === '/markets'} onClick={() => setLeftOpen(false)} />
                                    <NavButton icon={<Users />} label="Leaderboard" href="/leaderboard" active={pathname === '/leaderboard'} onClick={() => setLeftOpen(false)} />
                                    <NavButton icon={<Globe />} label="NodeOps" href="/nodeops" active={pathname === '/nodeops'} onClick={() => setLeftOpen(false)} />
                                    <div className="h-px bg-white/5 my-4 mx-2" />
                                    <NavButton icon={<Settings />} label="Settings" href="/settings" active={pathname === '/settings'} onClick={() => setLeftOpen(false)} />

                                    {/* Mobile Install Button */}
                                    {deferredPrompt && (
                                        <div className="lg:hidden mt-4 pb-8">
                                            <button
                                                onClick={() => { handleInstallClick(); setLeftOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--neon-green)]/10 text-[var(--neon-green)] border border-[var(--neon-green)]/20 shadow-[0_0_15px_rgba(34,197,94,0.1)] transition-all font-bold tracking-wide text-sm"
                                            >
                                                <Download />
                                                INSTALL APP
                                            </button>
                                        </div>
                                    )}
                                </nav>

                                <div className="p-4 border-t border-[var(--glass-border)] opacity-50 text-[10px] font-mono text-center mb-safe-area lg:mb-0">
                                    Clout-Traders © 2026
                                    <br />
                                    Developed by <a href="https://t.me/Vaiosx" target="_blank" rel="noopener noreferrer" className="text-[var(--neon-gold)] hover:underline">Vaiosx</a>
                                </div>
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* CENTER VIEWPORT */}
                <main className="flex-1 overflow-y-auto relative p-4 md:p-6 scrollbar-thin scrollbar-thumb-[var(--neon-cyan)]/20 scrollbar-track-transparent">
                    {/* Scanline Overlay */}
                    <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />

                    <div className="max-w-7xl mx-auto min-h-full pb-20 lg:pb-0">
                        {children}
                    </div>
                </main>

                {/* RIGHT CHAT DRAWER (Mobile Overlay / Desktop Sidebar) */}
                <AnimatePresence>
                    {rightOpen && (
                        <>
                            {/* Mobile Backdrop for Chat */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setRightOpen(false)}
                                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 lg:hidden"
                            />

                            <motion.aside
                                initial={{ x: 300 }}
                                animate={{ x: 0 }}
                                exit={{ x: 300 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="fixed lg:static inset-y-0 right-0 z-40 w-80 bg-[var(--cockpit-panel)] border-l border-[var(--glass-border)] flex flex-col pt-16 lg:pt-0"
                            >
                                <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-widest text-[var(--neon-cyan)]">LIVE CHAT</span>
                                    <button onClick={() => setRightOpen(false)} className="lg:hidden text-white/50 hover:text-white">
                                        <X size={16} />
                                    </button>
                                    <div className="hidden lg:flex gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                        <span className="text-[10px] text-white/50">12,402 ONLINE</span>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
                                    <ChatMessage user="CryptoKing" text="Just longed BTC at 104k! 🚀" color="text-green-400" />
                                    <ChatMessage user="AlphaSeeker" text="Ozy vibe is unreal today." color="text-[var(--neon-purple)]" />
                                    <ChatMessage user="WhaleWatcher" text="Large movement detected in ETH pools." color="text-yellow-400" />
                                    <ChatMessage user="DegensOnly" text="Anyone watching the SOL breakout?" />
                                    <div className="opacity-50 text-center py-4">...</div>
                                </div>

                                <div className="p-4 border-t border-[var(--glass-border)] mb-safe-area lg:mb-0">
                                    <input
                                        type="text"
                                        placeholder="Type command..."
                                        className="w-full bg-black/50 border border-[var(--glass-border)] rounded p-2 text-xs text-white focus:border-[var(--neon-cyan)] focus:outline-none transition-colors"
                                    />
                                </div>
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function NavButton({ icon, label, href, active = false, onClick }: { icon: any, label: string, href?: string, active?: boolean, onClick?: () => void }) {
    const commonClasses = `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/20 shadow-[0_0_15px_rgba(0,240,255,0.1)]' : 'text-white/60 hover:text-white hover:bg-white/5'}`;

    if (href) {
        return (
            <Link href={href} className={commonClasses} onClick={onClick}>
                {icon}
                <span className="font-bold tracking-wide text-sm">{label}</span>
            </Link>
        );
    }

    return (
        <button className={commonClasses} onClick={onClick}>
            {icon}
            <span className="font-bold tracking-wide text-sm">{label}</span>
        </button>
    );
}

function ChatMessage({ user, text, color = "text-[var(--neon-cyan)]" }: { user: string, text: string, color?: string }) {
    return (
        <div className="flex flex-col py-1">
            <div className="flex items-center gap-2">
                <span className={`font-bold ${color} text-xs`}>{user}</span>
                <span className="text-[10px] text-gray-400">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <span className="text-gray-200 leading-relaxed">{text}</span>
        </div>
    );
}
