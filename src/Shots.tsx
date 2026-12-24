import { useEffect, useRef, useState } from 'react';

export interface Shot { src: string; caption: string }

// Auto-swiping carousel: advances every few seconds, pauses on hover/touch/focus or when off-screen,
// and the centred phone is emphasised. Users can still swipe/scroll manually.
export default function Shots({ items, label, interval = 3000 }: { items: Shot[]; label: string; interval?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resume = useRef<number>(0);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(i: number, smooth = true) {
    const el = box.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  }
  function onScroll() {
    const el = box.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, d = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const e = c as HTMLElement;
      const dist = Math.abs(e.offsetLeft + e.clientWidth / 2 - mid);
      if (dist < d) { d = dist; best = i; }
    });
    setActive(best);
  }
  function hold() { paused.current = true; window.clearTimeout(resume.current); }
  function release() { window.clearTimeout(resume.current); resume.current = window.setTimeout(() => { paused.current = false; }, 4000); }

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => { goTo(0, false); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!visible || reduced) return;
    const t = setInterval(() => { if (!paused.current) goTo((active + 1) % items.length); }, interval);
    return () => clearInterval(t);
  }, [visible, active, items.length, interval, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="shotwrap">
      <div className="shots2" ref={box} onScroll={onScroll} tabIndex={0} role="group" aria-roledescription="carousel" aria-label={label}
        onPointerEnter={hold} onPointerLeave={release} onPointerDown={hold} onPointerUp={release} onFocus={hold} onBlur={release}>
        {items.map((s, i) => (
          <figure key={s.src} className={'phone2' + (i === active ? ' act' : '')} aria-label={`${i + 1} of ${items.length}`}>
            <img src={s.src} alt={s.caption} width={390} height={844} loading="lazy" />
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="dots">
        {items.map((s, i) => <button key={s.src} className={i === active ? 'on' : ''} aria-label={`Show screen ${i + 1}: ${s.caption}`} aria-current={i === active} onClick={() => { hold(); goTo(i); release(); }} />)}
      </div>
    </div>
  );
}
