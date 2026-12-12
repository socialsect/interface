import { buildPageMetadata } from "@/lib/seo";
import { NhsPolicyLayout } from "@/components/nhs/NhsPolicyLayout";

export const metadata = buildPageMetadata({
  path: "/nhs-patients/chaperone-policy/",
  title: 'Chaperone Policy | Interface Clinic NHS Patients',
  description: 'Read Interface Clinic’s NHS chaperone policy, outlining patient rights, dignity, privacy, and support during examinations or procedures.',
});

export default function ChaperonePolicyPage() {
  return (
    <NhsPolicyLayout title="Chaperone Policy for NHS Patients">
      <section className="space-y-4">
        <h2 className="text-[26px] font-bold text-black">Chaperone Policy</h2>
        <h3 className="text-[20px] font-semibold text-black">
          Document Control
        </h3>
        <h3 className="text-[20px] font-semibold text-black">
          Confidentiality Notice
        </h3>
        <p>
          This document and the information contained therein is the property of
          Interface Specialist Care Ltd.
        </p>
        <p>
          It must not be used by, or its contents reproduced or otherwise copied
          or disclosed without the prior consent in writing from Interface
          Specialist Care Ltd.
        </p>
        <p>
          Interface Specialist Care Ltd is committed to providing a safe,
          comfortable environment where patients and staff can be confident that
          best practice is being followed at all times and the safety of
          everyone is of paramount importance.
        </p>
        <p>
          This Chaperone Policy adheres to local and national guidance and
          policy – i.e.:
        </p>
        <p>
          &lsquo;NCGST Guidance on the role and effective use of chaperones in
          Primary and Community Care settings&rsquo;.
        </p>
        <p>
          The Chaperone Policy is clearly advertised on our website and can be
          read at the Practice upon request.
        </p>
        <p>
          All patients are entitled to have a chaperone present for any
          consultation, examination or procedure where they consider one is
          required. The chaperone may be a family member or friend, but on
          occasions a formal chaperone may be preferred.
        </p>
        <p>
          Patients are advised to ask for a chaperone if required, at the time
          of booking an appointment, if possible, so that arrangements can be
          made and the appointment is not delayed in any way. The Healthcare
          Professional may also require a chaperone to be present for certain
          consultations.
        </p>
        <p>
          All staff are aware of and have received appropriate information in
          relation to this Chaperone Policy.
        </p>
        <p>
          All trained chaperones understand their role and responsibilities and
          are competent to perform that role.
        </p>
        <p>
          There is no common definition of a chaperone and their role varies
          considerably depending on the needs of the patient, the healthcare
          professional and the examination being carried out.
        </p>
        <p>Their role can be considered in any of the following areas:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Emotional comfort and reassurance to patients</li>
          <li>Assist in examination (e.g. during IUCD insertion)</li>
          <li>Assist in undressing and dressing</li>
          <li>Act as interpreter</li>
          <li>
            Protect the healthcare professional against allegations / attack
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold text-black">
          Checklist for consultations involving intimate examinations
        </h2>
        <ul className="list-disc pl-6 space-y-2.5">
          <li>
            Chaperones are most often required or requested where the examiner
            is carrying out an intimate examination or procedure, but the
            designation of the chaperone will depend on the role expected of
            them, whether participating in the procedure or providing a
            supportive role.
          </li>
          <li>
            Establish there is a genuine need for an intimate examination and
            discuss this with the patient and that a formal chaperone (such as a
            nurse) is advisable.
          </li>
          <li>
            Explain to the patient why an examination is necessary and give the
            patient an opportunity to ask questions. The chaperone would
            normally be the same sex as the patient and the patient will have
            the opportunity to decline a particular person as a chaperone, if
            that person is considered not acceptable for a valid and appropriate
            reason.
          </li>
          <li>
            Offer a chaperone or, if formal chaperone is unavailable, invite the
            patient to have a family member / friend present.
          </li>
          <li>
            If the patient does not want a chaperone, record that the offer was
            made and declined in the patient&rsquo;s notes.
          </li>
          <li>
            Obtain the patient&rsquo;s consent before the examination and be
            prepared to discontinue the examination at any stage at the
            patient&rsquo;s request.
          </li>
          <li>
            Record that permission has been obtained in the patient&rsquo;s
            notes.
          </li>
          <li>
            Once the chaperone has entered the room, they should be introduced
            by name and the patient allowed privacy to undress / dress. Use
            drapes / curtains where possible to maintain dignity. There should
            be no undue delay prior to examination once the patient has removed
            any clothing.
          </li>
          <li>
            Explain what is being done at each stage of the examination, the
            outcome when it is completed and the next steps. Keep discussion
            relevant and avoid personal comment.
          </li>
          <li>
            If a chaperone has been present, record that fact and the identity
            of the chaperone in the patient&rsquo;s notes.
          </li>
          <li>
            During the examination, the chaperone may be needed to offer
            reassurance, remain alert to any indication of distress and should
            be courteous at all times.
          </li>
          <li>
            Record any other relevant issues or concerns in the patient&rsquo;s
            notes, immediately following the consultation.
          </li>
          <li>
            Any request that the examination be discontinued should be
            respected.
          </li>
          <li>
            Healthcare professionals should note that they are at an increased
            risk of their actions being misconstrued or misrepresented, if they
            conduct intimate examinations where no other person is present.
          </li>
        </ul>
      </section>
    </NhsPolicyLayout>
  );
}
