import React from 'react';

export default function FloatingHearts() {
    const hearts = Array.from({ length: 12 });
    return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
            {hearts.map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        color: `rgba(139, 34, 82, ${0.08 + Math.random() * 0.12})`,
                        fontSize: `${0.7 + Math.random() * 1.2}rem`,
                        left: `${Math.random() * 100}%`,
                        animation: `floatUp ${18 + Math.random() * 20}s linear infinite`,
                        animationDelay: `-${Math.random() * 15}s`,
                    }}
                >
                    ♥
                </div>
            ))}
        </div>
    );
}
