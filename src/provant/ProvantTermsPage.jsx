// Terms of service in the Provant layout. The legal text below is unchanged from
// the legacy src/pages/TermsOfService.jsx (removed from this branch; still on main); only the page frame is new.
import React from 'react';
import Seo from './Seo';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, DISPLAY, WRAP } from './parts';
import './provant.css';

export default function ProvantTermsPage() {
  useProvantPage();
  return (
    <div className="pv" style={{ background: '#FFFFFF', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.55 }}>
      <Seo title="Terms of service - Provant" description="Terms of service for Provant Security Ltd, covering Provant Learn lab purchases, Provant GRC subscriptions, and use of the provant.co.uk website." path="/terms-of-service" />

      <Band id="tf-provanttermspage">
        <div style={{ ...WRAP, position: 'relative', paddingTop: '56px', paddingBottom: '56px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>Legal</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.045em', fontSize: 'clamp(44px, 6vw, 84px)' }}>Terms of service</h1>
          <p style={{ margin: 0, fontSize: '18px', color: '#D5DEEB' }}>Last updated: 1 January 2027</p>
        </div>
      </Band>

      <article className="pvart pvlegal" style={{ maxWidth: '760px', margin: '0 auto', padding: '64px 40px 96px', boxSizing: 'border-box' }}>


            <section>
              <p className="text-slate-600">
                These terms form a binding agreement between you and Provant Security Ltd (formerly Cy-Sec Awareness and Consultancy Ltd), a company registered in England and Wales (company no. 13176798, registered office Office 1 Izabella House, 24-26 Regent Place, Birmingham, England, B1 3NJ) trading as Provant ("Provant", "we", "us", "our"). By accessing provant.co.uk or purchasing any of our products or services, you agree to these terms. If you do not agree, do not use the site or buy our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">1. What we provide</h2>
              <p>Provant operates several connected products and services:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong className="text-slate-900">Provant Learn</strong> — CompTIA exam preparation platform, sold as one-off lab packs, Exam Engines and bundles through provant.co.uk/store. Purchases grant perpetual, account-tied access to what you buy.</li>
                <li><strong className="text-slate-900">Provant GRC</strong> — governance, risk and compliance (GRC) platform. It is in development and not yet on sale; joining the early access list places you under no obligation. When it is released it will be sold on a recurring subscription basis, under terms shown at the time.</li>
                <li><strong className="text-slate-900">vCISO and consultancy</strong> — cybersecurity advisory and virtual CISO services delivered under separate statement of work.</li>
                <li><strong className="text-slate-900">Training services</strong> — instructor-led, self-study and hybrid CompTIA and CertNexus courses.</li>
              </ul>
              <p className="mt-3">We may add, change, or discontinue features over time. We will give reasonable notice of material changes affecting paid services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">2. Eligibility and accounts</h2>
              <p>You must be at least 18 years old, or the age of majority in your jurisdiction, to buy our services. You are responsible for the accuracy of the information you provide, for keeping your account credentials secure, and for all activity under your account. Notify us immediately at support@provant.co.uk if you suspect unauthorised access.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">3. Provant Learn purchases</h2>
              <p>Lab packs, Exam Engines and bundles are one-off digital purchases, not subscriptions. When you buy one:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Access is delivered immediately to the Provant Learn account linked to the email address used at checkout.</li>
                <li>The licence is personal, non-transferable, and granted for your individual exam preparation only. You may not share your account, resell access, or provide the content to third parties.</li>
                <li>Access is perpetual in the sense that we do not time-limit it at point of sale. We may retire or replace individual labs and questions as exam objectives change; where content is retired we will aim to provide a comparable replacement. An Exam Engine covers the exam version named at the point of sale.</li>
                <li>Free taster labs are provided "as is" for evaluation purposes and may be withdrawn at any time.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">4. Pricing, payment and VAT</h2>
              <p>Prices are shown in pounds sterling (GBP). Payments are processed by Stripe; we do not store or handle card details directly. Where VAT applies, it is included in the displayed price or shown separately at checkout. Subscription services (vCISO retainers, and Provant GRC once it is released) renew automatically on the stated cadence until cancelled in accordance with the service's cancellation terms or the applicable statement of work.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">5. Consumer rights and refunds</h2>
              <p>If you are a consumer based in the UK or EU, you normally have 14 days from purchase to cancel a distance contract for digital content under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013.</p>
              <p className="mt-3">Because Provant Learn lab packs, Exam Engines and bundles are digital content delivered immediately on purchase, by completing checkout and starting any lab or exam session in what you bought you:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>expressly consent to immediate performance, and</li>
                <li>acknowledge that you lose your 14-day right of withdrawal once performance begins.</li>
              </ul>
              <p className="mt-3">If you have made a purchase but not yet started any lab or exam session in it, contact support@provant.co.uk within 14 days and we will refund it. For a bundle, starting any part of it counts as starting the bundle. Nothing in these terms affects your statutory rights under the Consumer Rights Act 2015 where the digital content supplied is faulty, not as described, or not fit for purpose.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">6. Acceptable use</h2>
              <p>You agree not to misuse our services. In particular, you must not:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>probe, scan or test the security of any system or network without authorisation (this restriction does not apply inside Provant Learn's authorised lab environments, which are built for exactly this purpose);</li>
                <li>attempt to breach, bypass or interfere with authentication, rate limits, or any other security control;</li>
                <li>access non-public areas of our infrastructure, other users' accounts, or our source code;</li>
                <li>scrape, copy, mirror, republish or create derivative works from our lab content, PBQ questions, or training materials;</li>
                <li>use automated tools, bots, or AI systems to extract content from our platforms;</li>
                <li>use the services to build a competing product.</li>
              </ul>
              <p className="mt-3">We may suspend or terminate accounts that breach this clause without refund.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">7. Intellectual property</h2>
              <p>All content on provant.co.uk, within Provant Learn, Provant GRC and our training materials — including labs, PBQ banks, simulations, the simulated consoles and tools inside the labs (such as the firewall, SIEM, endpoint detection, network monitoring and packet analysis consoles), written explanations, screenshots, logos and branding — is owned by Provant or our licensors and protected by UK and international copyright and trademark law. Your purchase grants a licence to use the content for your own learning; it does not transfer any ownership.</p>
              <p className="mt-3">CompTIA, Network+, Security+, CySA+ and related marks are trademarks of CompTIA, Inc. Provant Security Ltd is an authorised CompTIA training partner under its former name, Cy-Sec Awareness and Consultancy Ltd. Provant Learn's practice labs, questions and simulations are independently developed by Provant; they are not official CompTIA exam content and are not endorsed or sponsored by CompTIA.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">8. No exam guarantee</h2>
              <p>Provant Learn is designed to help you prepare for CompTIA performance-based questions and exam objectives. We do not guarantee that using Provant Learn will result in you passing any certification exam. Exam success depends on your own study, practice, and performance on the day.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">9. Service availability</h2>
              <p>We aim to keep our services available and working correctly, but we do not promise uninterrupted availability. Planned maintenance, third-party outages, and events outside our reasonable control may cause downtime. Where we offer a formal service level commitment for Provant GRC or vCISO engagements it will be set out in the relevant order or statement of work.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">10. Termination</h2>
              <p>You may stop using our services at any time. We may suspend or terminate your access if you breach these terms, misuse the service, or fail to pay amounts due. On termination for cause, any lab packs, subscriptions or other paid services end immediately and no refund is due. Clauses that by their nature should survive termination — including intellectual property, limitation of liability, and governing law — will continue to apply.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">11. Limitation of liability</h2>
              <p>Nothing in these terms limits or excludes our liability for death or personal injury caused by negligence, fraud, or any other liability that cannot lawfully be limited.</p>
              <p className="mt-3">Subject to that, to the fullest extent permitted by law:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>we are not liable for indirect, special, or consequential loss, or for loss of profit, revenue, data, goodwill, or anticipated savings;</li>
                <li>our total aggregate liability to you arising out of or in connection with your use of any Provant Learn product is limited to the amount you paid for that product in the twelve months before the claim arose;</li>
                <li>for Provant GRC and consultancy engagements, liability is governed by the limits set out in the applicable order or statement of work.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">12. Privacy and data protection</h2>
              <p>Our handling of personal data is described in our <a href="/privacy-policy" className="text-[#0891B2] hover:underline font-medium">Privacy Policy</a>. We process data in accordance with the UK GDPR and Data Protection Act 2018.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">13. Changes to these terms</h2>
              <p>We may update these terms to reflect changes to our services, the law, or our business. The "last updated" date at the top of this page shows when the current version took effect. For material changes affecting paid services we will give at least 30 days' notice by email or via the site. Continued use of the services after the effective date of a change means you accept the updated terms.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">14. Governing law and jurisdiction</h2>
              <p>These terms, and any dispute or claim arising out of or in connection with them, are governed by the laws of England and Wales. The courts of England and Wales have exclusive jurisdiction, except that if you are a consumer resident elsewhere in the UK you may also bring proceedings in the courts of your home jurisdiction.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">15. General</h2>
              <p>If any clause in these terms is found to be unenforceable, the rest of the terms will remain in effect. Our failure to enforce a right is not a waiver of that right. These terms are the entire agreement between you and us in relation to the services, and supersede any earlier agreement on the same subject matter.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">16. Contact us</h2>
              <p>Questions about these terms? Email us at <a href="mailto:support@provant.co.uk" className="text-[#0891B2] hover:underline font-medium">support@provant.co.uk</a>.</p>
            </section>
      </article>

      <ProvantFooter />
    </div>
  );
}
