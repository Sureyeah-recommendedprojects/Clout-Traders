'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wallet, Menu, X, Download } from 'lucide-react';
import clsx from 'clsx';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const pathname = usePathname();
    const { open } = useAppKit();
    const { address, isConnected } = useAppKitAccount();
    const [mounted, setMounted] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        // PWA Install Prompt Capture
        const handler = (e: any) => {
            e.preventDefault();
            (window as any).deferredPrompt = e;
        };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleConnect = () => {
        open();
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-[#030303]/80 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-[#D4AF37] rounded-sm rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    <span className="text-2xl font-serif font-bold tracking-widest text-white group-hover:text-[#D4AF37] transition-colors">
                        OZY
                    </span>
                </Link>

                {/* Navigation */}
                <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest text-white/60">
                    <Link
                        href="/markets"
                        className={clsx("hover:text-[#D4AF37] transition-colors", pathname === '/markets' && "text-[#D4AF37]")}
                    >
                        MARKETS
                    </Link>
                    <Link
                        href="/feed"
                        className={clsx("hover:text-[#D4AF37] transition-colors", pathname === '/feed' && "text-[#D4AF37]")}
                    >
                        FEED
                    </Link>
                    <Link
                        href="/leaderboard"
                        className={clsx("hover:text-[#D4AF37] transition-colors", pathname === '/leaderboard' && "text-[#D4AF37]")}
                    >
                        LEADERBOARD
                    </Link>
                    <Link
                        href="/nodeops"
                        className={clsx("hover:text-[#D4AF37] transition-colors", pathname === '/nodeops' && "text-[#D4AF37]")}
                    >
                        NODEOPS
                    </Link>
                    <Link
                        href="/portfolio"
                        className={clsx("hover:text-[#D4AF37] transition-colors", pathname === '/portfolio' && "text-[#D4AF37]")}
                    >
                        PORTFOLIO
                    </Link>
                </div>

                {/* Action */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleConnect}
                        className="hidden md:flex items-center gap-2 px-6 py-2 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition-all duration-300 font-bold text-sm tracking-wide"
                    >
                        <Wallet className="w-4 h-4" />
                        <span>
                            {mounted && isConnected && address
                                ? `${address.slice(0, 6)}...${address.slice(-4)}`
                                : 'CONNECT WALLET'}
                        </span>
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-white/60 hover:text-white"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 top-20 bg-black/95 backdrop-blur-xl z-40 p-6 flex flex-col gap-6 border-t border-white/5 h-[calc(100vh-80px)]">
                    <div className="flex flex-col gap-6 text-xl font-bold tracking-widest text-white/80">
                        <Link href="/markets" onClick={() => setMobileOpen(false)} className={pathname === '/markets' ? "text-[#D4AF37]" : ""}>MARKETS</Link>
                        <Link href="/feed" onClick={() => setMobileOpen(false)} className={pathname === '/feed' ? "text-[#D4AF37]" : ""}>FEED</Link>
                        <Link href="/leaderboard" onClick={() => setMobileOpen(false)} className={pathname === '/leaderboard' ? "text-[#D4AF37]" : ""}>LEADERBOARD</Link>
                        <Link href="/nodeops" onClick={() => setMobileOpen(false)} className={pathname === '/nodeops' ? "text-[#D4AF37]" : ""}>NODEOPS</Link>
                        <Link href="/portfolio" onClick={() => setMobileOpen(false)} className={pathname === '/portfolio' ? "text-[#D4AF37]" : ""}>PORTFOLIO</Link>

                        <button
                            onClick={() => {
                                // Trigger PWA install if available
                                const promptEvent = (window as any).deferredPrompt;
                                if (promptEvent) {
                                    promptEvent.prompt();
                                    promptEvent.userChoice.then((choiceResult: any) => {
                                        if (choiceResult.outcome === 'accepted') {
                                            console.log('User accepted the install prompt');
                                        }
                                        (window as any).deferredPrompt = null;
                                    });
                                } else {
                                    alert("PWA Install not available or already installed. Use 'Add to Home Screen' from your browser menu.");
                                }
                                setMobileOpen(false);
                            }}
                            className="text-left text-white/50 hover:text-[#D4AF37] flex items-center gap-2"
                        >
                            <Download size={20} /> INSTALL APP
                        </button>
                    </div>

                    <div className="mt-auto pb-10">
                        <button
                            onClick={() => { handleConnect(); setMobileOpen(false); }}
                            className="w-full flex justify-center items-center gap-2 px-6 py-4 bg-[#D4AF37] text-black rounded-xl font-bold text-lg tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                        >
                            <Wallet className="w-5 h-5" />
                            <span>
                                {mounted && isConnected && address
                                    ? `${address.slice(0, 6)}...${address.slice(-4)}`
                                    : 'CONNECT WALLET'}
                            </span>
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
