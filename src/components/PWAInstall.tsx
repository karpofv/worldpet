'use client';

import { useState, useEffect } from 'react';

export default function PWAInstall() {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [showInstall, setShowInstall] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e: any) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowInstall(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        };
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            console.log('PWA installed');
        }

        setDeferredPrompt(null);
        setShowInstall(false);
    };

    if (!showInstall) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-semibold">¡Instala Worlds Pets!</h3>
                    <p className="text-sm text-green-100">Añade esta app a tu pantalla de inicio</p>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={() => setShowInstall(false)}
                        className="px-3 py-1 bg-green-600 rounded text-sm hover:bg-green-700"
                    >
                        Ahora no
                    </button>
                    <button
                        onClick={handleInstall}
                        className="px-3 py-1 bg-white text-green-600 rounded text-sm hover:bg-green-50"
                    >
                        Instalar
                    </button>
                </div>
            </div>
        </div>
    );
}