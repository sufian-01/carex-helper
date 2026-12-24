import { PointerEvent, useRef } from 'react';

// Pure CSS 3D scene (no WebGL): a tilted radar floor, rising provider pins, and a floating status card.
// Pointer movement tilts the whole scene (desktop only); everything is static under prefers-reduced-motion.
const PINS = [
  { x: 112, y: -62, km: '1.2 km', hero: true },
  { x: -96, y: 58, km: '2.1 km' },
  { x: 40, y: 108, km: '2.8 km' },
  { x: -34, y: -112, km: '3.0 km' }
];

export default function Radar3D() {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current?.style.setProperty('--ty', `${px * 16}deg`);
    ref.current?.style.setProperty('--tx', `${-py * 12}deg`);
  }
  function leave() {
    ref.current?.style.setProperty('--ty', '0deg');
    ref.current?.style.setProperty('--tx', '0deg');
  }

  return (
    <div className="r3d" onPointerMove={move} onPointerLeave={leave} role="img"
      aria-label="3D radar: nearby verified providers are alerted and the nearest one accepts your request">
      <div className="world" ref={ref}>
        <div className="floor">
          <div className="disc" />
          <div className="sweep" />
          <div className="c">
            <i className="wave" /><i className="wave" /><i className="wave" />
            {/* route from the hero provider to you, with a dot travelling along it */}
            <i className="route" />
            <i className="rider" />
            {PINS.map((p, i) => (
              <div key={i} className={'pin3' + (p.hero ? ' hero' : '')} style={{ left: p.x, top: p.y, animationDelay: `${0.4 + i * 0.35}s` }}>
                <span className="stem" /><span className="head" /><span className="tag">{p.km}</span>
              </div>
            ))}
            <div className="me3"><span className="beam" /><span className="core" /></div>
          </div>
        </div>
        <div className="fcard3">
          <div className="av">AK</div>
          <div className="ftxt">
            <div className="t1"><b>Alerting 4 providers</b><span className="small">Verified · within 3 km</span></div>
            <div className="t2"><b>Aisha accepted your request</b><span className="small">4.9 rating · 6 yrs experience · 1.2 km away</span></div>
          </div>
        </div>
        <div className="chip3 c1">ID verified</div>
        <div className="chip3 c2">Live tracking</div>
      </div>
    </div>
  );
}
