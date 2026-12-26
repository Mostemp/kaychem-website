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
  { cx: 426, cy: 390, r: 22.5, sx: 0.56, crankRatio: 0.44 },
  { cx: 472, cy: 404, r: 27.5, sx: 0.54, crankRatio: 0.44 },
];

const OUTER_HOLES = Array.from({ length: 10 }, (_, i) => i * 36);
const INNER_HOLES = Array.from({ length: 5 }, (_, i) => i * 72 + 18);

function LocomotiveWheelOverlay({ cx, cy, r, sx, crankRatio, spinRef }) {
  const crankOffset = -r * crankRatio; // Crankpin sits opposite the bottom crescent counterweight

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${sx}, 1)`}>
      {/* Fixed 3D deep flange thickness behind the wheel rim */}
      <ellipse
        cx="3.5"
        cy="0.5"
        rx={r}
        ry={r}
        fill="rgba(10, 9, 8, 0.9)"
        stroke="rgba(176, 134, 78, 0.45)"
        strokeWidth="1.2"
      />

      {/* Rotating Boxpok cast-steel locomotive wheel disc */}
      <g ref={spinRef}>
        {/* Outer polished steel/warm-bronze tire rim */}
        <circle
          cx="0"
          cy="0"
          r={r}
          fill="url(#locoWheelBody)"
          stroke="url(#locoRimSteel)"
          strokeWidth="2.4"
        />
        {/* Inner rim step catching warm tunnel glow */}
        <circle
          cx="0"
          cy="0"
          r={r * 0.87}
          fill="none"
          stroke="rgba(218, 182, 132, 0.35)"
          strokeWidth="0.9"
        />

        {/* Ring of 10 classic oval Boxpok cutout openings */}
        {OUTER_HOLES.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <ellipse
              cx="0"
              cy={-r * 0.68}
              rx={r * 0.11}
              ry={r * 0.145}
              fill="#070708"
              stroke="rgba(195, 165, 122, 0.42)"
              strokeWidth="0.85"
            />
          </g>
        ))}

        {/* Inner ring of 5 smaller ventilation holes around the axle boss */}
        {INNER_HOLES.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <circle
              cx="0"
              cy={-r * 0.41}
              r={r * 0.068}
              fill="#070708"
              stroke="rgba(195, 165, 122, 0.32)"
              strokeWidth="0.7"
            />
          </g>
        ))}

        {/* Heavy crescent counterweight plate (bottom half, opposite crankpin) */}
        <path
          d={`M ${(-r * 0.72).toFixed(2)} ${(r * 0.28).toFixed(2)} A ${(r * 0.77).toFixed(2)} ${(r * 0.77).toFixed(2)} 0 0 0 ${(r * 0.72).toFixed(2)} ${(r * 0.28).toFixed(2)} Q 0 ${(r * 0.56).toFixed(2)} ${(-r * 0.72).toFixed(2)} ${(r * 0.28).toFixed(2)} Z`}
          fill="url(#locoCounterweight)"
          stroke="rgba(220, 185, 135, 0.48)"
          strokeWidth="1.0"
        />

        {/* Heavy central axle hub boss */}
        <circle
          cx="0"
          cy="0"
          r={r * 0.27}
          fill="#18191c"
          stroke="rgba(218, 178, 120, 0.55)"
          strokeWidth="1.3"
        />
        <circle
          cx="0"
          cy="0"
          r={r * 0.14}
          fill="#0c0d0f"
          stroke="rgba(235, 198, 140, 0.55)"
          strokeWidth="0.9"
        />

        {/* Offset crankpin boss inside wheel (rotates with wheel & links to side rod) */}
        <circle
          cx="0"
          cy={crankOffset}
          r={r * 0.15}
          fill="url(#locoRodSteel)"
          stroke="rgba(255, 226, 176, 0.75)"
          strokeWidth="1.1"
        />
        <circle cx="0" cy={crankOffset} r={r * 0.065} fill="#8b4d22" />
      </g>
    </g>
  );
}

export default function MineTunnelBackground() {
  const cartRefs = useRef([]);
  const rearWheelRefs = useRef([]);
  const frontWheelRefs = useRef([]);
  const rodLineRefs = useRef([]);
  const rodInnerRefs = useRef([]);
  const rearPinRefs = useRef([]);
  const frontPinRefs = useRef([]);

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
        const railJitterY = reducedMotion ? 0 : Math.sin((phase + k * 0.37) * Math.PI * 8) * 0.45;

        g.setAttribute(
          'transform',
          `translate(${VX}, ${VY + railJitterY}) scale(${scale.toFixed(5)}) translate(${-VX}, ${-VY})`
        );

        const opacity = scale < 0.12 ? 0 : scale < 0.3 ? (scale - 0.12) / 0.18 : 1;
        g.setAttribute('opacity', opacity.toFixed(3));

        const spinDeg = (baseSpin + k * 720) % 360;
        const rear = rearWheelRefs.current[idx];
        const front = frontWheelRefs.current[idx];
        if (rear) rear.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);
        if (front) front.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);

        // Crankpin world positions in cart coordinates (matching rotate(spinDeg) of point (0, -crankR))
        const rad = (spinDeg * Math.PI) / 180;
        const sinA = Math.sin(rad);
        const cosA = Math.cos(rad);
        const w0 = WHEEL_SPECS[0];
        const w1 = WHEEL_SPECS[1];

        const p1x = w0.cx + w0.sx * (w0.r * w0.crankRatio) * sinA;
        const p1y = w0.cy - w0.r * w0.crankRatio * cosA;
        const p2x = w1.cx + w1.sx * (w1.r * w1.crankRatio) * sinA;
        const p2y = w1.cy - w1.r * w1.crankRatio * cosA;

        const rod = rodLineRefs.current[idx];
        const rodInner = rodInnerRefs.current[idx];
        if (rod) {
          rod.setAttribute('x1', p1x.toFixed(2));
          rod.setAttribute('y1', p1y.toFixed(2));
          rod.setAttribute('x2', p2x.toFixed(2));
          rod.setAttribute('y2', p2y.toFixed(2));
        }
        if (rodInner) {
          rodInner.setAttribute('x1', p1x.toFixed(2));
          rodInner.setAttribute('y1', p1y.toFixed(2));
          rodInner.setAttribute('x2', p2x.toFixed(2));
          rodInner.setAttribute('y2', p2y.toFixed(2));
        }

        const pin1 = rearPinRefs.current[idx];
        const pin2 = frontPinRefs.current[idx];
        if (pin1) {
          pin1.setAttribute('cx', p1x.toFixed(2));
          pin1.setAttribute('cy', p1y.toFixed(2));
        }
        if (pin2) {
          pin2.setAttribute('cx', p2x.toFixed(2));
          pin2.setAttribute('cy', p2y.toFixed(2));
        }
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

          {/* Locomotive cast-steel & bronze wheel shaders */}
          <radialGradient id="locoWheelBody" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#26282e" />
            <stop offset="65%" stopColor="#141518" />
            <stop offset="100%" stopColor="#09090b" />
          </radialGradient>
          <linearGradient id="locoRimSteel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3d49b" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#b0874e" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#3b2f21" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="locoCounterweight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2b2d34" />
            <stop offset="100%" stopColor="#111215" />
          </linearGradient>
          <linearGradient id="locoRodSteel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e9cfa0" />
            <stop offset="50%" stopColor="#9f8969" />
            <stop offset="100%" stopColor="#3d342a" />
          </linearGradient>
        </defs>

        {/* Clean underground mine tunnel & rails */}
        <image href={mineTunnelBg} x="0" y="0" width="635" height="478" />

        {/* Unending perspective ore train with Boxpok locomotive wheels & side coupling rods */}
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
              <LocomotiveWheelOverlay
                cx={WHEEL_SPECS[0].cx}
                cy={WHEEL_SPECS[0].cy}
                r={WHEEL_SPECS[0].r}
                sx={WHEEL_SPECS[0].sx}
                crankRatio={WHEEL_SPECS[0].crankRatio}
                spinRef={(el) => {
                  rearWheelRefs.current[idx] = el;
                }}
              />
              <LocomotiveWheelOverlay
                cx={WHEEL_SPECS[1].cx}
                cy={WHEEL_SPECS[1].cy}
                r={WHEEL_SPECS[1].r}
                sx={WHEEL_SPECS[1].sx}
                crankRatio={WHEEL_SPECS[1].crankRatio}
                spinRef={(el) => {
                  frontWheelRefs.current[idx] = el;
                }}
              />

              {/* Machined steel coupling connecting rod linking rear & front wheel crankpins */}
              <line
                ref={(el) => {
                  rodLineRefs.current[idx] = el;
                }}
                x1={WHEEL_SPECS[0].cx}
                y1={WHEEL_SPECS[0].cy - WHEEL_SPECS[0].r * WHEEL_SPECS[0].crankRatio}
                x2={WHEEL_SPECS[1].cx}
                y2={WHEEL_SPECS[1].cy - WHEEL_SPECS[1].r * WHEEL_SPECS[1].crankRatio}
                stroke="rgba(18, 15, 12, 0.9)"
                strokeWidth="5.6"
                strokeLinecap="round"
              />
              <line
                ref={(el) => {
                  rodInnerRefs.current[idx] = el;
                }}
                x1={WHEEL_SPECS[0].cx}
                y1={WHEEL_SPECS[0].cy - WHEEL_SPECS[0].r * WHEEL_SPECS[0].crankRatio}
                x2={WHEEL_SPECS[1].cx}
                y2={WHEEL_SPECS[1].cy - WHEEL_SPECS[1].r * WHEEL_SPECS[1].crankRatio}
                stroke="url(#locoRodSteel)"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <circle
                ref={(el) => {
                  rearPinRefs.current[idx] = el;
                }}
                cx={WHEEL_SPECS[0].cx}
                cy={WHEEL_SPECS[0].cy - WHEEL_SPECS[0].r * WHEEL_SPECS[0].crankRatio}
                r="3.3"
                fill="#e5c185"
                stroke="#2b2117"
                strokeWidth="1.2"
              />
              <circle
                ref={(el) => {
                  frontPinRefs.current[idx] = el;
                }}
                cx={WHEEL_SPECS[1].cx}
                cy={WHEEL_SPECS[1].cy - WHEEL_SPECS[1].r * WHEEL_SPECS[1].crankRatio}
                r="4.0"
                fill="#e5c185"
                stroke="#2b2117"
                strokeWidth="1.3"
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
