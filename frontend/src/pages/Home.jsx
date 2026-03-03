import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValue, useSpring, animate } from 'framer-motion';

// ====== WATER RIPPLE CURSOR EFFECT ======
function WaterCursor() {
    const canvasRef = useRef(null);
    const ripples = useRef([]);
    const animFrame = useRef(null);
    const lastPos = useRef({ x: 0, y: 0, time: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const handleMove = (e) => {
            const now = Date.now();
            const dx = e.clientX - lastPos.current.x;
            const dy = e.clientY - lastPos.current.y;
            const speed = Math.sqrt(dx * dx + dy * dy);

            if (now - lastPos.current.time > 40 && speed > 3) {
                ripples.current.push({
                    x: e.clientX,
                    y: e.clientY,
                    radius: 4,
                    maxRadius: 60 + speed * 0.8,
                    opacity: 0.35,
                    lineWidth: 2,
                });
                lastPos.current = { x: e.clientX, y: e.clientY, time: now };
            }
        };

        window.addEventListener('mousemove', handleMove);

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ripples.current = ripples.current.filter(r => r.opacity > 0.01);
            for (const r of ripples.current) {
                ctx.beginPath();
                ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(139, 34, 82, ${r.opacity})`;
                ctx.lineWidth = r.lineWidth;
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(r.x, r.y, r.radius * 0.6, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(200, 80, 130, ${r.opacity * 0.5})`;
                ctx.lineWidth = r.lineWidth * 0.5;
                ctx.stroke();
                r.radius += 1.8;
                r.opacity *= 0.955;
                r.lineWidth *= 0.985;
            }
            animFrame.current = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMove);
            cancelAnimationFrame(animFrame.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{ position: 'fixed', inset: 0, zIndex: 9998, pointerEvents: 'none' }}
        />
    );
}

// ====== INTERACTIVE 3D GRID — Lifts Cells on Hover ======
function Grid3D() {
    const gridRef = useRef(null);
    const [hoveredPos, setHoveredPos] = useState({ r: -1, c: -1 });

    const cols = 20;
    const rows = 12;
    const cells = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            cells.push({ r, c, key: `${r}-${c}` });
        }
    }

    return (
        <div
            ref={gridRef}
            className="grid3d-wrapper"
            onMouseLeave={() => setHoveredPos({ r: -1, c: -1 })}
        >
            {/* The Invisible Interaction Plane */}
            <div className="grid3d-plane" style={{ zIndex: 10, opacity: 0 }}>
                {cells.map(({ r, c, key }) => (
                    <div
                        key={`interaction-${key}`}
                        className="grid3d-cell"
                        onPointerEnter={() => setHoveredPos({ r, c })}
                        style={{
                            left: `${(c / cols) * 100}%`,
                            top: `${(r / rows) * 100}%`,
                            width: `${100 / cols}%`,
                            height: `${100 / rows}%`,
                            pointerEvents: 'auto',
                            border: 'none',
                            background: 'transparent'
                        }}
                    />
                ))}
            </div>

            {/* The Visual Plane */}
            <div className="grid3d-plane" style={{ pointerEvents: 'none' }}>
                {cells.map(({ r, c, key }) => {
                    const colDiff = Math.abs(c - hoveredPos.c);
                    const rowDiff = Math.abs(r - hoveredPos.r);

                    const isHovered = hoveredPos.r !== -1 && hoveredPos.c !== -1;

                    let lift = 0;
                    let glow = 0;

                    if (isHovered) {
                        if (colDiff === 0 && rowDiff === 0) {
                            lift = 45; glow = 1.0;
                        } else if (colDiff <= 1 && rowDiff <= 1) {
                            lift = 25; glow = 0.6;
                        } else if (colDiff <= 2 && rowDiff <= 2) {
                            lift = 8; glow = 0.3;
                        } else if (colDiff <= 3 && rowDiff <= 3) {
                            lift = 3; glow = 0.1;
                        }
                    }

                    return (
                        <div
                            key={`visual-${key}`}
                            className="grid3d-cell"
                            style={{
                                left: `${(c / cols) * 100}%`,
                                top: `${(r / rows) * 100}%`,
                                width: `${100 / cols}%`,
                                height: `${100 / rows}%`,
                                transform: `translateZ(${lift}px)`,
                                background: glow > 0 ? `rgba(139, 34, 82, ${glow * 0.5})` : 'transparent',
                                boxShadow: glow > 0
                                    ? `0 0 ${lift * 1.5}px rgba(139, 34, 82, ${glow * 0.7}), inset 0 0 ${lift}px rgba(200, 80, 130, ${glow * 0.2})`
                                    : 'none',
                                borderColor: glow > 0
                                    ? `rgba(200, 80, 130, ${glow * 0.6 + 0.08})`
                                    : 'rgba(255,255,255,0.06)',
                            }}
                        />
                    );
                })}
            </div>
        </div>
    );
}

