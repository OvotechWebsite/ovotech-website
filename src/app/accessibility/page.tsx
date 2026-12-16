import type { Metadata } from 'next';
import { NoticeShell } from '@/components/NoticeShell';

export const metadata: Metadata = {
  title: 'Accessibility Statement | OvoTech',
  description:
    'Accessibility Statement (OTN-AS-001 / Version 1.3) for OvoTech 2.0 by OVO TECH (NW) LTD.',
};

export default function AccessibilityPage() {
  return (
    <NoticeShell>
      <p className="privacy-meta">OVOTECH &middot; OTN-AS-001 / v1.3</p>
      <h1>Accessibility Statement</h1>
      <p className="privacy-subtitle">OvoTech 2.0 | OVO TECH (NW) LTD</p>

      <div className="privacy-table-wrap">
        <table className="privacy-table">
          <thead>
            <tr>
              <th>Document control</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Reference / version</strong>
              </td>
              <td>OTN-AS-001 / 1.3</td>
            </tr>
            <tr>
              <td>
                <strong>Classification</strong>
              </td>
              <td>Public on publication</td>
            </tr>
            <tr>
              <td>
                <strong>Prepared</strong>
              </td>
              <td>14 December 2026</td>
            </tr>
            <tr>
              <td>
                <strong>Revision date</strong>
              </td>
              <td>15 December 2026 (assessment scope)</td>
            </tr>
            <tr>
              <td>
                <strong>Review</strong>
              </td>
              <td>By 14 December 2027, or sooner on material change</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>1. About this statement</h2>
      <p>
        This statement applies to the OvoTech 2.0 web application (product release version 1), used by authorised
        healthcare professionals and practice staff. It does not cover third-party clinical systems or the corporate
        website itself.
      </p>

      <h2>2. Our commitment</h2>
      <p>
        We aim to make OvoTech accessible to people with disabilities and to support equitable use of the service. We
        consider accessibility in product design, development and testing, including the NHS Accessible Information
        Standard where relevant to our intended use.
      </p>

      <h2>3. Compliance status</h2>
      <p>
        Full WCAG 2.2 Level AA conformance has not yet been established. As per our internal assessment on 14 December
        2026; no serious or critical violations were reported on those components. This is a manufacturer
        self-assessment, not independent certification. Wider application testing and manual keyboard and screen
        reader checks remain outstanding. We will extend testing and address identified barriers.
      </p>
      <p>
        We welcome reports of accessibility barriers, including difficulties using assistive technologies. We will
        investigate reported issues and assess any necessary changes through our product improvement process.
      </p>

      <h2>4. Feedback and alternative formats</h2>
      <p>
        If you experience an accessibility problem, need information in an alternative format or require assistance using
        the application, contact your practice administrator or OvoTech through the following channels:
      </p>
      <p>
        <strong>Email:</strong> <a href="mailto:support@ovotech.co.uk">support@ovotech.co.uk</a>
        <br />
        <strong>Telephone:</strong> <a href="tel:+447307203842">+44 7307 203842</a>
      </p>
      <p>
        Please describe the affected page or function, the difficulty encountered and your preferred way for us to
        respond. Do not include patient-identifiable information in an accessibility enquiry. We will review your
        request and work with you and your organisation to identify an appropriate solution.
      </p>

      <h2>5. Escalation and ongoing review</h2>
      <p>
        If you are dissatisfied with our response, you may ask OvoTech to escalate your concern or contact your
        deploying healthcare organisation through its established accessibility or complaints process. We review
        accessibility following material changes and at least annually.
      </p>

      <h2>6. Preparation of this statement</h2>
      <p>
        Prepared on 14 December 2026 and revised on 15 December 2026 to reflect the scope of the internal accessibility
        assessment. Next review by 14 December 2027, or earlier following material changes or new accessibility findings.
      </p>

      <p className="privacy-doc-ref">
        Document reference: OTN-AS-001 | Version 1.3 | Revised 15 December 2026
      </p>
    </NoticeShell>
  );
}
