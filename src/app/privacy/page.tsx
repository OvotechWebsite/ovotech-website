import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Privacy and Transparency Notice | OvoTech',
  description:
    'Privacy and Transparency Notice (OTN-PTN-002 / Version 1.2) for OvoTech GP Surgeries Automation by OVO TECH (NW) LTD.',
};

const headerHtml = `<header id="top" class="hdr">
<a class="logo" href="/" aria-label="OvoTech home"><img src="/images/logo.svg" alt="OvoTech"></a>
<nav class="mainnav" aria-label="Main">
<div class="dd"><a class="ddb" href="/platform">Platform <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a>
<div class="ddm mega"><div><h6>The operating layer</h6><a href="/medical-coding"><span class="num">01</span><span><b>Medical Coding<span class="tag">Start here</span></b><small>SNOMED CT UK codes from every letter</small></span></a><a href="/platform#modules"><span class="num">02</span><span><b>Blood Test &amp; Pathology</b><small>Results read, structured and routed</small></span></a><a href="/platform#modules"><span class="num">03</span><span><b>Referral Management</b><small>Drafted, tracked and closed</small></span></a><a href="/platform#modules"><span class="num">04</span><span><b>Repeat Prescriptions</b><small>Requests processed end to end</small></span></a></div><div><h6>&nbsp;</h6><a href="/platform#modules"><span class="num">05</span><span><b>QOF Optimisation</b><small>Quality framework gaps closed</small></span></a><a href="/platform#modules"><span class="num">06</span><span><b>Discharge Summary</b><small>Letters turned into actions</small></span></a><h6 style="margin-top:14px">The intelligence layer</h6><a href="/platform#modules"><span class="num">07</span><span><b>Clinical Intelligence &amp; Analytics</b><small>Operational insight for the practice</small></span></a><a href="/platform#modules"><span class="num">08</span><span><b>Population Health Intelligence</b><small>Cohort trends for PCNs and ICBs</small></span></a></div>
<div class="side"><a href="/platform"><span><b>Platform overview</b><small>Eight modules on one clinical intelligence engine</small></span></a><a href="/integrations"><span><b>Integrations</b><small>Clinical systems, documents and interoperability</small></span></a><a href="/trust"><span><b>Trust &amp; governance</b><small>DTAC, DSPT, DCB0129/0160, ISO 27001</small></span></a></div></div></div>
<div class="dd"><a class="ddb" href="/medical-coding">Medical Coding <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="ddm cols"><div class="ddh"><b>Medical Coding</b><a href="/medical-coding">Overview &rarr;</a></div><a href="/medical-coding#how"><span><b>How it works</b><small>Six steps from letter to record</small></span></a><a href="/medical-coding#try"><span><b>Try the review screen</b><small>Accept, amend or reject yourself</small></span></a><a href="/medical-coding#walkthrough"><span><b>Product walkthrough</b><small>Six screens, inbox to record</small></span></a><a href="/medical-coding#calculator"><span><b>What could it give back?</b><small>Work out your time and cost</small></span></a><a href="/medical-coding#rules"><span><b>Your practice, your rules</b><small>Thresholds, lists and baselines</small></span></a><a href="/medical-coding#unsure"><span><b>When OvoTech isn't sure</b><small>Confidence, flags and fallbacks</small></span></a><a href="/medical-coding#before-after"><span><b>Before and after</b><small>Five hand-offs become one path</small></span></a><a href="/medical-coding#record-update"><span><b>Record update and audit</b><small>Controlled record updates, full trail</small></span></a><a href="/medical-coding#for-your-team"><span><b>Built around your people</b><small>Coder and practice admin views</small></span></a><a href="/medical-coding#patient-context"><span><b>Patient context</b><small>History beside every decision</small></span></a></div></div>
<div class="dd"><a class="ddb" href="/#for">Who it's for <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a>
<div class="ddm" style="width:340px"><a href="/?aud=0#for" data-aud="0"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.8-1.8-5.1-4.3-5.8"/></svg></span><span><b>GP partners</b><small>Clinical time back, without losing control</small></span></a><a href="/?aud=1#for" data-aud="1"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/></svg></span><span><b>Practice managers</b><small>Backlogs cleared, coding made consistent</small></span></a><a href="/?aud=2#for" data-aud="2"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5l2.8 8.3M16 7.5l-2.8 8.3M8.5 6h7"/></svg></span><span><b>PCNs and ICBs</b><small>One standard across every practice</small></span></a></div></div>
<div class="dd"><a class="ddb" href="/integrations">Integrations <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="ddm cols"><div class="ddh"><b>Integrations</b><a href="/integrations">Overview &rarr;</a></div><a href="/integrations#connections"><span><b>What we connect to</b><small>Clinical systems, documents and interoperability</small></span></a><a href="/integrations#how-integration"><span><b>How integration works</b><small>Direct, not screen-scraped</small></span></a><a href="/integrations#data"><span><b>Data in, actions out</b><small>What OvoTech reads and writes</small></span></a><a href="/integrations#onboarding"><span><b>Getting connected</b><small>From first call to first letter</small></span></a></div></div>
<div class="dd"><a class="ddb" href="/trust">Trust <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="ddm cols right"><div class="ddh"><b>Trust</b><a href="/trust">Overview &rarr;</a></div><a href="/trust#standards"><span><b>Standards</b><small>DTAC, DSPT, DCB0129/0160, ISO 27001</small></span></a><a href="/trust#controls"><span><b>Controls</b><small>How we protect patient data</small></span></a><a href="/trust#boundaries"><span><b>Boundaries</b><small>Separation, permissions, history</small></span></a><a href="/trust#checks"><span><b>Four checks</b><small>Human-gated by design</small></span></a><a href="/trust#assurance"><span><b>Assurance pack</b><small>Everything your IG lead needs</small></span></a></div></div>
<div class="dd"><a class="ddb" href="/resources">Resources <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a>
<div class="ddm" style="width:320px"><a href="/resources"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h6M8 11h6"/></svg></span><span><b>FAQs</b><small>Answers to the questions practices ask most</small></span></a><a href="/about"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><span><b>About OvoTech</b><small>Why we exist and where we're going</small></span></a></div></div>
</nav>
<div class="acts"><a class="btn p" href="/demo">Book a demo</a></div>
</header>`;

