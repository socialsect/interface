import { PrivatePolicyLayout } from "@/components/private/PrivatePolicyLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/private/data-protection-policy/",
  title: "Data Protection Policy | Interface Clinic Private",
  description:
    "Learn how Interface Clinic protects private patient data in line with UK GDPR and confidentiality standards.",
});

export default function PrivateDataProtectionPolicyPage() {
  return (
    <PrivatePolicyLayout title="Private Patient Data Protection Policy">
      <section className="space-y-4">
        <h2 className="text-[26px] font-bold text-black">
          Data Protection Policy
        </h2>
        <h3 className="text-[22px] font-semibold text-black">Background</h3>
        <p>
          This practice&rsquo;s primary purpose is to provide the best care
          possible for you. In order to do this we need to collect, store and
          share information about you.
        </p>
        <p>
          This privacy notice is designed to explain what happens to any
          personal data that you give us or any information concerning you that
          is collected by other organisations, for instance, if you attend an
          Accident and Emergency department. This includes how your data is held
          and/or processed by us.
        </p>
        <p>This notice includes:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Who we are and how we use your information</li>
          <li>The kinds of information we hold and process</li>
          <li>
            The legal grounds for processing your personal data, including when
            it is shared with others
          </li>
          <li>What to do if your personal information changes</li>
          <li>
            The length of time that your information is stored and retained by
            us
          </li>
          <li>
            Information about your rights under the 2018 Data Protection Act
            incorporating the General Data Protection Regulations (GDPR)
          </li>
          <li>
            Information about our Data Protection Officer and Caldicott Guardian
            and how to contact them
          </li>
        </ul>
        <p>
          Under the 2018 Data Protection Act, the practice is known as the Data
          Controller. As such we are responsible for keeping your data up to
          date and accurate, as well as storing it and sharing it securely. If
          you have a question or a problem, please contact the Practice Manager
          in the first instance. The Act stipulates also that public sector
          organisations should provide access to an independent Data Protection
          Officer and their contact details are provided in the summary below.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          The information we hold on you
        </h2>
        <p>
          Our practice keeps data on you relating to who you are, where you
          live, contact details, what you do, possibly your habits, your
          problems and diagnoses, the reasons you seek help, your appointments,
          if you have a carer, where you are seen and when you are seen, who by,
          referrals to specialists, tests carried out here and in other places,
          investigations and scans, treatments and outcomes of treatments, your
          treatment history, the observations and opinions of other health care
          workers within the NHS as well as comments and aide memoires
          reasonably made by healthcare professionals in this practice who are
          appropriately involved in your health care. All of this data helps us
          in providing you with the best possible care.
        </p>
        <p>
          All health related data is seen as &lsquo;special category&rsquo; or
          &lsquo;sensitive data&rsquo; under the 2018 Data Protection Act which
          means that it is shared and processed with particular care. This
          applies to your data whether it is in electronic formats or on paper.
        </p>
        <p>
          When registering for NHS care, all patients who receive NHS care are
          registered on a national database, the database is held by NHS
          Digital, a national organisation which has legal responsibilities to
          collect NHS data.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Why we hold and process your data
        </h2>
        <p>
          We hold and process your data in order to provide you with direct
          care. Anonymised and pseudonymised patient data, in other words data
          that cannot be used to identify you is also used to:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Improve the quality and standard of care that we and other
            organisations provide
          </li>
          <li>Researching and developing new treatments</li>
          <li>Preventative treatment of illness and disease</li>
          <li>Monitoring standards of patient safety</li>
          <li>Planning future services.</li>
        </ul>
        <p>
          Further details are provided below. You also have a choice over
          whether you wish to use your confidential data – i.e. data that CAN be
          traced back to you for these purposes. If you are content with this
          then you do not need to do anything. If you are not sure or wish to
          opt out, please see section on Opting-Out of Research and Planning
          below.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Who we share information with.
        </h2>
        <p>
          As Interface Specialist Care Ltd, we cannot provide all your treatment
          ourselves, so we need to delegate this responsibility to others such
          as GPs or hospitals.
        </p>
        <p>
          If your care requires treatment outside the practice, we will exchange
          with those providing such care and treatment whatever information may
          be necessary to provide you with safe, high quality care. The practice
          also delivers services and treatment to our patients as part of, and
          in association with local primary care networks and beyond.
        </p>
        <p>
          The sharing of data, within the practice and with those others outside
          the practice is assumed and is allowed by law (including the Data
          Protection Act 2018); however, we will gladly discuss this with you in
          more detail if you would like to know more.
        </p>
        <p>
          We have an overriding responsibility to do what is in your best
          interests under the 2018 Data Protection Act &lsquo;in performance of
          a public task&rsquo; (see legal bases in the summary below). The
          Practice team (clinicians, administration and reception staff) only
          access the information they need to allow them to perform their
          function and fulfil their roles. The summary also contains details of
          your rights in relation to your data under the Act and how to exercise
          them.
        </p>
        <p>
          Interface Specialist Care Ltd does NOT share your data with insurance
          companies, except by your specific instruction or consent.
        </p>
        <p>Your data is NOT shared for any marketing purpose.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Communication with Patients
        </h2>
        <p>
          Interface Specialist Care Ltd will use your contact details in order
          to inform you of progress in your treatment or to work with you in
          managing your health. Because we can communicate and get data to you
          more quickly and more securely, we prefer to use email and text
          messaging services. Please ensure that we have your current email
          address and mobile telephone so that we can do this. If you would
          prefer us NOT to communicate with you in these ways, please let us
          know.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Safeguarding and the Caldicott Guardian
        </h2>
        <p>
          Interface Specialist Care Ltd is dedicated to safeguarding all its
          patients, including children and vulnerable adults. This means that
          information will be shared by the practice in their best interests.
          Such decisions are the ultimate responsibility of the practice&rsquo;s
          Caldicott Guardian. The Caldicott Guardian is the senior person –
          always a doctor and often a partner within a practice – responsible
          for protecting the confidentiality of people&rsquo;s health and care
          information. The duty to share data for the benefit of individuals is
          as important as the duty to protect patient confidentiality and
          actions taken as a result of safeguarding concerns will override data
          protection.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Risk Stratification
        </h2>
        <p>
          Electronic tools of prediction, based upon algorithms and artificial
          intelligence are used within the NHS to determine a patient&rsquo;s
          future risks and treatment needs. Wherever we can, we want to prevent
          admissions to A&amp;E and secondary care which would be otherwise
          necessary. Such preventative care may, for instance, use these tools
          to determine the risk and consequence of a future fall in an elderly
          patient. However, under the 2018 Data Protection Act, you do have the
          right to opt out of having your data processed in such automated ways.
          If you wish to opt out of this, please contact the practice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Research and Planning
        </h2>
        <p>
          Interface Specialist Care Ltd takes part in research that uses
          anonymised or pseudonymised data. This means that patient data cannot
          be traced back to individuals and is therefore no longer personal data
          under the 2018 Data Protection Act.
        </p>
        <p>
          Anonymised or pseudonymised patient data held by the practice may also
          be used to evaluate present services that provide direct care or to
          plan future ones within the practice or across the local area.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Opting-out from Research and Planning (The National Data Opt-out)
        </h2>
        <p>
          You can opt-out from having your confidential data (i.e. data that can
          identify you) being used for purposes beyond direct care, such as
          research and planning. To do this you need to access{" "}
          <a
            href="https://www.nhs.uk/your-nhs-data-matters"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#771D39] underline"
          >
            www.nhs.uk/your-nhs-data-matters
          </a>{" "}
          on-line and read the information and follow the instructions if you
          wish to opt out. This opt-out is recorded against your NHS number on
          the NHS &lsquo;spine&rsquo;.
        </p>
        <p>
          There are some situations where the opt-out will not apply. These
          include:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Situations where data is needed in the &ldquo;public interest&rdquo;,
            e.g. in cases of epidemic where communicable diseases need to be
            diagnosed and the spread of their infection prevented or controlled;
          </li>
          <li>
            To manage risks of infection from food or water supplies or the
            environment.
          </li>
        </ul>
        <p>
          You can find out more about how your patient information is used at{" "}
          <a
            href="https://www.hra.nhs.uk/information-about-patients/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#771D39] underline break-all"
          >
            https://www.hra.nhs.uk/information-about-patients/
          </a>{" "}
          and{" "}
          <a
            href="https://understandingpatientdata.org.uk/what-you-need-know"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#771D39] underline break-all"
          >
            understandingpatientdata.org.uk/what-you-need-know
          </a>
          . Please note that you can change your choice at any time.
        </p>
        <p>
          All health and care organisations have until 2020 to put systems and
          processes in place to be compliant with the provisions of the national
          opt-out and apply your choice to your data. This practice is currently
          compliant with the national data opt-out policy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          How is your information stored?
        </h2>
        <p>
          Interface Specialist Care Ltd stores the main patient record via a
          contracted data processor in the cloud. The contracted processor for
          Interface Specialist Care Ltd is Amazon Web Services.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          How long is the information retained?
        </h2>
        <p>
          The medical record is retained at the patient&rsquo;s practice for the
          lifetime of the patient, after which it is sent to Primary Care
          Services England (PCSE). If you move to another practice your records
          will be transferred to that practice.
        </p>
      </section>

      <section className="space-y-4 pt-2">
        <h2 className="text-[24px] font-bold text-black">Summary</h2>
        <div className="border border-black/15 rounded-[8px] overflow-hidden divide-y divide-black/15">
          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Data Controller
            </div>
            <div className="p-4">Interface Specialist Care Ltd</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Data Protection Officer
            </div>
            <div className="p-4">Dr Manu Mehra</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Purpose of Processing your personal information
            </div>
            <div className="p-4 space-y-2.5">
              <p>
                Direct Care delivered to the individual alone, much of which is
                provided in the surgery.
              </p>
              <p>
                After a patient agrees to a referral for direct care elsewhere,
                such as a referral to a specialist in a hospital, necessary and
                relevant information about the patient, their circumstances and
                their problem will need to be shared with the other healthcare
                workers, such as specialists, therapists, technicians etc.
              </p>
              <p>
                The information that is shared is to enable the other healthcare
                and social care professionals to provide the most appropriate
                advice, investigations, treatments, therapies and/or care.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Lawful Basis for Processing your personal information
            </div>
            <div className="p-4 space-y-2.5">
              <p>
                The processing of personal data in the delivery of direct care
                and for providers&rsquo; administrative purposes in this surgery
                and in support of direct care elsewhere is supported under the
                following Article 6 and 9 conditions of the GDPR:
              </p>
              <p>
                Article 6(1)(e) &lsquo;…necessary for the performance of a task
                carried out in the public interest or in the exercise of
                official authority…&rsquo;.
              </p>
              <p>
                Article 9(2)(h) &lsquo;necessary for the purposes of
                preventative or occupational medicine for the assessment of the
                working capacity of the employee, medical diagnosis, the
                provision of health or social care or treatment or the
                management of health or social care systems and services…&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Recipient or categories of recipients of your personal data
            </div>
            <div className="p-4 space-y-2.5">
              <p>
                The data will be shared with health and care professionals and
                support staff in this surgery and at hospitals, diagnostic and
                treatment centres who contribute to your personal care.
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>GPs</li>
                <li>Hospitals</li>
                <li>Primary Care Network</li>
                <li>Clinical Commissioning Groups</li>
                <li>Private Sector Providers</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Your right to object
            </div>
            <div className="p-4 space-y-2.5">
              <p>
                You have the right to object to some or all the information
                being processed, which is detailed under Article 21.
              </p>
              <p>
                Please contact the practice who is the Data Controller in the
                first instance or the Data Protection Officer.
              </p>
              <p>
                You should be aware that this is a right to raise an objection,
                that is not the same as having an absolute right to have your
                wishes granted in every circumstance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Your right to access and correction
            </div>
            <div className="p-4 space-y-2.5">
              <p>
                You have the right to access your data and to have any
                inaccuracies corrected.
              </p>
              <p>
                There is no right to have accurate medical records deleted
                except when ordered by a court of Law.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              How long do we hold your personal data for?
            </div>
            <div className="p-4 space-y-2">
              <p>
                We retain your personal data in line with both national guidance
                and law, which can be found here:
              </p>
              <a
                href="https://digital.nhs.uk/article/1202/Records-Management-Code-of-Practice-for-Health-and-Social-Care-2016"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#771D39] underline break-all"
              >
                https://digital.nhs.uk/article/1202/Records-Management-Code-of-Practice-for-Health-and-Social-Care-2016
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[32%_68%]">
            <div className="bg-[#F8F4F5] p-4 font-semibold text-black">
              Your right to complain
            </div>
            <div className="p-4 space-y-2.5">
              <p>
                If you have a question or wish to complain about the use of your
                data, you should approach the Practice Manager – Mrs Deepti
                Mehra (
                <a
                  href="mailto:d.mehra@nhs.net"
                  className="text-[#771D39] underline font-medium"
                >
                  d.mehra@nhs.net
                </a>
                ) or Dr Manu Mehra (
                <a
                  href="mailto:manu.mehra@nhs.net?subject=Data%20Protection%20Complaint"
                  className="text-[#771D39] underline font-medium"
                >
                  manu.mehra@nhs.net
                </a>
                ).
              </p>
              <p>
                The use of personal data is overseen by the Information
                Commissioner&rsquo;s Office, often known as the ICO.
              </p>
              <p>
                If you wish to complain or raise a concern with the ICO, they
                can be contacted via their website:{" "}
                <a
                  href="https://ico.org.uk/global/contact-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#771D39] underline break-all"
                >
                  https://ico.org.uk/global/contact-us/
                </a>
              </p>
              <p>Or you can also call their helpline:</p>
              <p>
                Tel:{" "}
                <a href="tel:03031231113" className="text-[#771D39] underline">
                  0303 123 1113
                </a>{" "}
                (local rate) /{" "}
                <a href="tel:01625545745" className="text-[#771D39] underline">
                  01625 545 745
                </a>{" "}
                (national rate)
              </p>
              <p>
                Or you can write to them at The ICO, Wycliffe House, Water Ln,
                Wilmslow SK9 5AF.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PrivatePolicyLayout>
  );
}
