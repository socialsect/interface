import { PrivatePolicyLayout } from "@/components/private/PrivatePolicyLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/private/duty-of-candour-policy/",
  title: "Duty of Candour | Interface Clinic Private",
  description:
    "Interface Clinic’s Duty of Candour policy explains transparency and communication in private patient care.",
});

const DOCUMENT_DETAILS = [
  { key: "Classification:", value: "Internal" },
  { key: "Author and Role:", value: "Dr Manu Mehra" },
  { key: "Organisation:", value: "Interface Specialist Care Ltd" },
  { key: "Document Reference:", value: "Clinical" },
  { key: "Current Version Number:", value: "1.0" },
  { key: "Current Document Approved By:", value: "MM" },
  { key: "Date Approved:", value: "15/10/2024" },
  { key: "Review Date:", value: "15/10/2025" },
];

const REVISION_HISTORY = [
  {
    version: "1.0",
    date: "15/10/2019",
    createdBy: "Mrs Deepti Mehra",
    approvedBy: "Dr Manu Mehra",
  },
  {
    version: "1.1",
    date: "15/10/2020",
    createdBy: "Mrs Deepti Mehra",
    approvedBy: "Dr Manu Mehra",
  },
  {
    version: "1.2",
    date: "15/10/2021",
    createdBy: "Mrs Deepti Mehra",
    approvedBy: "Dr Manu Mehra",
  },
  {
    version: "1.4",
    date: "15/10/2024",
    createdBy: "Mrs Deepti Mehra",
    approvedBy: "Dr Manu Mehra",
  },
];

const KLOE_ROWS = [
  {
    question: "Is it Safe?",
    kloe: "S2",
    prompt:
      "Are people who use services told when they are affected by something that goes wrong, given an apology and informed of any actions taken as a result?",
  },
  {
    question: "Is it Well Led?",
    kloe: "W3",
    prompt: "Does the culture encourage candour, openness and honesty?",
  },
];

const TIMEFRAME_ROWS = [
  {
    requirement: [
      "Patient or their family/carer informed that incident has occurred (moderate harm, severe harm or death).",
    ],
    timeframe: ["Maximum 10 working days from incident being reported."],
  },
  {
    requirement: [
      "A verbal notification of incident (preferably face-to-face where possible) unless patient or their family/carer decline notification or cannot be contacted in person.",
      "A sincere expression of apology must be provided verbally as part of this notification.",
    ],
    timeframe: ["Maximum 10 working days from incident being reported."],
  },
  {
    requirement: [
      "Offer of written notification made. This must include a written sincere apology.",
    ],
    timeframe: [
      "Maximum 10 working days from incident being reported.",
      "A record of this offer and apology must be made (regardless if it has been accepted or not).",
    ],
  },
  {
    requirement: [
      "Step-by-step explanation of the facts (in plain English) must be offered.",
    ],
    timeframe: [
      "As soon as practicable.",
      "This can be an initial view, pending investigation, and stated as such to the receiver of the explanation.",
    ],
  },
  {
    requirement: ["Maintain full written documentation of any meetings."],
    timeframe: [
      "No timeframe.",
      "If meetings are offered but declined this must be recorded.",
    ],
  },
  {
    requirement: [
      "Any new information that has arisen (whether during or after investigation) must be offered.",
    ],
    timeframe: ["As soon as practicable."],
  },
  {
    requirement: [
      "Step-by-step explanation of the facts (in plain English) must be offered.",
    ],
    timeframe: [
      "Within 10 working days of report being signed off as complete and closed.",
    ],
  },
  {
    requirement: [
      "Copies of any information shared with the patient to the commissioner, upon request.",
    ],
    timeframe: ["As necessary."],
  },
];

