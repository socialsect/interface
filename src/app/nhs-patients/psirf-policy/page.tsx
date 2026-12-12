import { buildPageMetadata } from "@/lib/seo";
import { NhsPolicyLayout } from "@/components/nhs/NhsPolicyLayout";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/psirf-policy/",
  title: 'PSIRF Policy | Interface Clinic NHS Safety',
  description: 'Learn about Interface Clinic’s NHS Patient Safety Incident Response Framework (PSIRF) and commitment to learning and safety.',
});

const PSIRF_TOOLS = [
  {
    tool: "MDT (Multi-Disciplinary Team)",
    when: "Is used to gather all relevant professionals together to identify learning from multiple patient safety incidents; agree the key contributory factors and system gaps in patient safety incidents; explore a safety theme, pathway, or process; and gain insight into ‘work as done’ in a health and social care system.",
  },
  {
    tool: "AAR (After Action Review)",
    when: "Is used when outcomes of an activity or event have been particularly successful or unsuccessful. It aims to capture learning from these tasks to avoid failure and promote success for the future.",
  },
  {
    tool: "Swarm Huddle",
    when: "Is used to identify learning from patient safety incidents. Immediately after an incident, staff ‘swarm’ to the site to quickly analyse what happened and how it happened and decide what needs to be done to reduce risk.",
  },
  {
    tool: "PSII (Patient Safety Incident Investigation)",
    when: "Is undertaken when an incident or near-miss indicates significant patient safety risks and potential for new learning.",
  },
];

