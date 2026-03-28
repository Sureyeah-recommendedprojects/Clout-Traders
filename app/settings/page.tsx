'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Moon, Shield, Bell, Eye, Database, Cpu } from 'lucide-react';

export default function SettingsPage() {
    const [notifications, setNotifications] = useState(true);
    const [sound, setSound] = useState(true);
    const [hftMode, setHftMode] = useState(false);

    return (
        <div className="space-y-6">
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                    <Cpu size={120} className="text-[var(--neon-cyan)] animate-spin-slow" />
                </div>
                <h1 className="text-4xl font-serif font-bold mb-2 flex items-center gap-3">
                    <SettingsIcon className="animate-spin-slow" />
                    SYSTEM CONFIG
                </h1>
                <p className="text-white/50 font-mono text-sm tracking-widest">USER_PREFERENCES // PROTOCOL_V2.4</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Visual / Audio */}
                <div className="glass-panel p-6 rounded-xl space-y-6">
                    <h3 className="text-[var(--neon-cyan)] font-mono font-bold tracking-widest border-b border-[var(--glass-border)] pb-2 flex items-center gap-2">
                        <Eye size={16} /> INTERFACE
                    </h3>

                    <ToggleItem
                        label="Holographic HUD"
                        description="Enable 3D depth and glassmorphism effects"
                        active={true}
                        onChange={() => { }}
                    />
                    <ToggleItem
                        label="Sound FX"
                        description="Cockpit ambient noises and trade alerts"
                        active={sound}
                        onChange={() => setSound(!sound)}
                        icon={<Volume2 size={16} />}
                    />
                    <ToggleItem
                        label="Reduce Motion"
                        description="Disable heavy animations for performance"
                        active={false}
                        onChange={() => { }}
                    />
                </div>

                {/* Trading / System */}
                <div className="glass-panel p-6 rounded-xl space-y-6">
                    <h3 className="text-[var(--neon-purple)] font-mono font-bold tracking-widest border-b border-[var(--glass-border)] pb-2 flex items-center gap-2">
                        <Database size={16} /> TRADING ENGINE
                    </h3>

                    <ToggleItem
                        label="HFT Mode (Turbo)"
                        description="Bypass safety checks for faster execution. WARN: High Risk."
                        active={hftMode}
                        onChange={() => setHftMode(!hftMode)}
                        color="bg-red-500"
                    />
                    <ToggleItem
                        label="Mempool Sniffer"
                        description="Show pending transactions in feed"
                        active={true}
                        onChange={() => { }}
                    />
                    <ToggleItem
                        label="Auto-Approve"
                        description="Skip signature requests for small amounts"
                        active={false}
                        onChange={() => { }}
                    />
                </div>
            </div>

            <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
                <div>
                    <h3 className="font-bold text-red-500 flex items-center gap-2">
                        <Shield size={18} /> DANGER ZONE
                    </h3>
                    <p className="text-xs text-white/40 mt-1">Irreversible actions for account management.</p>
                </div>
                <button className="px-4 py-2 border border-red-500/30 bg-red-500/10 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors text-xs font-bold tracking-widest">
                    DISCONNECT_SESSION
                </button>
            </div>
        </div>
    );
}

function ToggleItem({ label, description, active, onChange, icon, color = "bg-[var(--neon-cyan)]" }: any) {
    return (
        <div className="flex items-center justify-between">
            <div className="space-y-1">
                <div className="font-bold text-sm flex items-center gap-2 text-white">
                    {icon} {label}
                </div>
                <div className="text-xs text-white/40 max-w-[200px]">{description}</div>
            </div>
            <button
                onClick={onChange}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${active ? color : 'bg-white/10'}`}
            >
                <motion.div
                    layout
                    className={`w-4 h-4 rounded-full bg-white shadow-md`}
                    animate={{ x: active ? 24 : 0 }}
                />
            </button>
        </div>
    );
}

function SettingsIcon({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.35a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    )
}
