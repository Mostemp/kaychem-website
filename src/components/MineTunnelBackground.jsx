import React, { useEffect, useRef } from 'react';
import mineTunnelBg from '../assets/mine-bg/mine-tunnel.jpg';
import mineCartSprite from '../assets/mine-bg/mine-cart.png';

// Perspective projection calibrated to the mine tunnel rail line
const VX = 165;
const VY = 336;
const CART_RATIO = 1.6682; // Exact touching cart step: (522 - 165) / (379 - 165)
const CART_RECT = { x: 376, y: 166, width: 153, height: 281 };
const CART_INDICES = [-5, -4, -3, -2, -1, 0, 1, 2];
const MS_PER_CART = 4200; // Steady, heavy ore-train speed (4.2s per cart length)

const WHEEL_SPECS = [
  { cx: 426, cy: 390, r: 22, sx: 0.54 },
  { cx: 472, cy: 404, r: 27, sx: 0.52 },
];

function SteelWheelOverlay({ cx, cy, r, sx, spinRef }) {
  const spokes = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${sx}, 1)`}>
      <g ref={spinRef}>
        {/* Dark steel wheel face base with subtle metallic sheen */}
        <circle cx="0" cy="0" r={r} fill="rgba(18, 16, 15, 0.45)" stroke="rgba(217, 170, 108, 0.42)" strokeWidth="1.6" />
        {/* Inner flange ring */}
        <circle cx="0" cy="0" r={r * 0.72} fill="none" stroke="rgba(229, 193, 138, 0.32)" strokeWidth="1.3" strokeDasharray="7 5" />
        {/* Rotating radial ribs & catchlight bolts so spin is clearly visible */}
        {spokes.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <line
              x1="0"
              y1={r * 0.25}
              x2="0"
              y2={r * 0.88}
              stroke="rgba(245, 196, 120, 0.48)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="0" cy={r * 0.56} r="1.9" fill="rgba(255, 224, 166, 0.65)" />
          </g>
        ))}
        {/* Center axle hub */}
        <circle cx="0" cy="0" r={r * 0.28} fill="rgba(35, 30, 26, 0.85)" stroke="rgba(245, 185, 95, 0.55)" strokeWidth="1.4" />
        <circle cx="0" cy="0" r={r * 0.11} fill="rgba(251, 191, 36, 0.65)" />
      </g>
    </g>
  );
}

export default function MineTunnelBackground() {
  const cartRefs = useRef([]);
  const rearWheelRefs = useRef([]);
  const frontWheelRefs = useRef([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();

    const applyFrame = (phase) => {
      // 720deg per cart length (exact integer multiple of 360deg) guarantees zero wrap snap
      const baseSpin = phase * 720;

      CART_INDICES.forEach((k, idx) => {
        const g = cartRefs.current[idx];
        if (!g) return;

        const scale = Math.pow(CART_RATIO, k + phase);
        // Subtle heavy rail suspension vibration synced to wheel rotation
        const railJitterY = reducedMotion ? 0 : Math.sin((phase + k * 0.37) * Math.PI * 8) * 0.45;

        g.setAttribute(
          'transform',
          `translate(${VX}, ${VY + railJitterY}) scale(${scale.toFixed(5)}) translate(${-VX}, ${-VY})`
        );

        // Fade smoothly as carts emerge from the distant tunnel bend
        const opacity = scale < 0.12 ? 0 : scale < 0.3 ? (scale - 0.12) / 0.18 : 1;
        g.setAttribute('opacity', opacity.toFixed(3));

        const spinDeg = (baseSpin + k * 720) % 360;
        const rear = rearWheelRefs.current[idx];
        const front = frontWheelRefs.current[idx];
        if (rear) rear.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);
        if (front) front.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);
      });
    };

    applyFrame(0);
    if (reducedMotion) return undefined;

    const tick = (now) => {
      const elapsed = now - startTime;
      const phase = (elapsed % MS_PER_CART) / MS_PER_CART;
      applyFrame(phase);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 635 478"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-100"
      >
        <defs>
          {/* Soft fade mask at the tunnel curve so emerging carts blend out of the tunnel mist */}
          <linearGradient id="tunnelCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="black" />
            <stop offset="34.5%" stopColor="black" />
            <stop offset="42.5%" stopColor="white" />
            <stop offset="100%" stopColor="white" />
          </linearGradient>
          <mask id="trainTunnelMask">
            <rect x="0" y="0" width="635" height="478" fill="url(#tunnelCurveGrad)" />
          </mask>
        </defs>

        {/* Clean underground mine tunnel & rails */}
        <image href={mineTunnelBg} x="0" y="0" width="635" height="478" />

        {/* Unending perspective ore train with rotating steel wheels */}
        <g mask="url(#trainTunnelMask)">
          {CART_INDICES.map((k, idx) => (
            <g
              key={k}
              ref={(el) => {
                cartRefs.current[idx] = el;
              }}
            >
              <image
                href={mineCartSprite}
                x={CART_RECT.x}
                y={CART_RECT.y}
                width={CART_RECT.width}
                height={CART_RECT.height}
              />
              <SteelWheelOverlay
                cx={WHEEL_SPECS[0].cx}
                cy={WHEEL_SPECS[0].cy}
                r={WHEEL_SPECS[0].r}
                sx={WHEEL_SPECS[0].sx}
                spinRef={(el) => {
                  rearWheelRefs.current[idx] = el;
                }}
              />
              <SteelWheelOverlay
                cx={WHEEL_SPECS[1].cx}
                cy={WHEEL_SPECS[1].cy}
                r={WHEEL_SPECS[1].r}
                sx={WHEEL_SPECS[1].sx}
                spinRef={(el) => {
                  frontWheelRefs.current[idx] = el;
                }}
              />
            </g>
          ))}
        </g>

        {/* Warm shimmer over distant tunnel lights */}
        <circle
          cx="176"
          cy="242"
          r="72"
          fill="rgba(251, 191, 36, 0.25)"
          style={{ transformOrigin: '176px 242px' }}
          className="animate-tunnel-light"
        />
      </svg>
    </div>
  );
}
