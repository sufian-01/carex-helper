import { useEffect } from 'react';
import { Footer, Nav } from '../components';

export default function Policy() {
  useEffect(() => { document.title = 'Provider policy | CareX'; window.scrollTo(0, 0); }, []);
  return (
    <>
      <Nav />
      <main className="doc">
        <h1>Provider policy</h1>
        <p className="small">Draft. Have this reviewed by legal counsel before launch.</p>
        <h2>1. Verification</h2>
        <p>You must submit a valid government ID, address proof and a clear photo. Certificates and experience details are reviewed by the CareX team. You may not accept requests until approved. We may request more information or run a background check, and you consent to this by applying.</p>
        <h2>2. Conduct</h2>
        <ul><li>Treat every customer and family member with dignity and patience.</li><li>Arrive on time. Repeated no-shows or late cancellations can lead to suspension.</li><li>Start service only with the customer's OTP.</li><li>Do not share customer details or take photos without consent.</li></ul>
        <h2>3. Payments</h2>
        <ul><li>Online bookings are paid out weekly after the platform commission.</li><li>For pay-after-service bookings you collect payment and the commission is deducted from your wallet or next payout.</li><li>Do not ask customers to pay outside the app for bookings made through CareX.</li></ul>
        <h2>4. Ratings and review</h2>
        <p>If your rating stays below 3.5 stars, or we receive a serious complaint, we may review, pause or remove your account.</p>
        <h2>5. Safety</h2>
        <p>Use the in-app SOS button if you or a customer is unsafe. Do not give medical treatment beyond your training.</p>
      </main>
      <Footer />
    </>
  );
}