const footerHtml = `<footer style="flex-grow: 1; background: #061430; color: #B4C1D1; padding: 80px 80px 44px; display: flex; flex-direction: column; justify-content: space-between; gap: 56px">
<div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.3fr; gap: 56px">
<div style="display: flex; flex-direction: column; gap: 18px">
<a href="/" aria-label="OvoTech home" style="display: flex; align-items: center; gap: 12px; color: #FFFFFF"><img src="/images/logo.svg" alt="OvoTech" style="height: 30px; width: auto; display: block"></a>
<p style="margin: 0; font-size: 15px; line-height: 1.7; max-width: 320px">The AI operating layer for primary care. More time for care, less time on admin.</p>
<div style="display: flex; gap: 16px; align-items: center">
<a href="https://www.linkedin.com/company/ovotechh/home/?viewAsMember=true" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="LinkedIn" title="LinkedIn" style="color: #B4C1D1; display: inline-flex; align-items: center; justify-content: center; text-decoration: none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
<a href="https://www.instagram.com/ovotech.co.uk?mdxt=MW1tY29yazRscGNjbw==" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Instagram" title="Instagram" style="color: #B4C1D1; display: inline-flex; align-items: center; justify-content: center; text-decoration: none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 14px; font-size: 15px"><div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FFFFFF">Product</div><a href="/medical-coding" style="color: #B4C1D1">Medical Coding</a><a href="/platform" style="color: #B4C1D1">Platform</a><a href="/integrations" style="color: #B4C1D1">Integrations</a><a href="/trust" style="color: #B4C1D1">Trust &amp; Governance</a></div>
<div style="display: flex; flex-direction: column; gap: 14px; font-size: 15px"><div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FFFFFF">Company</div><a href="/about" style="color: #B4C1D1">About</a><a href="/resources" style="color: #B4C1D1">Resources &amp; FAQs</a><a href="/demo" style="color: #B4C1D1">Request a demo</a></div>
<div style="display: flex; flex-direction: column; gap: 14px; font-size: 15px; line-height: 1.6"><div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #FFFFFF">Contact</div><span>223-225 Stockport Road<br>Ashton-Under-Lyne, OL7 0NT</span><a href="mailto:marketing.ovotech@ovotech.co.uk" style="color: #9FE0F4">marketing.ovotech@ovotech.co.uk</a></div>
</div>
<div style="border-top: 1px solid #173059; padding-top: 28px; display: flex; justify-content: space-between; font-size: 14px">
<span>© 2026 OvoTech. An iTANZ Group product.</span>
<div style="display: flex; gap: 28px"></div>
</div>
<a href="/privacy" target="_blank" rel="noopener noreferrer" class="privacy-link">Privacy &amp; Transparency Notice</a></footer>`;