// ====== ANIMATED PARTICLE PIECE ======
function AnimatedHeartPiece({ cfg, index, scatterSpring }) {
    const actualX = useTransform(scatterSpring, [0, 1], [cfg.hx, cfg.sx]);
    const actualY = useTransform(scatterSpring, [0, 1], [cfg.hy, cfg.sy]);
    const actualR = useTransform(scatterSpring, [0, 1], [cfg.hr, cfg.sr]);
    const actualScale = useTransform(scatterSpring, [0, 1], [1, cfg.sscale]);

    // Continuous floating animation EVEN when not scrolling
    return (
        <motion.div
            style={{
                x: actualX,
                y: actualY,
                rotate: actualR,
                scale: actualScale,
                position: 'absolute',
                left: -cfg.size / 2, top: -cfg.size / 2
            }}
        >
            <motion.div
                className="hero-particle"
                style={{
                    position: 'relative',
                    background: `linear-gradient(135deg, ${cfg.color}, ${cfg.color}55)`,
                    boxShadow: `0 0 20px ${cfg.color}aa, inset 0 0 8px rgba(255,255,255,0.4)`,
                    width: cfg.size, height: cfg.size,
                    borderRadius: '50%'
                }}
                animate={{
                    y: [-4, 4, -4],
                    scale: [0.95, 1.05, 0.95]
                }}
                transition={{
                    duration: 3 + (index % 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.05
                }}
            />
        </motion.div>
    );
}

// Generate the beautiful glowing dotted heart shape computationally (Filled)
const HEARTS_NUM = 150;
const heartConfigs = Array.from({ length: HEARTS_NUM }).map((_, i) => {
    const seed = i * 137.5;

    // Deterministic pseudo-random for stable rendering
    const pseudoRand = (s) => {
        let x = Math.sin(s) * 10000;
        return x - Math.floor(x);
    };

    const t = pseudoRand(seed) * Math.PI * 2;

    // Square root of rand ensures uniform area density
    const fillFactor = Math.sqrt(pseudoRand(seed + 1));

    const maxScale = 7.5;
    // Keep ~25% points on the edge to maintain a sharp heart shape
    const isOutline = pseudoRand(seed + 2) < 0.25;
    const scale = isOutline ? maxScale : (maxScale * fillFactor);

    const hx = scale * (16 * Math.pow(Math.sin(t), 3));
    const hy = -scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 25;

    // Start points from the center so they "spread out" and form a heart smoothly
    const sx = 0; // Center X
    const sy = 0; // Center Y
    const sr = (pseudoRand(seed + 3) - 0.5) * 360;
    const sscale = pseudoRand(seed + 4) * 1.5 + 0.5; // 0.5 to 2.0

    // Smaller sizes so the filled shape looks elegant rather than clumpy
    const size = 5 + pseudoRand(seed + 5) * 6;

    return { hx, hy, hr: 0, sx, sy, sr, sscale, size };
});
const colors = ['#ff2a6d', '#ff0044', '#d10034', '#ff7b9c', '#ff1053', '#f20089'];
const pieces = heartConfigs.map((cfg, i) => ({ ...cfg, color: colors[i % colors.length] }));


export default function Home() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // === HEART ANIMATION ===
    // Keeps the heart completely formed throughout the scroll, never breaks/scatters.
    const scatterYPoints = [0, 1.0];
    const scatterVPoints = [0, 0];

    const rawScatter = useTransform(scrollYProgress, scatterYPoints, scatterVPoints);
    const scatterSpring = useSpring(rawScatter, { stiffness: 15, damping: 20, mass: 1.2 });

    // Heart stays center initially, moves to left for the rest of the sections. 
    // Shifted slightly to -20vw to ensure it's completely visible ("aakhu dekhavu joie").
    const heartBaseX = useTransform(scrollYProgress, [0, 0.083, 0.166, 1], ["0vw", "0vw", "-20vw", "-20vw"]);

    // ===== SECTIONS (Slide up precisely aligned with the 1/6th scroll anchors) =====
    // 0 = Hero
    const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.083], [1, 0.5, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.083], [1, 0.7]);
    const heroY = useTransform(scrollYProgress, [0, 0.083], [0, -80]);

    // 1/6 = ~0.166
    const s1Opacity = useTransform(scrollYProgress, [0.083, 0.166, 0.25], [0, 1, 0]);
    const s1Y = useTransform(scrollYProgress, [0.083, 0.166, 0.25], [80, 0, -80]);
    const s1Scale = useTransform(scrollYProgress, [0.083, 0.166, 0.25], [0.92, 1, 0.92]);

    // 2/6 = ~0.333
    const s2Opacity = useTransform(scrollYProgress, [0.25, 0.333, 0.416], [0, 1, 0]);
    const s2Y = useTransform(scrollYProgress, [0.25, 0.333, 0.416], [80, 0, -80]);

    // 3/6 = 0.5
    const s3Opacity = useTransform(scrollYProgress, [0.416, 0.5, 0.583], [0, 1, 0]);
    const s3Y = useTransform(scrollYProgress, [0.416, 0.5, 0.583], [80, 0, -80]);

    // 4/6 = ~0.666
    const s4Opacity = useTransform(scrollYProgress, [0.583, 0.666, 0.75], [0, 1, 0]);
    const s4Y = useTransform(scrollYProgress, [0.583, 0.666, 0.75], [80, 0, -80]);

    // 5/6 = ~0.833
    const s5Opacity = useTransform(scrollYProgress, [0.75, 0.833, 0.916], [0, 1, 0]);
    const s5Y = useTransform(scrollYProgress, [0.75, 0.833, 0.916], [80, 0, -80]);

    // 6/6 = 1.0
    const s6Opacity = useTransform(scrollYProgress, [0.916, 1], [0, 1]);
    const s6Y = useTransform(scrollYProgress, [0.916, 1], [80, 0]);

    const models = [
        { icon: '🌲', name: 'Random Forest', tag: 'Tree-based', accuracy: '73.2%' },
        { icon: '🚀', name: 'XGBoost', tag: 'Boosting', accuracy: '72.8%' },
        { icon: '📈', name: 'Gradient Boosting', tag: 'Boosting', accuracy: '73.0%' },
        { icon: '📐', name: 'Logistic Regression', tag: 'Linear', accuracy: '72.1%' },
        { icon: '🌳', name: 'Decision Tree', tag: 'Tree-based', accuracy: '67.5%' },
        { icon: '🎲', name: 'Naive Bayes', tag: 'Probabilistic', accuracy: '62.4%' },
        { icon: '📍', name: 'KNN', tag: 'Instance', accuracy: '69.8%' },
        { icon: '⚡', name: 'SVM', tag: 'Kernel', accuracy: '72.5%' },
    ];

    return (
        <>
            <WaterCursor />

            <div ref={containerRef} className="scroll-stage">
                {/* Scroll-stage wrapper */}

                <div className="sticky-viewport">

                    {/* LAYER: 3D Grid */}
                    <div className="layer grid-layer-permanent">
                        <Grid3D />
                    </div>

                    {/* LAYER: 8 Blocks (Heart Animation) */}
                    <div className="layer blocks-layer" style={{ pointerEvents: 'none' }}>
                        <motion.div style={{ x: heartBaseX, y: 0, position: 'relative' }}>
                            {pieces.map((cfg, i) => (
                                <AnimatedHeartPiece key={i} cfg={cfg} index={i} scatterSpring={scatterSpring} />
                            ))}
                        </motion.div>
                    </div>

                    {/* Binary floats */}
                    <motion.span className="binary-float" style={{ top: '15%', left: '10%', opacity: heroOpacity }}>010101</motion.span>
                    <motion.span className="binary-float" style={{ top: '18%', right: '12%', opacity: heroOpacity }}>10010110</motion.span>
                    <motion.span className="binary-float" style={{ bottom: '25%', left: '6%', opacity: heroOpacity }}>1101001</motion.span>
                    <motion.span className="binary-float" style={{ bottom: '20%', right: '8%', opacity: heroOpacity }}>0110110</motion.span>

                    {/* LAYER: Hero Content (Centered) */}
                    <motion.div className="layer content-layer" style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}>
                        <div className="hero-badge">
                            <span className="dot"></span>
                            v2.0 Ensemble Model Live
                        </div>
                        <h1 className="hero-title">
                            Predict Heart<br />
                            <span className="outline">Disease with AI.</span>
                        </h1>
                        <p className="hero-subtitle">
                            Harnessing 8 ensemble machine learning models to analyze clinical data
                            and identify cardiovascular risks with over 73% accuracy.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/assessment" className="btn btn-primary">Start Assessment →</Link>
                            <Link to="/insights" className="btn btn-ghost">View Model Logic</Link>
                        </div>

                        <div className="scroll-hint">
                            <span>Scroll to explore</span>
                            <div className="line"></div>
                        </div>
                    </motion.div>

                    {/* LAYER: Section 1 (Right-aligned) */}
                    <motion.div className="layer content-layer" style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}>
                        <div className="stage-section right-aligned">
                            <span className="section-label label-accent">Key Metrics</span>
                            <div className="stats-inline">
                                <div className="stat-item"><div className="stat-value">~73%</div><div className="stat-label">Accuracy</div></div>
                                <div className="stat-item"><div className="stat-value">70K+</div><div className="stat-label">Records</div></div>
                                <div className="stat-item"><div className="stat-value">8</div><div className="stat-label">Models</div></div>
                                <div className="stat-item"><div className="stat-label">Features</div></div>
                            </div>
                        </div>
                    </motion.div>

                    {/* LAYER: Section 2 */}
                    <motion.div className="layer content-layer" style={{ opacity: s2Opacity, y: s2Y }}>
                        <div className="stage-section right-aligned">
                            <span className="section-label label-light">Understanding</span>
                            <h2 className="stage-title">What Is<br /><span className="stroke">CardioSense?</span></h2>
                            <p className="stage-desc">
                                CardioSense bridges the gap between raw clinical data and actionable health intelligence.
                                We leverage 8 advanced machine learning models to detect patterns invisible to the naked eye.
                            </p>
                        </div>
                    </motion.div>

                    {/* LAYER: Section 3 */}
                    <motion.div className="layer content-layer" style={{ opacity: s3Opacity, y: s3Y }}>
                        <div className="stage-section right-aligned">
                            <span className="section-label label-accent">How It Works</span>
                            <h2 className="stage-title">Multi-Model<br /><span className="stroke">AI Pipeline</span></h2>
                            <p className="stage-desc">
                                Our Ensemble Approach uses Random Forest, XGBoost, Gradient Boosting,
                                Logistic Regression, Decision Trees, Naive Bayes, KNN, and SVM —
                                all working in unison for maximum prediction reliability.
                            </p>
                        </div>
                    </motion.div>

                    {/* LAYER: Section 4 */}
                    <motion.div className="layer content-layer" style={{ opacity: s4Opacity, y: s4Y }}>
                        <div className="stage-section right-aligned">
                            <span className="section-label label-accent">Your Advantage</span>
                            <h2 className="stage-title">Transparent<br /><span className="stroke">AI Results</span></h2>
                            <p className="stage-desc">
                                We don't just give a probability. We break down exactly what each of the 8 underlying
                                models concluded — giving you full transparency.
                            </p>
                        </div>
                    </motion.div>

                    {/* LAYER: Section 5 — 8 Model Cards */}
                    <motion.div className="layer content-layer" style={{ opacity: s5Opacity, y: s5Y }}>
                        <div className="stage-section right-aligned">
                            <span className="section-label label-light">The Ensemble</span>
                            <h2 className="stage-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', marginBottom: '2rem' }}>
                                8 Powerful Algorithms
                            </h2>
                            <div className="mini-cards-grid">
                                {models.map((m, i) => (
                                    <motion.div
                                        key={i}
                                        className="mini-card"
                                        whileHover={{ scale: 1.05, y: -4 }}
                                    >
                                        <span className="mini-icon">{m.icon}</span>
                                        <span className="mini-name">{m.name}</span>
                                        <span className="mini-accuracy">{m.accuracy}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* LAYER: Section 6 — CTA */}
                    <motion.div className="layer content-layer" style={{ opacity: s6Opacity, y: s6Y }}>
                        <div className="stage-section right-aligned">
                            <h2 className="stage-title">Ready to Assess<br /><span style={{ color: 'var(--accent)' }}>Your Risk?</span></h2>
                            <p className="stage-desc">
                                Take the free cardiovascular risk assessment now. No signup required, results in seconds.
                            </p>
                            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'flex-start' }}>
                                <Link to="/assessment" className="btn btn-primary">Start Assessment →</Link>
                                <Link to="/insights" className="btn btn-ghost">View Insights</Link>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div className="scroll-progress-bar" style={{ scaleX: scrollYProgress }} />
                </div>
            </div>
        </>
    );
}
