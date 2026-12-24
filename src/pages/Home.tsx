import { Footer, Nav, Phone } from '../components';
import { CUSTOMER_APP, PROVIDER_APP } from '../config';
import Simulation from '../Simulation';

const SERVICES = [
  { t: 'Hospital companion', d: 'Escort, queues, tests and pharmacy runs at AIIMS, Fortis and more.', p: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M12 8v6M9 11h6" /></> },
  { t: 'Elder care at home', d: 'Day or night attendants for bathing, meals, mobility and medicines.', p: <><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M9 21v-6h6v6" /></> },
  { t: 'Post-surgery support', d: 'Trained helpers for recovery, dressing, physio routines and rest.', p: <path d="M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10z" /> },
  { t: 'Daily companionship', d: 'Walks, conversation, errands and company for parents living alone.', p: <><circle cx="9" cy="8" r="3.5" /><circle cx="17" cy="9" r="2.5" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M16 14c3 0 6 1.8 6 5" /></> }
];
const STEPS = [
  ['Share your location', "Use live location or type an address. We show who's available around it."],
  ['Choose and request', 'Compare reviews, experience and price, then send your request. The nearest providers are alerted instantly.'],
  ['Confirm and track', 'Once a provider accepts, pay online or after service. Track them live and share an OTP to start.']
];
const SAFETY = [
  ['Document review', 'Govt ID, address and credentials checked manually.'],
  ['OTP-secured start', 'Service begins only when you share your code.'],
  ['Live tracking', 'See your provider arrive on the map.'],
  ['SOS and support', 'One tap to reach our team during any booking.']
];
const FAQ = [
  ['How are providers verified?', 'Every provider submits a government ID, address proof and a photo. Our team reviews each application by hand before they can accept any request. Background checks follow.'],
  ['What if nobody accepts my request?', "We alert the nearest verified providers at once. If none accepts in time, you're told right away and can pick another provider or try again. You're not charged."],
  ['Can I pay after the service?', 'Yes. Choose pay after service and pay a small amount now to lock the booking. You pay the rest directly to your provider.'],
  ['How do I know my provider is who they say?', 'You see their photo, reviews and experience before booking. When they arrive, service starts only after you share your one-time code.'],
  ['What if something goes wrong?', 'Use the SOS button during any booking to alert the CareX team. You can also cancel before service starts.'],
  ['Which areas do you serve?', "We are starting in South Delhi. If your address is outside our area, the app tells you before you book."]
];
const PROVIDER_STEPS = ['Create profile, services and rates', 'Upload ID, address proof and certificates', 'CareX team reviews and approves', 'Go online, accept requests, get paid weekly'];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="wrap hero">
          <div className="l">
            <span className="pill">Verified care companions · New Delhi</span>
            <h1>Trusted care for your parents, when you can't be there.</h1>
            <p>Book a background-checked companion for hospital visits, elder care and daily support. Matched nearby, tracked live, paid your way.</p>
            <div className="row"><a className="btn p lg" href={CUSTOMER_APP}>Book care now</a><a className="btn lg" href="#how">See how it works</a></div>
            <div className="chips"><span>ID &amp; police-verified</span><span>OTP-secured start</span><span>Pay online or after service</span></div>
          </div>
          <div className="r">
            <div className="radar" role="img" aria-label="Radar showing nearby providers being alerted">
              <div className="c"><div className="ring" /><div className="ring" /><div className="ring" /><div className="me" />
                <div className="dot" style={{ left: 70, top: -80 }} /><div className="dot" style={{ left: -90, top: 50 }} /><div className="dot" style={{ left: 40, top: 90 }} /></div>
              <div className="card"><div className="av">AK</div><div><b>Aisha accepted your request</b><div className="small">4.9 rating · 6 yrs experience · 1.2 km away</div></div></div>
            </div>
          </div>
        </section>

        <div className="band" id="services"><section className="wrap sec">
          <h2>Care for every need</h2><p className="sub">You only see services available near your address.</p>
          <div className="grid">{SERVICES.map((s) => (
            <div className="card" key={s.t}><svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">{s.p}</svg><h3>{s.t}</h3><p>{s.d}</p></div>))}</div>
        </section></div>

        <section className="wrap sec" id="how">
          <h2 style={{ marginBottom: 40 }}>Booked in three steps</h2>
          <div className="grid" style={{ gap: 24 }}>{STEPS.map(([t, d], i) => <div className="step" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <div className="band" id="apps"><section className="wrap sec">
          <h2>See the apps</h2>
          <p className="sub">Install from your browser. No app store needed.</p>
          <h3 className="grp">Customer app</h3>
          <div className="shots" tabIndex={0} aria-label="Customer app screens">
            <Phone src="/screens/c-login.png" caption="Sign in with mobile or email" />
            <Phone src="/screens/c-home.png" caption="Pick the care you need" />
            <Phone src="/screens/c-providers.png" caption="Compare nearby providers" />
            <Phone src="/screens/c-detail.png" caption="Reviews, experience and price" />
            <Phone src="/screens/c-pay.png" caption="Pay online or after service" />
            <Phone src="/screens/c-track.png" caption="Track live, start with OTP" />
          </div>
          <div className="row" style={{ margin: '4px 0 36px' }}><a className="btn p" href={CUSTOMER_APP}>Open customer app</a></div>
          <h3 className="grp">Provider app</h3>
          <div className="shots" tabIndex={0} aria-label="Provider app screens">
            <Phone src="/screens/p-login.png" caption="Sign in with mobile or email" />
            <Phone src="/screens/p-onboard.png" caption="Create your profile" />
            <Phone src="/screens/p-review.png" caption="Track your review status" />
            <Phone src="/screens/p-home.png" caption="Go online when ready" />
            <Phone src="/screens/p-offer.png" caption="Accept requests near you" />
            <Phone src="/screens/p-job.png" caption="Start the job with OTP" />
            <Phone src="/screens/p-earnings.png" caption="See earnings and payouts" />
          </div>
          <div className="row" style={{ marginTop: 4 }}><a className="btn p" href={PROVIDER_APP}>Open provider app</a></div>
        </section></div>

        <section className="wrap sec" id="simulation">
          <h2>Watch a booking happen</h2>
          <p className="sub">A live simulation of one booking, seen from both phones. Tap a step to jump to it.</p>
          <Simulation />
        </section>

        <div className="band" id="safety"><section className="wrap sec split">
          <div><h2>Trust is the product</h2><p className="sub" style={{ margin: 0, color: 'var(--tx2)' }}>Every provider is reviewed by our team before they can accept a single request.</p></div>
          <div className="g2">{SAFETY.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}</div>
        </section></div>

        <section className="wrap sec" id="faq" style={{ maxWidth: 820 }}>
          <h2 style={{ marginBottom: 24 }}>Questions families ask</h2>
          {FAQ.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>

        <div className="band" id="providers"><section className="wrap sec split">
          <div><h2>Caregiver? Earn on your own terms.</h2><p className="sub" style={{ color: 'var(--tx2)' }}>Register, submit your documents, and our team reviews you. Once approved, go online and receive requests near you.</p>
            <div className="row"><a className="btn p lg" href={PROVIDER_APP}>Become a provider</a><a className="btn lg" href="/provider-policy">Read provider policy</a></div></div>
          <div className="list">{PROVIDER_STEPS.map((t, i) => <div key={t}><b>0{i + 1}</b><span>{t}</span></div>)}</div>
        </section></div>

        <section className="wrap sec"><div className="cta">
          <h2>Care your family can rely on</h2><p>Open the CareX app on your phone. No store download needed.</p>
          <div className="row"><a className="btn p lg" href={CUSTOMER_APP}>Open customer app</a><a className="btn lg" href={PROVIDER_APP}>Open provider app</a></div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
