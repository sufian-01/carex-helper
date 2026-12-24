import { Link } from 'react-router-dom';
import { CUSTOMER_APP, PROVIDER_APP } from './config';

export function Nav() {
  return (
    <header className="nav"><div className="wrap">
      <Link to="/" aria-label="CareX home"><img src="/logo.png" alt="CareX" /></Link>
      <nav aria-label="Primary"><a href="/#services">Services</a><a href="/#how">How it works</a><a href="/#apps">The apps</a><a href="/#safety">Safety</a><a href="/#providers">For providers</a></nav>
      <div className="acts"><a className="btn" href={PROVIDER_APP}>Become a provider</a><a className="btn p" href={CUSTOMER_APP}>Book care</a></div>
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
