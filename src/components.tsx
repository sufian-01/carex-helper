import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CUSTOMER_APP, PROVIDER_APP } from './config';

export function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav"><div className="wrap">
      <Link to="/" aria-label="CareX home" onClick={close}><img src="/logo.png" alt="CareX" /></Link>
      <nav id="mainnav" className={open ? 'open' : ''} aria-label="Primary">
        <a href="/#services" onClick={close}>Services</a><a href="/#how" onClick={close}>How it works</a><a href="/#areas" onClick={close}>Areas</a>
        <a href="/#apps" onClick={close}>The apps</a><a href="/#safety" onClick={close}>Safety</a><a href="/#faq" onClick={close}>FAQ</a>
        <a className="navprov" href={PROVIDER_APP}>Become a provider</a>
      </nav>
      <div className="acts"><a className="btn provbtn" href={PROVIDER_APP}>Become a provider</a><a className="btn p" href={CUSTOMER_APP}>Book care</a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mainnav" onClick={() => setOpen((o) => !o)}><i /><i /><i /></button></div>
    </div></header>
  );
}

export function Footer() {
  return (
    <footer><div className="wrap"><span>© 2026 CareX. Not an emergency medical service.</span>
      <nav><Link to="/provider-policy">Provider policy</Link><a href="#">Privacy</a><a href="#">Terms</a></nav></div></footer>
  );
}

export function Phone({ src, caption }: { src: string; caption: string }) {
  return (
    <figure className="phone">
      <img src={src} alt={caption} width={390} height={844} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
