import React, { useState, useEffect } from 'react';

export default function Loader({ label = 'Loading...' }) {
    const swaras = ["♩", "♪", "♫", "♬", "♩", "♪", "♫"];
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx((p) => (p + 1) % swaras.length), 800);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="inline-flex flex-col items-center justify-center" role="status">
            <div className="relative w-12 h-12 flex items-center justify-center">
                <svg viewBox="0 0 48 48" className="w-full h-full animate-spin">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(245,158,11,0.18)" strokeWidth="3" />
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeDasharray="36 95" />
                </svg>
                <span className="absolute text-sm font-semibold text-amber-500">
                    {swaras[idx]}
                </span>
            </div>
            {label && <span className="mt-2 text-xs text-stone-400">{label}</span>}
        </div>
    );
}