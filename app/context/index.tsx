'use client'

import { wagmiAdapter, projectId } from '@/config'
import { networks } from '@/config/networks'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createAppKit } from '@reown/appkit/react'
import React, { type ReactNode } from 'react'
import { cookieToInitialState, WagmiProvider, type Config } from 'wagmi'

const queryClient = new QueryClient()

if (!projectId) {
    throw new Error('Project ID is not defined')
}

const metadata = {
    name: 'Clout-Traders',
    description: 'Reputation Derivatives',
    url: 'https://ozy.protocol',
    icons: ['https://avatars.githubusercontent.com/u/179229932']
}

// Initialize AppKit
export let modal: any;

try {
    console.log('[AppKit] Initializing with Project ID:', projectId);
    modal = createAppKit({
        adapters: [wagmiAdapter],
        projectId,
        networks: networks as unknown as [import('@reown/appkit/networks').AppKitNetwork, ...import('@reown/appkit/networks').AppKitNetwork[]],
        defaultNetwork: networks[0],
        metadata,
        themeMode: 'dark',
        features: {
            analytics: true
        },
        themeVariables: {
            '--w3m-accent': '#D4AF37',
            '--w3m-border-radius-master': '1px'
        }
    })
    console.log('[AppKit] Initialized successfully');
} catch (error) {
    console.error('[AppKit] CRITICAL INITIALIZATION ERROR:', error);
}

function ContextProvider({ children, cookies }: { children: ReactNode; cookies: string | null }) {
    const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies)

    return (
        <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </WagmiProvider>
    )
}

export default ContextProvider