export default function PrivacyPage() {
  return (
    <div className="privacy-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div dangerouslySetInnerHTML={{ __html: headerHtml }} suppressHydrationWarning />
      <main id="main-content" tabIndex={-1}>
        <p className="privacy-meta">OVOTECH &middot; OTN-PTN-002 / v1.2</p>
        <h1>Privacy and Transparency Notice</h1>
        <p className="privacy-subtitle">OvoTech GP Surgeries Automation | OVO TECH (NW) LTD</p>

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
                <td>OTN-PTN-002 / 1.2</td>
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
                  <strong>DPO approval / effective date</strong>
                </td>
                <td>Abdullah Muttaqui, 15 December 2026; effective on publication</td>
              </tr>
              <tr>
                <td>
                  <strong>Review</strong>
                </td>
                <td>Within 12 months of publication, or sooner on material change</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>1. About this notice</h2>
        <p>
          This notice explains how OVO TECH (NW) LTD (OvoTech, we, us) uses personal data in connection with OvoTech GP
          Surgeries Automation, including what data we use, why we use it, who receives it, how long it is kept and the
          rights individuals have. We follow the UK General Data Protection Regulation (UK GDPR) and Data Protection Act
          2018, as amended.
        </p>

        <h2>2. Who we are</h2>
        <p>
          <strong>Legal entity:</strong> OVO TECH (NW) LTD
          <br />
          <strong>Company number:</strong> 14318571
          <br />
          <strong>Registered office:</strong> 223-225 Stockport Road, Ashton-Under-Lyne, Lancashire, England, OL7 0NT
          <br />
          <strong>Website:</strong> <a href="https://www.ovotech.co.uk">www.ovotech.co.uk</a>
        </p>

        <h2>3. Our role</h2>
        <p>
          For patient data, the GP practice is the data controller and OvoTech acts as its data processor. We process
          patient information on the practice’s documented instructions and in accordance with the applicable Data
          Processing Agreement (DPA).
        </p>
        <p>
          For authorised-user and business-contact information, we act as a controller where we determine the purposes
          and means of processing, for example for our own security, account administration and customer relationships.
          Where we handle such data solely on a practice’s instructions, we act as its processor. The practice’s privacy
          notice explains its processing and how to exercise rights relating to that data.
        </p>

        <h2>4. The personal data we use</h2>
        <div className="privacy-table-wrap">
          <table className="privacy-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Whose data</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Names, dates of birth, NHS numbers and relevant patient identifiers</td>
                <td>Patients</td>
                <td>GP practices, their clinical systems and clinical correspondence.</td>
              </tr>
              <tr>
                <td>
                  Clinical correspondence, medical histories, diagnoses, medications, investigation results and other
                  relevant health information (special category data)
                </td>
                <td>Patients</td>
                <td>GP practices, clinical documents and electronic patient records.</td>
              </tr>
              <tr>
                <td>Names, professional email addresses, job roles, organisation details, account information and permissions</td>
                <td>Healthcare professionals and authorised users</td>
                <td>Users directly, or practice managers and administrators during onboarding and account administration.</td>
              </tr>
              <tr>
                <td>User activity, audit logs and relevant technical information</td>
                <td>Healthcare professionals and authorised users</td>
                <td>Generated by the platform during authorised use, including login, workflow and security events.</td>
              </tr>
              <tr>
                <td>Names, business email addresses, telephone numbers and organisational details</td>
                <td>Business and customer contacts</td>
                <td>Customers, prospective customers and partners through enquiries, communications, onboarding, contracts and support.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>5. Why we use it and our lawful bases</h2>
        <p>
          For patient data, the GP practice determines the lawful basis. For NHS direct-care processing this will
          typically be Article 6(1)(e) (public task) and Article 9(2)(h) (health or social care), subject to the
          practice’s assessment and the applicable confidentiality requirements. OvoTech does not determine an independent
          lawful basis for patient data processed solely on instructions.
        </p>
        <p>
          We apply these bases to clinical document processing, extraction of relevant information, SNOMED CT
          suggestions, review workflows and patient record management.
        </p>

        <div className="privacy-table-wrap">
          <table className="privacy-table">
            <thead>
              <tr>
                <th>Purpose (where OvoTech is controller)</th>
                <th>Lawful basis and interests</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Account administration, authentication, access control, service delivery and technical support</td>
                <td>
                  Article 6(1)(f) legitimate interests: providing and administering the service and maintaining reliable,
                  secure access.
                </td>
              </tr>
              <tr>
                <td>Security, audit and accountability</td>
                <td>
                  Article 6(1)(f) legitimate interests: preventing misuse, investigating incidents and maintaining
                  accountability. Article 6(1)(c) where a specific legal obligation applies.
                </td>
              </tr>
              <tr>
                <td>Customer relationships, contract administration and service communications</td>
                <td>
                  Article 6(1)(b) where the individual is a contracting party and processing is necessary for the contract;
                  otherwise Article 6(1)(f) for managing business relationships and providing support.
                </td>
              </tr>
              <tr>
                <td>Relevant business marketing</td>
                <td>
                  Article 6(1)(f) legitimate interests in promoting our services where appropriate; Article 6(1)(a)
                  consent where required. We also comply with applicable electronic marketing rules.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          <strong>Your right to object to direct marketing:</strong> You can object at any time by using the unsubscribe
          option or contacting us using section 11. We will stop using your personal data for direct marketing.
        </p>
        <p>
          Where personal data is required by law or to enter into or perform a contract, we will explain this at
          collection and any consequences of not providing it. Without necessary account information, we may be unable to
          create or administer an account.
        </p>

        <h2>6. Artificial intelligence and automated decisions</h2>
        <p>
          OvoTech uses AI to support clinical document processing, extract relevant information and suggest SNOMED CT
          codes for human review. AI inference uses self-hosted Ollama (llama3.1:8b) on UK infrastructure controlled by
          OvoTech. Patient documents are not sent to external AI model providers. Practice data, including identifiable,
          pseudonymised, anonymised or aggregated data and derived prompts, outputs, embeddings and feedback, is not
          used to train or improve any AI model, during or after the contract.
        </p>
        <p>
          The product is not intended to independently diagnose, monitor or treat medical conditions, make autonomous
          clinical decisions or replace professional clinical judgement. Suggested clinical information and codes are
          subject to appropriate human review and approval. The product is not intended to make solely automated
          decisions with legal or similarly significant effects on individuals.
        </p>

        <h2>7. Who we share data with</h2>
        <p>
          We use suppliers for hosting, storage, email and support where necessary. Suppliers acting as processors are
          subject to appropriate data processing, confidentiality and security terms. Oracle Cloud Infrastructure (OCI)
          is the UK patient-data hosting provider. Other suppliers receive only the data necessary for their authorised
          function. A list of relevant processors is available on request. Product subprocessors must be authorised
          under the applicable DPA.
        </p>
        <p>
          Processed information is made available to the GP practice and, where applicable, its patient record system. We
          may also disclose information to regulators, law enforcement or other public authorities where legally
          required, or to professional advisers such as lawyers, auditors and insurers subject to appropriate
          confidentiality arrangements.
        </p>

        <h2>8. International data transfers</h2>
        <p>
          All product data, including patient data, workforce accounts, backups and third-party processing, is hosted
          and processed in the UK. Remote support access is UK-only. Overseas access and transfers of product data are
          not permitted under the current service arrangements. Any change would require a written contractual amendment,
          appropriate assessments and lawful safeguards before implementation.
        </p>
        <p>
          For separate corporate business-contact information that is not product data, locations and safeguards depend
          on the relevant service and supplier. Before any restricted international transfer, we must establish a lawful
          transfer mechanism, such as applicable UK adequacy regulations or appropriate contractual safeguards, and
          complete any required assessment. Information about applicable safeguards can be requested using section 11.
        </p>

        <h2>9. How long we keep data</h2>
        <p>
          Patient information is retained only as necessary to deliver the contracted service and in line with the GP
          practice’s documented instructions and agreed DPA. Unapproved or pending documents are kept only for as long as
          necessary to complete or resolve the workflow, subject to the applicable retention schedule. Approved
          documents are removed in accordance with the agreed in-service deletion schedule.
        </p>
        <p>
          At contract termination, routine processing and access cease. Patient-identifiable information, including
          clinical documents, extracted data, codes, AI inputs and outputs and identifiable audit or technical logs, is
          returned where instructed and securely deleted from active storage within 30 calendar days; protected backups
          expire within 90 calendar days. No routine patient-data retention continues beyond these deadlines. Backups are
          not available for routine use, and deletion instructions are reapplied if a backup is restored.
          Practice-specific anonymised operational statistics are used only during the contract and deleted at
          termination. Records held in the GP practice’s own clinical system are governed by the practice’s retention
          arrangements.
        </p>

        <div className="privacy-table-wrap">
          <table className="privacy-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Retention period or criteria</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>User account information</td>
                <td>
                  While active; revoke access when no longer authorised. Processor-held personal data follows controller
                  instructions and the DPA, including contract-end deletion. Separate controller-held account records may
                  be retained for up to 12 months after closure where necessary and lawful.
                </td>
              </tr>
              <tr>
                <td>Product audit and technical logs</td>
                <td>
                  Rolling 12 months during the contract. On termination, processor-held personal data is subject to the
                  DPA 30-day / 90-day backup deletion schedule; no routine post-contract patient-data retention.
                </td>
              </tr>
              <tr>
                <td>Business contact information</td>
                <td>
                  For the duration of the relationship; relevant contractual or legal records may be retained for up to
                  six years afterwards where necessary. Unneeded prospect details are deleted when no longer required.
                </td>
              </tr>
              <tr>
                <td>Marketing opt-out records</td>
                <td>Minimal information retained as necessary to honour objections and prevent further unwanted marketing.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          If binding law requires retention of processor-held data, only the legally required minimum is isolated and
          deleted when that obligation ends. Separate controller-held corporate records may be retained longer where
          necessary to comply with law or preserve evidence for legal claims. Retention of processor-held personal data
          remains subject to the controller’s instructions and applicable law.
        </p>

        <h2>10. Your rights</h2>
        <p>
          Depending on the circumstances and lawful basis, you have rights to be informed, access your personal data,
          correct inaccuracies, request erasure or restriction, object to processing, receive portable data where
          applicable, withdraw consent where relied upon, and exercise applicable safeguards in relation to significant
          solely automated decisions.
        </p>
        <p>
          You may contact us to exercise your rights. If OvoTech processes your data on behalf of a GP practice, we will
          refer your request to the practice and assist it in responding. The right to object to direct marketing
          applies at any time.
        </p>

        <h2>11. Contact us</h2>
        <p>
          For privacy questions or to exercise your rights, contact our data protection team at{' '}
          <a href="mailto:abdullah.muttaqui@ovotech.co.uk">abdullah.muttaqui@ovotech.co.uk</a>.
        </p>

        <h2>12. Complaints</h2>
        <p>
          You may raise a concern with us. You also have the right to complain to the Information Commissioner’s Office
          (ICO), the UK data protection regulator, at{' '}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint/
          </a>
          .
        </p>

        <h2>13. Publication and changes</h2>
        <p>
          This notice is made available on the official OvoTech website and through the application, including the login
          and user onboarding or registration process. Relevant website forms will link to the notice at the point of
          collection. GP practices remain responsible for providing privacy information to patients for data they
          control. OvoTech will assist practices with their transparency obligations where required.
        </p>
        <p>
          We review this notice at least annually and sooner if significant changes occur, including changes to
          processing activities or purposes, product features, AI models or integrations, suppliers or subprocessors,
          legal requirements, retention periods, lawful bases, data-sharing arrangements, or findings from audits, DPIAs
          and security or privacy assessments.
        </p>
        <p>
          Revisions will be dated and version-controlled, approved by the responsible privacy and compliance personnel,
          and published. We will communicate material changes to affected users and customers where appropriate.
        </p>

        <p className="privacy-doc-ref">
          Document reference: OTN-PTN-002 | Version 1.2 | DPO approved 15 December 2026
        </p>

        <p style={{ marginTop: '32px' }}>
          <a href="/">Return to OvoTech</a>
        </p>
      </main>
      <div dangerouslySetInnerHTML={{ __html: footerHtml }} suppressHydrationWarning />
      <Script src="/assets/v5.js" strategy="lazyOnload" />
      <Script src="/assets/ovo-chat.js" strategy="lazyOnload" />
    </div>
  );
}
