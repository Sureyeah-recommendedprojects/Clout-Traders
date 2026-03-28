'use client';

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black py-20 mt-20">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <h2 className="text-2xl font-bold text-[#D4AF37] mb-4">OZY</h2>
                    <p className="text-white/40 text-sm leading-relaxed">
                        The Reputation Derivatives Layer suitable for High-Frequency Trading.
                        <br />
                        Built on Monad.
                    </p>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">PROTOCOL</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li className="hover:text-[#D4AF37] cursor-pointer">Markets</li>
                        <li className="hover:text-[#D4AF37] cursor-pointer">Vaults</li>
                        <li className="hover:text-[#D4AF37] cursor-pointer">Docs</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">COMMUNITY</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li className="hover:text-[#D4AF37] cursor-pointer">Twitter</li>
                        <li className="hover:text-[#D4AF37] cursor-pointer">Discord</li>
                        <li className="hover:text-[#D4AF37] cursor-pointer">Governance</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6">LEGAL</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li className="hover:text-[#D4AF37] cursor-pointer">Privacy</li>
                        <li className="hover:text-[#D4AF37] cursor-pointer">Terms</li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-white/30 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
                <span>© 2026 OZY LABS. ALL RIGHTS RESERVED.</span>
                <span className="flex items-center gap-1">
                    Developed by <a href="https://t.me/Vaiosx" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:underline font-bold">Vaiosx</a>
                </span>
            </div>
        </footer>
    );
}