export default function PrivateDutyOfCandourPolicyPage() {
  return (
    <PrivatePolicyLayout title="Duty of Candour for Private Patients">
      <section className="space-y-4">
        <h2 className="text-[26px] font-bold text-black">
          Duty of Candour Policy
        </h2>
        <h3 className="text-[20px] font-semibold text-black">
          Document Control
        </h3>
        <h3 className="text-[20px] font-semibold text-black">
          A. Confidentiality Notice
        </h3>
        <p>
          This document and the information contained therein is the property of
          Interface Specialist Care Ltd.
        </p>
        <p>
          This document contains information that is privileged, confidential or
          otherwise protected from disclosure. It must not be used by, or its
          contents reproduced or otherwise copied or disclosed without the prior
          consent in writing from Interface Specialist Care Ltd.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          B. Document Details
        </h2>
        <div className="border border-black/15 rounded-[8px] overflow-hidden divide-y divide-black/15">
          {DOCUMENT_DETAILS.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-1 sm:grid-cols-[40%_60%]"
            >
              <div className="bg-[#F8F4F5] p-3.5 font-semibold text-black">
                {row.key}
              </div>
              <div className="p-3.5">{row.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          C. Document Revision and Approval History
        </h2>
        <div className="overflow-x-auto border border-black/15 rounded-[8px]">
          <table className="w-full text-left border-collapse text-[12.5px] sm:text-[15px]">
            <thead>
              <tr className="bg-[#F8F4F5] border-b border-black/15">
                <th className="p-2 sm:p-3.5 font-semibold">Version</th>
                <th className="p-2 sm:p-3.5 font-semibold">Date</th>
                <th className="p-2 sm:p-3.5 font-semibold">Created By</th>
                <th className="p-2 sm:p-3.5 font-semibold">Approved By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/15">
              {REVISION_HISTORY.map((row) => (
                <tr key={row.version}>
                  <td className="p-2 sm:p-3.5">{row.version}</td>
                  <td className="p-2 sm:p-3.5 whitespace-nowrap">{row.date}</td>
                  <td className="p-2 sm:p-3.5">{row.createdBy}</td>
                  <td className="p-2 sm:p-3.5">{row.approvedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Extract from the NHS Constitution for England 2009
        </h2>
        <blockquote className="border-l-4 border-[#771D39] pl-4 italic text-black/90">
          &ldquo;…When mistakes happen to acknowledge them, apologise, explain
          what went wrong and put things right quickly and effectively&rdquo;
        </blockquote>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Extract from CQC Regulation 20: Duty of Candour
        </h2>
        <blockquote className="border-l-4 border-[#771D39] pl-4 italic text-black/90">
          &ldquo;The aim of this regulation is to ensure that health service
          bodies are open and transparent with the &lsquo;relevant person&rsquo;
          (as defined in the regulation) when certain incidents occur in
          relation to the care and treatment provided to people who use services
          in the carrying on of a regulated activity.&rdquo;
        </blockquote>
        <p>
          The Duty of Candour has been introduced as a direct result of the
          Francis Inquiry Report into the Mid Staffordshire NHS Foundation
          Trust, which recommended that a statutory &ldquo;duty of
          candour&rdquo; be imposed on all healthcare providers, which defined
          &ldquo;Openness&rdquo;, &ldquo;Transparency&rdquo; and
          &ldquo;Candour&rdquo;:
        </p>
        <p>
          <strong>Openness</strong> – enabling concerns and complaints to be
          raised freely without fear and questions asked to be answered.
        </p>
        <p>
          <strong>Transparency</strong> – allowing information about the truth
          about performance and outcomes to be shared with staff, patients, the
          public and regulators.
        </p>
        <p>
          <strong>Candour</strong> – any patient harmed by the provision of a
          healthcare service is informed of the fact and an appropriate remedy
          offered, regardless of whether a complaint has been made or a question
          asked about it.
        </p>
        <p>
          The intention is that there is a culture of openness and truthfulness
          to improving the safety of patients, staff and visitors to the
          Practice, as well as raising the quality of healthcare systems. If
          patients or employees have suffered harm as a result of using their
          services, a Practice should be able to confidently investigate, assess
          and if necessary apologise for and explain what has happened.
        </p>
        <p>
          It is also intended to improve the levels of care, responsibility and
          communication between healthcare organisations and patients and/or
          their carers, staff and visitors and makes sure that openness, honesty
          and timeliness underpin responses to such incidents.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">Being Open</h2>
        <p>
          A culture of &ldquo;being open&rdquo; should be fundamental in a
          Practice&rsquo;s relationships with (and between) patients, the
          public, Practice Staff and other healthcare organisations.
        </p>
        <p>
          The Duty of Candour is the contractual requirement to ensure that the
          Being Open process is followed when an incident that affects patient
          safety results in moderate or severe harm, or death.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          What is a Patient Safety Incident?
        </h2>
        <p>
          The National Patient Safety Agency defines a Patient Safety Incident
          as:
        </p>
        <p className="italic">
          &ldquo;Any unintended or unexpected incident, which could have or did
          lead to harm for one or more patients receiving NHS care&rdquo;.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          &ldquo;Being open&rdquo; and &ldquo;Duty of Candour&rdquo;
        </h2>
        <p>Practices must:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Acknowledge, apologise and explain when things go wrong;</li>
          <li>
            Carry out investigations into incidents affecting Patient Safety;
          </li>
          <li>
            Provide support for those involved in the incident (patients and
            staff) to cope with the physical and emotional impact;
          </li>
          <li>
            Reassuring patients, families and carers that lessons learned will
            prevent any patient safety incidents happening in future.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold text-black">
          Definition of &ldquo;Levels of Harm&rdquo;
        </h2>
        <div className="space-y-3">
          <div>
            <h3 className="text-[18px] font-semibold text-black">No Harm</h3>
            <p>
              Impact prevented – any incident that had the potential to cause
              harm but was prevented and resulted in no harm to staff or
              patients.
            </p>
            <p>
              Impact not prevented – any incident that has occurred, but
              resulted in no harm to people receiving care.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-black">Low</h3>
            <p>
              An incident that required extra observation or minor treatment and
              caused minimal harm, to one or more persons receiving care.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-black">Moderate</h3>
            <p>
              An incident that resulted in a moderate increase in treatment
              (e.g. increase in length of hospital stay by 4-15 days) and which
              caused significant but not permanent harm, to one or more persons
              receiving NHS-funded care.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-black">Severe</h3>
            <p>
              An incident that appears to have resulted in permanent harm to one
              or more persons receiving care.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-black">Death</h3>
            <p>
              An incident that directly resulted in the death of one or more
              persons receiving care.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          A &ldquo;Sincere Apology&rdquo;
        </h2>
        <p>
          The Francis Report indicated the importance of affected parties
          receiving a sincere apology for the impact that any incident can have
          on the patient, their families, next of kin and their carers,
          especially in incidents that cause severe harm or the loss of life. A
          meaningful apology for the incident or the circumstances that have led
          to the incident is an important part of coping with the effect that it
          has caused, and means that the Practice has taken these events (major
          or minor) seriously.
        </p>
        <p>
          However, the Duty of Candour also states that an apology does not
          constitute an admission of liability. Patients and relatives will
          request detailed explanations of what led to the incident(s) occurring
          (and their adverse outcomes), and an apology and acknowledgement of
          the impact it has on them helps to understand that there are lessons
          that the Practice can learn to ensure this does not happen again in
          the future.
        </p>
        <p>To meet the requirements of CQC Regulation 20, a Practice must:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Act in an open and transparent way with relevant persons in relation
            to care and treatment provided to people who use services in
            carrying on a regulated activity.
          </li>
          <li>
            Tell the relevant person (in person) as soon as reasonably
            practicable after becoming aware that a safety incident has
            occurred, and provide support to them in relation to the incident,
            including when giving the notification.
          </li>
          <li>
            Provide an account of the incident, which, to the best of the
            Practice&rsquo;s knowledge, is true of all the facts the Practice
            knows about the incident as at the date of the notification.
          </li>
          <li>
            Advise the relevant person what further enquiries the Practice
            believes are appropriate.
          </li>
          <li>Offer an apology.</li>
          <li>
            Follow up by providing the same information in writing, and any
            update on the investigations.
          </li>
          <li>
            Keep a written record of all communication with the relevant person.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold text-black">
          CQC Key Lines of Enquiry relevant to Being Open and Duty of Candour
        </h2>
        <div className="overflow-x-auto border border-black/15 rounded-[8px]">
          <table className="w-full text-left border-collapse text-[15px]">
            <thead>
              <tr className="bg-[#F8F4F5] border-b border-black/15">
                <th className="p-3.5 font-semibold w-[22%]">Key Question</th>
                <th className="p-3.5 font-semibold w-[12%]">KLOE</th>
                <th className="p-3.5 font-semibold">Prompt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/15">
              {KLOE_ROWS.map((row) => (
                <tr key={row.kloe}>
                  <td className="p-3.5 font-medium">{row.question}</td>
                  <td className="p-3.5 font-medium">{row.kloe}</td>
                  <td className="p-3.5">{row.prompt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          CQC Inspections will report on &ldquo;Duty of Candour&rdquo; under the
          Key Question of Safety – if the care provided does not reflect the
          required characteristics of &ldquo;Good&rdquo; (as defined in the CQC
          Provider Handbook), then inspections are recommended to assess whether
          the service &ldquo;Requires Improvement&rdquo; or
          &ldquo;Inadequate&rdquo;, and whether there has been a breach of the
          regulation.
        </p>
        <p>
          As this is an issue that affects patient safety, any information
          received from a member of the public or Practice staff relating to
          Duty of Candour will be investigated in line with the CQC&rsquo;s
          Safeguarding and Whistleblowing protocols where relevant.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Recognising an Incident
        </h2>
        <p>
          The relevance of the Duty of Candour begins with an acknowledgement
          that as the result of a safety incident, a patient has suffered
          moderate or major harm, or has died.
        </p>
        <p>As soon as an incident has occurred or been identified:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Clinical care must be administered to prevent further harm.</li>
          <li>
            If any additional treatment is necessary, it should happen as soon
            as reasonably practicable after discussing with the patient (or
            carer if the patient is unable to participate in discussion) and
            with the appropriate consent.
          </li>
        </ul>
        <p>
          Moderate / severe incidents, or any incidents that result in the death
          of a patient, must be reported to the patient or next of kin (with the
          appropriate consent) within a maximum of 10 working days from the
          incident being reported.
        </p>
        <p>
          The initial notification of the incident must be verbal (face to face
          where possible), unless the patient/carer/family cannot be contacted
          or decline notification.
        </p>
        <p>
          An explanation and a sincere expression of apology must be provided
          verbally and recorded. At the time of the incident, an initial apology
          and explanation must be given.
        </p>
        <p>
          The Patient/Carer must be offered a written notification of the
          incident along with a sincere apology.
        </p>
        <p>
          A step-by-step explanation of the incident must be offered as soon as
          it is practicably possible, even if this is an initial view pending
          investigation of the incident.
        </p>
        <p>
          The Practice must maintain full written documentation of any letters,
          discussions, and meetings during this investigation, including the
          response from any of the patients/carers. If any meetings or
          interviews are offered and declined, then there must be a record of
          this.
        </p>
        <p>
          Once the investigation has been completed and a final report has been
          made, the results should be shared with patient/relatives/carers
          within 10 working days.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Summary of CQC Regulation 20: Duty of Candour
        </h2>
        <p>
          When a notifiable safety incident has occurred, the relevant person
          must be informed as soon as reasonably practicable after the incident
          has been identified, up to a maximum of 10 working days (as per the
          NHS Standard Contract).
        </p>
        <p>
          All staff must have responsibility to adhere to that
          organisation&rsquo;s policies and procedures around duty of candour,
          regardless of their level of seniority or whether they are permanent,
          temporary/casual members of staff.
        </p>
        <p>
          The &lsquo;Being Open Framework&rsquo; provides guidance on how to
          ensure good communication with the patient, their families and carers.
        </p>
        <p>
          Regulation 20 defines what constitutes a notifiable safety incident.
          It includes incidents that could result in, or appear to have resulted
          in, the death of the person using the service or severe harm, moderate
          harm, or prolonged psychological harm.
        </p>
        <p>
          Where the degree of harm is not yet clear, the relevant person must be
          informed of the notifiable safety incident in line with the
          requirements of the regulation.
        </p>
        <p>
          The Practice is not required by the regulation to inform a person
          using the service when a &lsquo;near miss&rsquo; has occurred, and the
          incident has resulted in no harm to that person.
        </p>
        <p>
          There must be appropriate arrangements in place to notify the person
          using the service who is affected by an incident if they are:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>16 years and over and</li>
          <li>
            Lack capacity to make a decision regarding their care or treatment
            (as determined in accordance with sections 2 and 3 of the 2005
            Mental Capacity Act) – this includes ensuring that a person acting
            lawfully on their behalf (e.g. persons acting as Carer) is notified
            as the relevant person.
          </li>
        </ul>
        <p>
          A person acting lawfully on behalf of the person (e.g. persons acting
          as Carer) using the service must be notified as the relevant person
          where the person using the service is under 16 and not competent to
          make a decision regarding their care or treatment.
        </p>
        <p>
          A person acting lawfully on behalf of the person (e.g. persons acting
          as Carer) using the service must be notified as the relevant person,
          upon the death of the person using the service.
        </p>
        <p>
          Other than the situations outlined above, information should only be
          disclosed to family members or carers where the person using the
          service has given their express or implied consent.
        </p>
        <p>
          One or more appropriate representatives of the Practice must give a
          step-by-step account of all relevant facts known about the incident at
          the time, in person. This should include as much or as little
          information as the relevant person wants to know, be jargon free and
          explain any complicated terms.
        </p>
        <p>
          The account of the facts must be given in a manner that the relevant
          person can understand. For example, the Practice should consider
          whether interpreters, advocates, communication aids etc. should be
          used, while being conscious of any potential breaches of
          confidentiality in doing so.
        </p>
        <p>
          The Practice must also explain to the relevant person what further
          enquiries they will make.
        </p>
        <p>
          The Practice must ensure that one or more appropriate representatives
          of the Practice give a meaningful apology to relevant persons, in
          person. An apology is defined in the regulation as an expression of
          sorrow or regret. The NHS Litigation Authority has produced guidance
          on making an apology, which states that saying sorry is not an
          admission of legal liability.
        </p>
        <p>
          In making a decision about who is most appropriate to provide the
          notification and/or apology, the Practice should consider seniority,
          relationship to the person using the service, and experience and
          expertise in the type of notifiable incident that has occurred. The
          Being Open Framework referenced below provides guidance on this.
        </p>
        <p>
          The Practice must give the relevant person all reasonable support
          necessary to help overcome the physical, psychological and emotional
          impact of the incident. This could include all or some of the
          following:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Treating them with respect, consideration and empathy.</li>
          <li>
            Offering the option of direct emotional support during the
            notifications, for example from a family member, a friend, a care
            professional or a trained advocate.
          </li>
          <li>
            Offering access to assistance with understanding what is being said
            e.g. via interpretative services, non-verbal communication aids,
            written information, Braille etc.
          </li>
          <li>
            Providing access to any necessary treatment and care to recover from
            or minimise the harm caused where appropriate.
          </li>
          <li>
            Providing the relevant person with details of specialist independent
            sources of practical advice and support or emotional
            support/counselling.
          </li>
          <li>
            Providing the relevant person with information about available
            impartial advocacy and support services, their local Healthwatch and
            other relevant support groups, for example Cruse Bereavement Care
            and Action against Medical Accidents (AvMA), to help them deal with
            the outcome of the incident.
          </li>
          <li>
            Arranging for care and treatment to be delivered by another
            professional, team or provider if this is possible, should the
            relevant person wish.
          </li>
          <li>Providing support to access its complaints procedure.</li>
          <li>
            The Being Open Framework referenced below provides guidance on how
            to support patients, their families and carers when a patient safety
            incident has occurred.
          </li>
        </ul>
        <p>
          The Practice must ensure that written notification is given to the
          relevant person following the notification that was given in person,
          even though enquiries may not yet be complete.
        </p>
        <p>
          The written notification must contain all the information that was
          provided in person including an apology, as well as the results of any
          enquiries that have been made since the notification in person.
        </p>
        <p>
          The outcomes or results of any further enquiries and investigations
          must also be provided in writing to the relevant person through
          further written notifications, should they wish to receive them.
        </p>
        <p>
          The Practice must make every reasonable attempt to contact the
          relevant person through all available communication means. All
          attempts to contact the relevant person must be documented.
        </p>
        <p>
          If the relevant person does not wish to communicate with the Practice,
          their wishes must be respected and a record of this must be kept.
        </p>
        <p>
          If the relevant person has died and there is nobody who can lawfully
          act on his or her behalf, a record of this should be kept.
        </p>
      </section>

      <section className="space-y-3">
        <div className="overflow-x-auto border border-black/15 rounded-[8px]">
          <table className="w-full text-left border-collapse text-[15px]">
            <thead>
              <tr className="bg-[#F8F4F5] border-b border-black/15">
                <th className="p-3.5 font-semibold w-[55%]">
                  Requirement under Duty of Candour
                </th>
                <th className="p-3.5 font-semibold w-[45%]">Timeframe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/15">
              {TIMEFRAME_ROWS.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-3.5 align-top space-y-2">
                    {row.requirement.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </td>
                  <td className="p-3.5 align-top space-y-2">
                    {row.timeframe.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Relevant Links/Publications
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            National Patient Safety Agency (NPSA) publication &lsquo;Seven Steps
            to Patient Safety, Involve and Communicate with Patients and the
            public&rsquo;
          </li>
          <li>
            Role of Incident reporting in Improving Patient Safety:{" "}
            <a
              href="http://www.rcseng.ac.uk/surgeons/training/docs/reg-reps/16-nov-2011/14.%20RUSSELL%20-%20Incident%20Reporting.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#771D39] underline break-all"
            >
              http://www.rcseng.ac.uk/surgeons/training/docs/reg-reps/16-nov-2011/14.%20RUSSELL%20-%20Incident%20Reporting.pdf
            </a>
          </li>
          <li>
            Care Quality Commission Regulation 20: Duty of Candour Guidance for
            NHS Bodies (Nov 2014)
          </li>
          <li>
            NHS Litigation Authority – Saying Sorry Guidance Leaflet:{" "}
            <a
              href="http://www.nhsla.com/claims/Documents/Saying%20Sorry%20-%20Leaflet.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#771D39] underline break-all"
            >
              http://www.nhsla.com/claims/Documents/Saying%20Sorry%20-%20Leaflet.pdf
            </a>
          </li>
        </ul>
      </section>
    </PrivatePolicyLayout>
  );
}
