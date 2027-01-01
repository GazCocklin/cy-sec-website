// Privacy policy in the Provant layout. The legal text below is unchanged from
// the legacy src/pages/PrivacyPolicy.jsx (removed from this branch; still on main); only the page frame is new.
import React from 'react';
import Seo from './Seo';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, DISPLAY, WRAP } from './parts';
import './provant.css';

export default function ProvantPrivacyPage() {
  useProvantPage();
  return (
    <div className="pv" style={{ background: '#FFFFFF', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.55 }}>
      <Seo title="Privacy policy - Provant" description="Privacy policy for Provant Security Ltd. How we collect, use, store and protect personal data across provant.co.uk, Provant Learn and Provant GRC." path="/privacy-policy" />

      <Band id="tf-provantprivacypage">
        <div style={{ ...WRAP, position: 'relative', paddingTop: '56px', paddingBottom: '56px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>Legal</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.045em', fontSize: 'clamp(44px, 6vw, 84px)' }}>Privacy policy</h1>
          <p style={{ margin: 0, fontSize: '18px', color: '#D5DEEB' }}>Last updated: 1 January 2027</p>
        </div>
      </Band>

      <article className="pvart pvlegal" style={{ maxWidth: '760px', margin: '0 auto', padding: '64px 40px 96px', boxSizing: 'border-box' }}>


            <section>
              <p className="text-slate-600">
                This policy explains how Provant Security Ltd collects, uses and protects personal data when you visit provant.co.uk, buy our products, or use Provant Learn, Provant GRC and our other services. We are committed to handling your data lawfully, transparently and in accordance with the UK GDPR and the Data Protection Act 2018.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">1. Who we are</h2>
              <p>Provant Security Ltd (formerly Cy-Sec Awareness and Consultancy Ltd) is the data controller for personal data collected through provant.co.uk and our products.</p>
              <ul className="list-disc pl-6 mt-3 space-y-1">
                <li>Registered in England and Wales, company no. 13176798</li>
                <li>Registered office: Office 1 Izabella House, 24-26 Regent Place, Birmingham, England, B1 3NJ</li>
                <li>ICO registration number: ZC127066</li>
                <li>Contact: <a href="mailto:privacy@provant.co.uk" className="text-[#0891B2] hover:underline font-medium">privacy@provant.co.uk</a></li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">2. Data we collect</h2>
              <p>We collect personal data in the following categories:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong className="text-slate-900">Account data</strong> — name, email address, password hash, and the products you have purchased.</li>
                <li><strong className="text-slate-900">Contact data</strong> — name, email, phone number, company name and job title when you submit a contact form or engage us for consultancy.</li>
                <li><strong className="text-slate-900">Purchase data</strong> — records of your transactions. Card details are handled by Stripe and never stored on our servers.</li>
                <li><strong className="text-slate-900">Usage data</strong> — labs attempted, scores, progress and feedback within Provant Learn.</li>
                <li><strong className="text-slate-900">Technical data</strong> — IP address, browser type, device type, operating system, pages visited and timestamps.</li>
                <li><strong className="text-slate-900">Business contact data</strong> — where we contact organisations about our services, the business contact details of people who work there (name, job title, work email, employer). We collect these from public sources such as company websites, LinkedIn and Companies House, not from you directly.</li>
                <li><strong className="text-slate-900">Marketing data</strong> — your preferences in receiving marketing from us.</li>
              </ul>
              <p className="mt-3">Provant GRC is in development and not yet open. If you join its early access list, we hold the contact details you give us so we can tell you when it is available. We will update this policy before the platform opens.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">3. How we use your data and our legal basis</h2>
              <p>We process personal data only where we have a lawful basis to do so. The table below shows the main purposes and the basis we rely on for each:</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-200">
                      <th className="text-left py-2 pr-4 font-bold text-slate-900">Purpose</th>
                      <th className="text-left py-2 font-bold text-slate-900">Lawful basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-3 pr-4">Creating and managing your account; delivering the labs, subscriptions or services you have purchased</td>
                      <td className="py-3">Performance of a contract</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Processing payments via Stripe</td>
                      <td className="py-3">Performance of a contract</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Providing customer support and responding to enquiries</td>
                      <td className="py-3">Performance of a contract / legitimate interests</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Improving our products, fixing bugs, analysing usage patterns</td>
                      <td className="py-3">Legitimate interests</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Website analytics and performance monitoring</td>
                      <td className="py-3">Consent (via cookie banner)</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Contacting organisations about our consultancy, training and products, using business contact details</td>
                      <td className="py-3">Legitimate interests (you can ask us to stop at any time)</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Marketing emails about new products, labs or offers</td>
                      <td className="py-3">Consent (you can opt out at any time)</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Meeting our legal and accounting obligations</td>
                      <td className="py-3">Legal obligation</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Detecting fraud and protecting our platforms</td>
                      <td className="py-3">Legitimate interests</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">4. Who we share data with</h2>
              <p>We do not sell your personal data. We share it only with the processors and partners needed to run our business:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong className="text-slate-900">Stripe</strong> — payment processing. Stripe receives the data needed to take your payment and is an independent controller for fraud-prevention purposes.</li>
                <li><strong className="text-slate-900">Supabase</strong> — authentication and database hosting for Provant Learn and provant.co.uk.</li>
                <li><strong className="text-slate-900">Vercel</strong> — website hosting and delivery.</li>
                <li><strong className="text-slate-900">Google Analytics</strong> — anonymous website usage analytics, loaded only if you accept analytics cookies.</li>
                <li><strong className="text-slate-900">LinkedIn (Insight Tag)</strong> — measures the effectiveness of LinkedIn advertising campaigns and provides anonymised website demographics. Loaded only if you accept marketing cookies.</li>
                <li><strong className="text-slate-900">Meta (Facebook Pixel)</strong> — measures the effectiveness of Facebook and Instagram advertising campaigns and enables retargeting. Loaded only if you accept marketing cookies.</li>
                <li><strong className="text-slate-900">Anthropic (Claude)</strong> — an AI assistant we use to help run the business: handling enquiries, drafting correspondence and maintaining our systems. In doing that work it can process personal data held in our mailbox and database. We review what it drafts before anything is sent, and we do not use it to make decisions about you.</li>
                <li><strong className="text-slate-900">Email and communication providers</strong> — for sending transactional emails (purchase confirmations, password resets) and, with your consent, marketing emails.</li>
                <li><strong className="text-slate-900">Professional advisers</strong> — accountants, auditors and legal advisers, where necessary.</li>
                <li><strong className="text-slate-900">Law enforcement or regulators</strong> — where we are legally required to disclose information.</li>
              </ul>
              <p className="mt-3">All processors act under written agreements requiring them to protect your data and use it only for the purposes we instruct.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">5. International transfers</h2>
              <p>Some of our processors are based outside the UK, including in the United States (for example, Stripe, Google Analytics, LinkedIn, Meta and Anthropic). Where personal data is transferred outside the UK, we rely on UK International Data Transfer Agreements, the UK Addendum to the EU Standard Contractual Clauses, or the UK Extension to the EU–US Data Privacy Framework, as appropriate, to ensure your data receives an equivalent level of protection.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">6. How long we keep your data</h2>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong className="text-slate-900">Account and purchase records</strong> — kept for as long as your account is active, and for six years after closure to meet UK tax and accounting obligations.</li>
                <li><strong className="text-slate-900">Provant Learn progress data</strong> — kept for as long as your account exists so you can return to your training.</li>
                <li><strong className="text-slate-900">Contact form submissions</strong> — kept for up to 24 months unless they become part of an ongoing engagement.</li>
                <li><strong className="text-slate-900">Business contact data</strong> — kept while it remains relevant to contacting your organisation, and removed if you ask us to stop.</li>
                <li><strong className="text-slate-900">Marketing data</strong> — kept until you unsubscribe or ask us to delete it.</li>
                <li><strong className="text-slate-900">Website analytics</strong> — retained by Google Analytics for 14 months by default.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">7. Your rights</h2>
              <p>Under UK data protection law you have the right to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong className="text-slate-900">Be informed</strong> about how we use your personal data (that's what this policy is for).</li>
                <li><strong className="text-slate-900">Access</strong> the personal data we hold about you.</li>
                <li><strong className="text-slate-900">Rectification</strong> — ask us to correct inaccurate or incomplete data.</li>
                <li><strong className="text-slate-900">Erasure</strong> — ask us to delete your personal data in certain circumstances.</li>
                <li><strong className="text-slate-900">Restriction</strong> — ask us to pause processing while a concern is investigated.</li>
                <li><strong className="text-slate-900">Data portability</strong> — receive your data in a structured, machine-readable format.</li>
                <li><strong className="text-slate-900">Object</strong> to processing based on legitimate interests, and to object to direct marketing at any time.</li>
                <li><strong className="text-slate-900">Not be subject to solely automated decisions</strong> that produce legal or similarly significant effects on you. We do not carry out such automated decision-making.</li>
                <li><strong className="text-slate-900">Withdraw consent</strong> at any time where we rely on consent as our lawful basis.</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, email <a href="mailto:privacy@provant.co.uk" className="text-[#0891B2] hover:underline font-medium">privacy@provant.co.uk</a>. We will respond within one month.</p>
              <p className="mt-3">If you are not satisfied with how we have handled your data, you have the right to lodge a complaint with the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#0891B2] hover:underline font-medium">ico.org.uk</a> or on 0303 123 1113. We would appreciate the chance to address your concerns first, so please consider contacting us before going to the ICO.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">8. Cookies and similar technologies</h2>
              <p>Provant.co.uk uses cookies for the following purposes:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong className="text-slate-900">Strictly necessary</strong> — required for the site to work, including authentication and shopping basket state. These are always on.</li>
                <li><strong className="text-slate-900">Analytics</strong> — Google Analytics (G-LRMVJPVBMZ) helps us understand how visitors use the site. The Google tag loads with analytics and advertising storage switched off, and sets analytics cookies only if you accept via the consent banner. Until you accept, it can send Google limited signals that a page was viewed, without cookies.</li>
                <li><strong className="text-slate-900">Site measurement</strong> — Vercel Web Analytics counts page views and a small set of actions (adding to the basket, starting checkout, sending an enquiry, opening Provant Learn). It uses no cookies, does not identify you, and does not follow you to other sites, so it runs on every visit. We also keep a daily count of arrivals by the site or campaign they came from. It uses no cookies and records nothing about you or your device.</li>
                <li><strong className="text-slate-900">Marketing</strong> — Google Ads conversion measurement, the LinkedIn Insight Tag and the Meta (Facebook) Pixel help us measure advertising effectiveness and reach relevant audiences. Google Ads cookies are set, and the LinkedIn and Meta scripts are loaded, only if you accept via the consent banner.</li>
              </ul>
              <p className="mt-3">You can change your choice at any time with the Cookie settings link at the foot of every page, or by clearing cookies in your browser. If you withdraw an earlier acceptance, we remove the analytics and marketing cookies this site set.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">9. Data security</h2>
              <p>We use technical and organisational measures to protect your personal data, including TLS encryption for data in transit, encrypted storage, access controls, role-based permissions, and the principle of least privilege for our own team. Passwords are never stored in plain text. Despite our best efforts no system is 100% secure, and we cannot guarantee absolute security. If a breach affects your personal data and is likely to result in a high risk to your rights, we will notify you and the ICO in accordance with our legal obligations.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">10. Children</h2>
              <p>Our services are not directed at children. You must be 18 or older to create an account or purchase our products. If we become aware that we have collected personal data from a child without appropriate consent, we will delete it.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">11. Changes to this policy</h2>
              <p>We may update this policy to reflect changes to our services, the law or our practices. The "last updated" date at the top shows when the current version took effect. For material changes that affect how we use your data, we will notify you by email or a prominent notice on the site.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">12. Contact us</h2>
              <p>Questions, concerns or requests about privacy? Email <a href="mailto:privacy@provant.co.uk" className="text-[#0891B2] hover:underline font-medium">privacy@provant.co.uk</a>, or write to us at the registered office above.</p>
            </section>
      </article>

      <ProvantFooter />
    </div>
  );
}
