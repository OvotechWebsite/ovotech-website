import type { Metadata } from 'next';
import { NoticeShell } from '@/components/NoticeShell';

export const metadata: Metadata = {
  title: 'Privacy and Transparency Notice | OvoTech',
  description:
    'Privacy and Transparency Notice (OTN-PTN-002 / Version 1.2) for OvoTech GP Surgeries Automation by OVO TECH (NW) LTD.',
};

export default function PrivacyPage() {
  return (
    <NoticeShell>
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
    </NoticeShell>
  );
}
