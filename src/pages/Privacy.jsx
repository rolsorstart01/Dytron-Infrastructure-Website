import React from 'react';
import { Link } from 'react-router-dom';
import './Legal.css';

const LAST_UPDATED = '24 Dec 2026';

const Privacy = () => {
  return (
    <div className="legal-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title tracking-tight text-center">PRIVACY POLICY</h1>
          <p className="page-subtitle text-center tracking-widest">HOW WE HANDLE YOUR INFORMATION</p>
        </div>
      </section>

      <section className="section legal-section">
        <div className="container legal-body">
          <p className="legal-draft" role="note">
            Draft for review — not legal advice. Last updated: {LAST_UPDATED}.
          </p>

          <p>
            This website is operated by [Business legal name] (“Dytron Infrastructure”, “we”, “us”). This policy
            explains what personal data we handle when you visit dytroninfra.com or contact us, and the rights you
            have under India's Digital Personal Data Protection Act, 2023 (DPDP Act) and, where they apply, the
            GDPR and CCPA.
          </p>

          <h2>1. Information we collect</h2>
          <ul>
            <li>
              <strong>When you browse:</strong> our hosting provider automatically receives technical data such as
              your IP address, browser type, device type and the pages you request. We use this only to deliver and
              secure the website.
            </li>
            <li>
              <strong>When you contact us</strong> by phone, email or WhatsApp: your name, contact details and the
              content of your message. We use this to respond to enquiries, prepare quotations and carry out
              contracts.
            </li>
          </ul>
          <p>This website has no user accounts, no online forms and no advertising or analytics trackers.</p>

          <h2>2. Cookies</h2>
          <p>
            This website does not set cookies for analytics, advertising or tracking. Only strictly necessary
            technical data is used to serve the pages, so no cookie consent banner is required. If we add analytics
            in future, we will update this policy and ask for your consent first where the law requires it.
          </p>

          <h2>3. Service providers (sub-processors)</h2>
          <ul>
            <li><strong>Vercel Inc.</strong> — website hosting and delivery.</li>
            <li><strong>Google LLC</strong> — Google Fonts (your browser loads fonts from Google's servers) and email services.</li>
            <li><strong>Meta Platforms (WhatsApp)</strong> — if you choose to message us on WhatsApp.</li>
          </ul>
          <p>
            These providers may process data outside India. We rely on their contractual and legal safeguards for
            such transfers.
          </p>

          <h2>4. Why we use your data (legal basis)</h2>
          <p>
            We process the information you send us because you chose to contact us (consent and legitimate use under
            the DPDP Act), to take steps before or under a contract, and to meet legal obligations such as tax and
            accounting records.
          </p>

          <h2>5. How long we keep it</h2>
          <p>
            Enquiries that do not lead to a contract are kept for up to [retention period, e.g. 12 months]. Contract
            and billing records are kept for as long as the law requires (generally 8 years under Indian tax law).
            Server logs are kept by our hosting provider for a short period under its own policy.
          </p>

          <h2>6. Your rights</h2>
          <p>You can ask us to:</p>
          <ul>
            <li>tell you what personal data we hold about you and how we use it (access);</li>
            <li>correct or update inaccurate data (correction);</li>
            <li>delete your data where we no longer need to keep it (erasure);</li>
            <li>withdraw consent you have given, at any time, without affecting earlier processing;</li>
            <li>nominate another person to exercise these rights on your behalf if you die or become incapacitated.</li>
          </ul>
          <p>
            California residents may also request disclosure of the categories of data collected and may opt out of
            any “sale” or “sharing” of personal information — we do not sell or share personal information.
          </p>

          <h2>7. Children</h2>
          <p>
            This website is meant for businesses and adults. We do not knowingly collect personal data from anyone
            under 18 without verifiable consent from a parent or guardian, as the DPDP Act requires.
          </p>

          <h2>8. Grievance officer and contact</h2>
          <p>
            For any privacy request or complaint, contact our Grievance Officer: [Grievance officer name],
            [Business legal name], [Registered address], email [Contact email].
            We aim to respond within 30 days. If you are not satisfied with our response, you may complain to the
            Data Protection Board of India.
          </p>

          <h2>9. Changes</h2>
          <p>We may update this policy. The date at the top shows when it last changed.</p>

          <p>See also our <Link to="/terms">Terms of Use</Link>.</p>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
