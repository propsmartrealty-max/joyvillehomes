'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import MobileStickyCTA from '@/components/MobileStickyCTA';
import { CurrencyProvider } from '@/context/CurrencyContext';

const FloatingWhatsApp = dynamic(() => import('@/components/FloatingWhatsApp'), { ssr: false });
const WebMCPProvider = dynamic(() => import('@/components/WebMCPProvider'), { ssr: false });
const DemandPulse = dynamic(() => import('@/components/DemandPulse'), { ssr: false });
const SovereignExitIntent = dynamic(() => import('@/components/SovereignExitIntent'), { ssr: false });
const CookieConsent = dynamic(() => import('@/components/CookieConsent'), { ssr: false });

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
    const [idleReady, setIdleReady] = useState(false);

    useEffect(() => {
        if ('requestIdleCallback' in window) {
            const id = window.requestIdleCallback(() => setIdleReady(true), { timeout: 1500 });
            return () => window.cancelIdleCallback(id);
        }
        const timer = setTimeout(() => setIdleReady(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <CurrencyProvider>
            {children}
            <MobileStickyCTA />
            {idleReady && (
                <>
                    <WebMCPProvider />
                    <DemandPulse />
                    <FloatingWhatsApp />
                    <SovereignExitIntent />
                    <CookieConsent />
                </>
            )}
        </CurrencyProvider>
    );
}