export default function PsirfPolicyPage() {
  return (
    <NhsPolicyLayout title="Patient Safety Incident Response Framework (PSIRF)">
      <section className="space-y-4">
        <h2 className="text-[26px] font-bold text-black">
          Patient Safety Incident Response Framework (PSIRF) Policy
        </h2>
        <h3 className="text-[20px] font-semibold text-black">
          Confidentiality Notice
        </h3>
        <p>
          This document and the information contained therein is the property of
          Interface Specialist Care Ltd. It must not be used by, or its contents
          reproduced or otherwise copied or disclosed without the prior consent
          in writing from Interface Specialist Care Ltd.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          1. Introduction
        </h2>
        <p>
          The Patient Safety Incident Response Framework (PSIRF) sets out the
          NHS&rsquo;s approach to developing and maintaining effective systems
          and processes for responding to patient safety incidents for the
          purpose of learning and improving patient safety.
        </p>
        <p>
          Patient safety incidents are unintended or unexpected events
          (including omissions) in care and healthcare that could have or did
          harm one or more patients/service users. The PSIRF replaces the
          Serious Incident Framework (SIF; 2015) and represents a significant
          shift in the way the NHS responds to patient safety incidents.
        </p>
        <p>
          The PSIRF is not an investigation framework that prescribes what to
          investigate. Instead, it:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Advocates a co-ordinated and data-driven approach to patient safety
            incident response, that prioritises compassionate engagement with
            those affected by patient safety incidents.
          </li>
          <li>
            Embeds patient safety incident response within a wider system of
            improvement and prompts a significant cultural shift towards
            systematic patient safety management.
          </li>
        </ul>
        <p>
          The principles and practices within the PSIRF embody all aspects of
          the NHS Patient Safety Strategy and wider initiatives under the
          strategy.
        </p>
        <p>
          Interface Specialist Care Ltd. is committed to embracing the
          principles of the Patient Safety Incident Response Framework (PSIRF)
          to create a safe, transparent, and responsive environment for our
          patients, service users and staff. Our focus is on ensuring that
          lessons are learned from incidents and that these lessons result in
          tangible improvements in our practices and processes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">2. Purpose</h2>
        <p>
          This policy provides guidelines for responding to and learning from
          patient safety incidents maintaining a patient centric and transparent
          ethic in our handling of incidences.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">3. Scope</h2>
        <p>
          This policy applies to all staff members, contractors, trainees,
          observers and volunteers within our organisation. It covers incidents
          that occur within our facilities or that involve our patients/service
          users and services.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          4. Our Patient Safety Culture
        </h2>
        <p>
          Our organization is dedicated to fostering a culture of patient
          safety. We prioritise learning from incidents and creating an
          atmosphere where staff feel comfortable reporting incidents without
          fear of blame. Promotion of patient safety and a comprehensive,
          sympathetic and listening response to incidences, and their accurate
          and candid reporting is an integral part of our training within our
          service.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          5. Cross System / cross pathway / multiagency Incidents and
          collaboration
        </h2>
        <p>
          For incidents involving multiple organisations, we will work
          collaboratively with other providers to ensure a coordinated response
          and shared learning.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          6. Openness / Transparency
        </h2>
        <p>
          We adhere to a policy of openness and transparency in all matters
          related to patient safety incidents.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold text-black">
          7. Process for Responding and Learning from Incidents
        </h2>
        <p>
          When we have a patient safety incident, we will respond by utilising
          the recommended PSIRF learning response tools. This may include the
          following, as appropriate:
        </p>

        <div className="overflow-x-auto border border-black/15 rounded-[8px]">
          <table className="w-full text-left border-collapse text-[13px] sm:text-[15px] min-w-[560px]">
            <thead>
              <tr className="bg-[#F4F6F8] border-b border-black/15">
                <th className="p-2.5 sm:p-3.5 font-semibold w-[22%]">
                  Learning response tool
                </th>
                <th className="p-2.5 sm:p-3.5 font-semibold w-[46%]">
                  When we may use it
                </th>
                <th className="p-2.5 sm:p-3.5 font-semibold w-[16%]">
                  Guide from NHSE on how and when to use it
                </th>
                <th className="p-2.5 sm:p-3.5 font-semibold w-[16%]">
                  Template we will use
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/15">
              {PSIRF_TOOLS.map((row) => (
                <tr key={row.tool}>
                  <td className="p-2.5 sm:p-3.5 align-top font-semibold text-[#005EB8]">
                    {row.tool}
                  </td>
                  <td className="p-2.5 sm:p-3.5 align-top">{row.when}</td>
                  <td className="p-2.5 sm:p-3.5 align-top text-black/70">
                    Link to Document
                  </td>
                  <td className="p-2.5 sm:p-3.5 align-top text-black/70">
                    Link to Document
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          The national team has a mandated list that they require we use a
          &lsquo;PSII&rsquo; as a learning response for certain types of
          incidents. The mandated national list is available here:{" "}
          <a
            href="https://www.england.nhs.uk/wp-content/uploads/2022/08/B1465-3.-Guide-to-responding-proportionately-to-patient-safety-incidents-v1.1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#005EB8] underline break-all"
          >
            https://www.england.nhs.uk/wp-content/uploads/2022/08/B1465-3.-Guide-to-responding-proportionately-to-patient-safety-incidents-v1.1.pdf
          </a>{" "}
          (in Appendix A). Should any of these occur in our organisation we will
          undertake a PSII as mandated nationally, and we will seek support from
          our ICB.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          8. Governance and Oversight Assurance Process up to Board
        </h2>
        <p>
          Our internal assurance process ensures accountability at all levels of
          our organisation, up to and including South West London Integrated
          Care Board (SWL ICB).
        </p>
        <p>
          Mr. Manu Mehra is responsible for overseeing the incident response
          process, coordinating investigations, and reporting to the ICB on a
          regular basis. The Commissioning Team of SWL ICB receives regular
          updates on incidents, their investigation outcomes, and the actions
          taken to prevent recurrence. There are regular quality monitoring
          meetings where data on any incidences is discussed and any actions
          seen fit decided.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          9. Escalation to ICB for Support
        </h2>
        <p>
          We will inform ICB in line with our contractual requirements when an
          incident occurs as well as contact them if we need support in our
          learning response to the incident.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          10. Staff Training and capacity
        </h2>
        <p>
          We will identify staff who may require incident management related
          training and utilise the available free NHS training to support. It is
          part of our service to set protected time to discuss any incidences or
          near misses and work as a team to learn from it and minimise risk of
          similar incidences happening in the future. The minutes of such
          meetings are recorded.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          11. Other Considerations
        </h2>
        <h3 className="text-[19px] font-semibold text-black">
          Addressing health inequalities
        </h3>
        <p>
          From the initial consultation to post treatment aftercare plan, we are
          respectful of our patient&rsquo;s demographic including race, gender,
          faith, sexuality, mental capacity compromise and vulnerable
          dispositions. This is reflected in our patient safety incident report
          response.
        </p>
        <p>We uphold our duty of candour to our patients.</p>
        <p>
          We liaise with our local safeguarding agencies, the relevant
          multidisciplinary team and any liaison or key workers to ensure that
          patient&rsquo;s safety incident response is effective and understood
          by the patient.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">12. Review</h2>
        <p>
          This policy will be reviewed as needed in response to significant
          changes in practice or guidelines.
        </p>
      </section>
    </NhsPolicyLayout>
  );
}
