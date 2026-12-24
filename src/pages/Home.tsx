import { useEffect } from 'react';
import { Footer, Nav } from '../components';
import { CUSTOMER_APP, PROVIDER_APP } from '../config';
import Radar3D from '../Radar3D';
import Shots from '../Shots';
import Simulation from '../Simulation';

const SERVICES = [
  { t: 'Hospital companion', d: 'A patient attendant for OPD visits, queues, tests and pharmacy runs at hospitals such as AIIMS, Safdarjung, Fortis and Max.', p: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M12 8v6M9 11h6" /></> },
  { t: 'Elder care at home', d: 'A caretaker for elderly parents at home: day or night help with bathing, meals, mobility and medicine reminders.', p: <><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M9 21v-6h6v6" /></> },
  { t: 'Post-surgery support', d: 'Post-surgery care at home: help with recovery routines, dressing support, mobility and rest after discharge.', p: <path d="M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10z" /> },
  { t: 'Daily companionship', d: 'A friendly elderly companion for walks, conversation, errands and company for senior citizens living alone.', p: <><circle cx="9" cy="8" r="3.5" /><circle cx="17" cy="9" r="2.5" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M16 14c3 0 6 1.8 6 5" /></> }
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
  ['Which areas do you serve?', 'We are starting in South Delhi, including Jamia Nagar, Okhla, Shaheen Bagh, Batla House, Saket and nearby neighbourhoods. If your address is outside our area, the app tells you before you book.'],
  ['Can I get an attendant for my parent at the hospital?', 'Yes. Book a hospital companion for OPD visits, admission paperwork, queues, tests and pharmacy runs. They support your parent but do not give medical treatment.'],
  ['Do you provide a caretaker for elderly parents at home?', 'Yes. Book elder care at home for daily help such as meals, mobility and medicine reminders. Medical procedures should only be done by qualified professionals.'],
  ['How much does it cost?', 'You see the hourly rate and the full price, including the platform fee, before you send a request. There are no hidden charges.']
];
const PROVIDER_STEPS = ['Create profile, services and rates', 'Upload ID, address proof and certificates', 'CareX team reviews and approves', 'Go online, accept requests, get paid weekly'];

const SERVICE_LD = SERVICES.map((s) => ({
  '@type': 'Service', name: s.t, description: s.d, serviceType: s.t,
  provider: { '@id': 'https://carexhelper.com/#org' }, areaServed: { '@type': 'AdministrativeArea', name: 'South Delhi, New Delhi' }
}));
const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    ...SERVICE_LD,
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ]
};
const AREAS = ['Jamia Nagar', 'Okhla', 'Shaheen Bagh', 'Batla House', 'Abul Fazal Enclave', 'Zakir Nagar', 'Saket', 'Lajpat Nagar', 'Kalkaji', 'Sarita Vihar', 'Nehru Place', 'Greater Kailash'];
const HOSPITALS = ['AIIMS', 'Safdarjung Hospital', 'Holy Family Hospital', 'Fortis Escorts', 'Apollo Sarita Vihar', 'Max Saket'];

export default function Home() {
  useEffect(() => { document.title = 'CareX – Verified Elder Care & Hospital Companion in Delhi'; }, []);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <Nav />
      <main>
        <section className="wrap hero">
          <div className="l">
            <span className="pill">Elder care &amp; hospital companions · South Delhi</span>
            <h1>Trusted care for your parents, when you can't be there.</h1>
            <p>Book a background-checked caregiver in Delhi for elder care at home, hospital companion visits, post-surgery support and daily companionship. Matched nearby, tracked live, paid your way.</p>
            <div className="row"><a className="btn p lg" href={CUSTOMER_APP}>Book care now</a><a className="btn lg" href="#how">See how it works</a></div>
            <div className="chips"><span>ID &amp; police-verified</span><span>OTP-secured start</span><span>Pay online or after service</span></div>
          </div>
          <div className="r">
            <Radar3D />
          </div>
        </section>

        <div className="band" id="services"><section className="wrap sec">
          <h2>Care for every need</h2><p className="sub">You only see services available near your address.</p>
          <div className="grid">{SERVICES.map((s) => (
            <div className="card" key={s.t}><svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">{s.p}</svg><h3>{s.t}</h3><p>{s.d}</p></div>))}</div>
        </section></div>

        <section className="wrap sec" id="areas">
          <h2>Elder care and hospital companions across South Delhi</h2>
          <p className="sub">We are launching in South Delhi. Check if your neighbourhood is covered, or enter your address in the app.</p>
          <h3 className="areah">Neighbourhoods we start with</h3>
          <ul className="chiplist">{AREAS.map((a) => <li key={a}>{a}</li>)}</ul>
          <h3 className="areah">Hospital visits families book help for</h3>
          <ul className="chiplist">{HOSPITALS.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="small" style={{ maxWidth: 640 }}>CareX is not affiliated with these hospitals. Names are listed only to show common places where families need an attendant.</p>
        </section>

        <section className="wrap sec" id="how">
          <h2 style={{ marginBottom: 40 }}>Booked in three steps</h2>
          <div className="grid" style={{ gap: 24 }}>{STEPS.map(([t, d], i) => <div className="step" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <div className="band" id="apps"><section className="wrap sec">
          <h2>See the apps</h2>
          <p className="sub">Install from your browser. No app store needed.</p>
          <h3 className="grp">Customer app</h3>
          <Shots label="Customer app screens" items={[
              { src: '/screens/c-login.png', caption: 'Sign in with mobile or email' },
              { src: '/screens/c-home.png', caption: 'Pick the care you need' },
              { src: '/screens/c-providers.png', caption: 'Compare nearby providers' },
              { src: '/screens/c-detail.png', caption: 'Reviews, experience and price' },
              { src: '/screens/c-pay.png', caption: 'Pay online or after service' },
              { src: '/screens/c-track.png', caption: 'Track live, start with OTP' }
            ]} />
          <div className="row" style={{ margin: '4px 0 36px' }}><a className="btn p" href={CUSTOMER_APP}>Open customer app</a></div>
          <h3 className="grp">Provider app</h3>
          <Shots label="Provider app screens" items={[
              { src: '/screens/p-login.png', caption: 'Sign in with mobile or email' },
              { src: '/screens/p-onboard.png', caption: 'Create your profile' },
              { src: '/screens/p-review.png', caption: 'Track your review status' },
              { src: '/screens/p-home.png', caption: 'Go online when ready' },
              { src: '/screens/p-offer.png', caption: 'Accept requests near you' },
              { src: '/screens/p-job.png', caption: 'Start the job with OTP' },
              { src: '/screens/p-earnings.png', caption: 'See earnings and payouts' }
            ]} />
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
