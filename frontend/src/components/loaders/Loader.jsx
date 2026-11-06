import React, { useState, useEffect } from 'react';

export default function Loader({ label = 'Connecting to server...' }) {
    const swaras = ["♩", "♪", "♫", "♬", "♩", "♪", "♫"];
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx((p) => (p + 1) % swaras.length), 800);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="inline-flex flex-col items-center justify-center" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} role="status">
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            <div className="relative w-12 h-12 flex items-center justify-center" style={{ position: 'relative', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 48 48" className="w-full h-full animate-spin" style={{ width: '100%', height: '100%', animation: 'spin 1s linear infinite' }}>
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#432554" strokeWidth="3" />
                    <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(153, 153, 153, 0.95)" strokeWidth="3" strokeLinecap="round" strokeDasharray="36 95" />
                </svg>
                <span className="absolute text-sm font-semibold text-amber-500" style={{ position: 'absolute', fontSize: 16, fontWeight: 600, color: '#4825c4ff' }}>
                    {swaras[idx]}
                </span>
            </div>
            {label && <span className="mt-2 text-xs text-stone-400" style={{ marginTop: 8, fontSize: 12, fontWeight: 600, color: '#080502ff' }}>{label}</span>}
        </div>
    );
}
