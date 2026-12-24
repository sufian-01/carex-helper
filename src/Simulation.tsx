import { useEffect, useRef, useState } from 'react';

const STEP_MS = 4200;
const STEPS = [
  { t: 'Pick a service', d: 'Choose the care you need.' },
  { t: 'Set your location', d: 'Live location or a typed address.' },
  { t: 'Nearby providers are alerted', d: 'The nearest verified providers get the request at once.' },
  { t: 'A provider accepts', d: 'First to accept gets the booking.' },
  { t: 'Confirm and pay', d: 'Pay online, or choose pay after service.' },
  { t: 'Track and start with OTP', d: 'Watch them arrive. Share the code to begin.' },
  { t: 'Done. Rate the visit', d: 'Reviews keep quality high for everyone.' }
];

function useReducedMotion() {
  const [r, setR] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    const f = () => setR(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return r;
}

function useCountdown(active: boolean, from: number, to: number, ms: number) {
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!active) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (n: number) => {
      const p = Math.min((n - t0) / ms, 1);
      setV(Math.round(from + (to - from) * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, from, to, ms]);
  return v;
}

function Tap({ children, press }: { children: string; press?: boolean }) {
  return <div className={'sbtn' + (press ? ' press' : '')}>{children}</div>;
}

function CustomerScene({ step, reduced }: { step: number; reduced: boolean }) {
  const eta = useCountdown(step === 5 && !reduced, 8, 2, STEP_MS - 600);
  if (step === 0) return (<div className="stg"><b className="sh">What care do you need?</b>
    {['Hospital companion', 'Elder care at home', 'Post-surgery support', 'Daily companionship'].map((s, i) => <div key={s} className={'sc' + (i === 0 ? ' pick' : '')}>{s}</div>)}</div>);
  if (step === 1) return (<div className="stg"><b className="sh">Where do you need care?</b><div className="smap"><i className="drop" /></div><div className="sc pick">Flat 4B, Jamia Nagar</div><Tap press>Confirm location</Tap></div>);
  if (step === 2) return (<div className="stg"><b className="sh">Alerting providers near you</b><div className="sradar"><i /><i /><i /><u style={{ left: '70%', top: '26%' }} /><u style={{ left: '22%', top: '60%', animationDelay: '1.2s' }} /><u style={{ left: '58%', top: '74%', animationDelay: '1.8s' }} /></div><span className="small">3 verified providers within 3 km</span></div>);
  if (step === 3) return (<div className="stg"><span className="spill">Accepted</span><b className="sh">Aisha Khan is on it</b><div className="sc prov"><i className="av">AK</i><div><b>Aisha Khan</b><br /><span className="small">4.9 ★ · 6 yrs · 1.2 km</span></div></div></div>);
  if (step === 4) return (<div className="stg"><b className="sh">Confirm your booking</b><div className="sc pick">Pay online · ₹1,080</div><div className="sc">Pay after service · ₹100 now</div><Tap press>Pay and confirm</Tap><span className="tick ok2">Payment received</span></div>);
  if (step === 5) return (<div className="stg"><span className="spill">Aisha is {eta} min away</span><div className="smap"><i className="road" /><i className="mv" /><i className="pin" /></div><div className="sc" style={{ textAlign: 'center' }}><span className="small">Share this code to start</span><br /><b className="otp">4827</b></div></div>);
  return (<div className="stg"><span className="spill">Completed</span><b className="sh">How was Aisha?</b><div className="stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ animationDelay: `${0.3 + i * 0.25}s` }}>★</span>)}</div><Tap>Submit rating</Tap></div>);
}

function ProviderScene({ step, reduced }: { step: number; reduced: boolean }) {
  const earned = useCountdown(step === 6 && !reduced, 0, 840, 1800);
  if (step < 2) return (<div className="stg"><span className="spill">Online</span><b className="sh">Waiting for requests</b><div className="sc"><span className="small">Today</span><br /><b>₹0</b></div><div className="sc dim">Listening near Jamia Nagar…</div></div>);
  if (step === 2) return (<div className="stg"><span className="small" style={{ color: 'var(--pri-h)', fontWeight: 700 }}>NEW REQUEST</span>
    <div className="ringwrap"><svg viewBox="0 0 44 44" width="56" height="56" aria-hidden="true"><circle cx="22" cy="22" r="19" className="rb" /><circle cx="22" cy="22" r="19" className="rf" /></svg><b>0:45</b></div>
    <b className="sh">Hospital companion</b><div className="sc">1.2 km · 3 hours<br /><span className="small">You'll earn</span> <b style={{ color: 'var(--ok)' }}>₹840</b></div><Tap>Accept request</Tap></div>);
  if (step === 3) return (<div className="stg"><span className="spill">You got the booking</span><b className="sh">Waiting for payment</b><div className="sc prov"><i className="av">PS</i><div><b>Priya Singh</b><br /><span className="small">Jamia Nagar · 3 hrs</span></div></div><Tap press>Accepted</Tap></div>);
  if (step === 4) return (<div className="stg"><span className="spill">Confirmed</span><b className="sh">Payment received</b><div className="checkc" aria-hidden="true"><svg viewBox="0 0 52 52" width="72" height="72"><circle cx="26" cy="26" r="23" /><path d="M15 27l8 8 15-17" /></svg></div><div className="sc dim">Head to the customer</div></div>);
  if (step === 5) return (<div className="stg"><b className="sh">Enter customer's code</b><div className="otpbox">{['4', '8', '2', '7'].map((d, i) => <span key={i} style={{ animationDelay: `${0.5 + i * 0.5}s` }}>{d}</span>)}</div><Tap press>Start service</Tap><div className="sc dim">Navigation on · 1.2 km</div></div>);
  return (<div className="stg"><span className="spill">Completed</span><b className="sh">You earned</b><b className="earn">₹{reduced ? 840 : earned}</b><div className="sc dim">Paid out weekly to your bank</div></div>);
}

function Phone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="pcol">
      <div className="plabel">{label}</div>
      <div className="simphone2"><i className="notch" /><div className="scene2">{children}</div></div>
    </div>
  );
}

export default function Simulation() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [wantPlay, setWantPlay] = useState(true);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const playing = wantPlay && inView && !reduced;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step]);

  const packet = step === 2 ? 'to-provider' : step === 3 ? 'to-customer' : '';

  return (
    <div className="sim2" ref={root}>
      <div className="simctl">
        <ol className="stepl">
          {STEPS.map((s, i) => (
            <li key={s.t}>
              <button className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)}>
                <span>{i < step ? '✓' : i + 1}</span>
                <div><b>{s.t}</b>{i === step && <div className="small">{s.d}</div>}</div>
                {i === step && <i key={step + String(playing)} className={'prog' + (playing ? ' run' : '')} />}
              </button>
            </li>
          ))}
        </ol>
        <button className="btn" onClick={() => setWantPlay((p) => !p)} aria-pressed={playing}>
          {playing ? 'Pause' : reduced ? 'Animations reduced · use the steps' : 'Play'}
        </button>
      </div>
      <div className="stage" role="img" aria-label={`Simulation of a booking, step ${step + 1} of ${STEPS.length}: ${STEPS[step].t}. Customer phone and provider phone shown side by side.`}>
        <div className="glow" aria-hidden="true" />
        <Phone label="Customer"><div className="scene" key={'c' + step}><CustomerScene step={step} reduced={reduced} /></div></Phone>
        <div className={'link ' + packet} aria-hidden="true"><i /></div>
        <Phone label="Provider"><div className="scene" key={'p' + step}><ProviderScene step={step} reduced={reduced} /></div></Phone>
      </div>
    </div>
  );
}
