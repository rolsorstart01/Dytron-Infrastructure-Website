import React from 'react';
import { Link } from 'react-router-dom';
import './Legal.css';

const LAST_UPDATED = '24 Dec 2026';

const Terms = () => {
  return (
    <div className="legal-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title tracking-tight text-center">TERMS OF USE</h1>
          <p className="page-subtitle text-center tracking-widest">USING THIS WEBSITE</p>
        </div>
      </section>

      <section className="section legal-section">
        <div className="container legal-body">
          <p className="legal-draft" role="note">
            Draft for review — not legal advice. Last updated: {LAST_UPDATED}.
          </p>

          <p>
            These terms govern your use of dytroninfra.com, operated by [Business legal name] (“we”, “us”). By using
            this website you agree to them. If you do not agree, please do not use the website.
          </p>

          <h2>1. Information only</h2>
          <p>
            The content on this website, including project descriptions, figures and images, is for general
            information about our company. It is not an offer, quotation or contract. Any work we carry out is
            governed solely by a separate written agreement.
          </p>

          <h2>2. Intellectual property</h2>
          <p>
            The Dytron name, logo, text, photographs and design of this website belong to us or our licensors. You
            may view and share pages for personal or business reference, but you may not copy, modify or reuse the
            content commercially without our written permission.
          </p>

          <h2>3. Acceptable use</h2>
          <p>
            You agree not to misuse the website, including by attempting to gain unauthorised access, interfering
            with its operation, or using automated tools to copy its content in bulk.
          </p>

          <h2>4. Third-party links</h2>
          <p>
            The website links to third-party services such as WhatsApp and email providers. We are not responsible
            for their content or practices.
          </p>

          <h2>5. No warranty and limitation of liability</h2>
          <p>
            We try to keep the website accurate and available, but it is provided “as is” without warranties of any
            kind. To the extent permitted by law, we are not liable for any loss arising from your use of, or
            reliance on, the website.
          </p>

          <h2>6. Privacy</h2>
          <p>
            Our <Link to="/privacy">Privacy Policy</Link> explains how we handle personal data.
          </p>

          <h2>7. Governing law</h2>
          <p>
            These terms are governed by the laws of India. Courts at [City, e.g. Kolkata] have exclusive
            jurisdiction.
          </p>

          <h2>8. Contact</h2>
          <p>
            Questions about these terms: [Contact email], [Business legal name],
            [Registered address].
          </p>
        </div>
      </section>
    </div>
  );
};

export default Terms;
