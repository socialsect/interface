import { buildPageMetadata } from "@/lib/seo";
import { PrivatePolicyLayout } from "@/components/private/PrivatePolicyLayout";

export const metadata = buildPageMetadata({
  path: "/private/complaints-policy/",
  title: 'Complaints Policy | Interface Clinic Private Care',
  description: 'View Interface Clinic’s private complaints policy and how concerns are handled with transparency and care.',
});

export default function PrivateComplaintsPolicyPage() {
  return (
    <PrivatePolicyLayout title="Private Patient Complaints Policy">
      <section className="space-y-4">
        <h2 className="text-[26px] font-bold text-black">Complaints Policy</h2>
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
          This Policy and Procedure complies with The Local Authority Social
          Services and National Health Service Complaints (England) Regulations
          2009, introduced on 1st April 2009 across health and social care.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">Policy</h2>
        <p>
          Interface Specialist Care Ltd will take all reasonable steps to ensure
          that their staff are aware of and comply with this Procedure.
        </p>
        <p>
          Interface Specialist Care Ltd has nominated Mrs Deepti Mehra, the
          Practice Manager as its Complaints Manager, to be responsible for
          managing the procedures for handling and considering complaints in
          accordance with the Policy and Procedure.
        </p>
        <p>
          Interface Specialist Care Ltd has also nominated Dr Manu Mehra as its
          Responsible Person, to be responsible for ensuring compliance with the
          Policy and Procedure, and in particular ensuring that action is taken
          if necessary in the light of the outcome of a complaint.
        </p>
        <p>
          Interface Specialist Care Ltd will take all reasonable steps to ensure
          that patients are aware of: The Complaints and Comments Procedure
        </p>
        <p>
          The roles of Interface Specialist Care Ltd, NHS England, and the
          Health Service Ombudsman with regard to patient complaints.
        </p>
        <p>
          This includes the alternative facility for the patient to complain
          directly to our commissioners instead of making their complaint to
          Interface Specialist Care Ltd, as well as their right to escalate
          their complaint to the Health Service Ombudsman when they are
          dissatisfied with the initial response.
        </p>
        <p>
          N.B. ALL escalations must be directed to our commissioners (details of
          commissioners available from our staff, complaints information leaflet
          and our website) and if a patient is dissatisfied with the response to
          their complaint, they must escalate their complaint to the Health
          Service Ombudsman.
        </p>
        <p>
          Their right to assistance with any complaint from The Independent
          Complaints Advocacy Service (ICAS); Citizens Advice Bureaux, 111 and
          the Care Quality Commission.
        </p>
        <p>
          Interface Specialist Care Ltd&rsquo;s Complaints and Comments Patient
          Information Leaflet and Website will be the prime information sources
          for implementing this Policy and will be kept up to date and be made
          freely available to all Patients.
        </p>
        <p>All complaints will be treated in the strictest confidence.</p>
        <p>
          Patients who make a complaint will not be discriminated against or be
          subject to any negative effect on their care, treatment or support.
        </p>
        <p>
          Where a complaint investigation requires access to the patient&rsquo;s
          medical records and involves disclosure of this information to a
          person outside Interface Specialist Care Ltd, Mrs Deepti Mehra, the
          Complaints Manager, will inform the patient or person acting on their
          behalf.
        </p>
        <p>
          Interface Specialist Care Ltd will maintain a complete record of all
          complaints and copies of all related correspondence. These records
          will be kept separately from patients&rsquo; medical records.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">Process</h2>
        <p>
          If you have a complaint, in the first instance you can speak to Mrs
          Deepti Mehra, the Practice Manager. There is also a complaints Leaflet
          available from reception.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Receipt and acknowledgement of complaints
        </h2>
        <p>
          Interface Specialist Care Ltd may receive the following complaints:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            A complaint made directly by the patient or former patient, who is
            receiving or has received treatment by Interface Specialist Care
            Ltd;
          </li>
          <li>
            A complaint made on behalf of a patient or former patient, with
            his/her consent (please see consent policy), who is receiving or has
            received treatment at Interface Specialist Care Ltd;
          </li>
          <li>
            Where the patient is a child:
            <ul className="list-circle pl-6 mt-2 space-y-1.5">
              <li>
                By either parent, or in the absence of both parents, the
                guardian or other adult who has care of the child;
              </li>
              <li>
                By a person duly authorised by a Local Authority into whose care
                the child has been committed under the provisions of the
                Children Act 1989;
              </li>
              <li>
                By a person duly authorised by a voluntary organisation, by
                which the child is being accommodated.
              </li>
            </ul>
          </li>
          <li>
            Where the patient is incapable of making a complaint, by a
            representative who has an interest in his/her welfare.
          </li>
        </ul>
        <p>
          All complaints, whether written or verbal will be recorded by the
          Complaints Manager in the dedicated complaints record.
        </p>
        <p>
          All written complaints will be acknowledged in writing within 3
          working days of receipt.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Conclusions of the investigation: was there an error, omission or
            shortfall by your organisation? Did this disadvantage the
            complainant, and if so, how?
          </li>
          <li>What needs to be done to put things right</li>
          <li>
            Any lessons learnt, these will be shared at the practice meetings
            (clinical and non-clinical)
          </li>
          <li>
            An explanation of what will happen next (e.g. what will be done, who
            will do it, and when)
          </li>
          <li>
            Information on what the person complaining should do if they are
            still unhappy and wish to escalate the complaint, including full
            contact information on the Health Service Ombudsman.
          </li>
        </ul>
        <p>
          Interface Specialist Care Ltd will send the complainant a response
          within 28 working days signed by Dr Manu Mehra. The response will
          incorporate:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>The written report</li>
          <li>
            Confirmation as to whether Interface Specialist Care Ltd is
            satisfied that any necessary action has been taken or is proposed to
            be taken;
          </li>
          <li>
            A statement of the complainant&rsquo;s right to take their complaint
            to the Parliamentary and Health Service Ombudsman.
          </li>
        </ul>
        <p>
          If Interface Specialist Care Ltd does not send the complainant a
          response within the first 28 working days, Interface Specialist Care
          Ltd will notify the complainant in writing accordingly and explain the
          reason why.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Unresolved Complaints
        </h2>
        <p>
          In situations where the person making the complaint can become
          aggressive or unreasonable, Interface Specialist Care Ltd will
          instigate the appropriate actions within the guidelines of our
          &lsquo;Zero Tolerance Policy&rsquo;.
        </p>
        <p>Our Zero Tolerance Policy is available on request.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Complaints Register
        </h2>
        <p>
          To ensure Interface Specialist Care Ltd monitors, handles and reviews
          complaints in a logical and timely manner, and to keep an audit trail
          of steps taken and decisions reached, Interface Specialist Care Ltd
          records all complaints received on a dedicated complaints register
          (see Appendix A).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[22px] font-semibold text-black">
          Annual Review of Complaints
        </h2>
        <p>
          In line with National Guidance, Interface Specialist Care Ltd. will
          supply the following information to NHS England:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>The number of complaints received;</li>
          <li>The issues that these complaints raised;</li>
          <li>Whether complaints have been upheld;</li>
          <li>The number of cases referred to the Ombudsman.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold text-black">
          Reporting a Summary of Complaints to the Care Quality Commission
        </h2>
        <p>
          Interface Specialist Care Ltd will adhere to the Care Quality
          Commission&rsquo;s requirement of producing a summary of complaints at
          a time and in a format set out by the CQC and then send the summary
          within the timeframe specified.
        </p>
        <p>
          You can also contact the following for further information regarding
          complaints:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#F8F9FA] border border-black/10 rounded-[8px] p-5 space-y-1.5 text-[15px]">
            <h3 className="text-[18px] font-semibold text-[#771D39] mb-2">
              NHS England
            </h3>
            <p>PO Box 16738</p>
            <p>Redditch B97 9PT</p>
            <p>
              Tel:{" "}
              <a
                href="tel:03003112233"
                className="text-[#771D39] underline font-medium"
              >
                0300 311 2233
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:England.contactus@nhs.net"
                className="text-[#771D39] underline font-medium break-all"
              >
                England.contactus@nhs.net
              </a>
            </p>
            <p className="text-[14px] text-black/80 pt-1">
              If you are making a complaint please state &lsquo;For the
              attention of the complaints team&rsquo; in the subject line.
            </p>
            <p className="text-[14px] pt-1">
              Website:{" "}
              <a
                href="https://www.england.nhs.uk/contact-us/feedback-and-complaints/complaint/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#771D39] underline font-medium"
              >
                www.england.nhs.uk
              </a>
            </p>
          </div>

          <div className="bg-[#F8F9FA] border border-black/10 rounded-[8px] p-5 space-y-1.5 text-[15px]">
            <h3 className="text-[18px] font-semibold text-[#771D39] mb-2">
              South West London Integrated Care Board
            </h3>
            <p>120 Broadway, Wimbledon, SW19 1RH</p>
            <p>
              Phone:{" "}
              <a
                href="tel:02036681221"
                className="text-[#771D39] underline font-medium"
              >
                0203 668 1221
              </a>
            </p>
            <p>Website: mertonccg.nhs.net</p>
          </div>

          <div className="bg-[#F8F9FA] border border-black/10 rounded-[8px] p-5 space-y-1.5 text-[15px]">
            <h3 className="text-[18px] font-semibold text-[#771D39] mb-2">
              The Parliamentary and Health Service Ombudsman
            </h3>
            <p>Millbank Tower</p>
            <p>Millbank, London SW1P 4QP</p>
            <p>
              Tel:{" "}
              <a
                href="tel:03450154033"
                className="text-[#771D39] underline font-medium"
              >
                0345 015 4033
              </a>
            </p>
            <p>
              Website:{" "}
              <a
                href="https://www.ombudsman.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#771D39] underline font-medium"
              >
                www.ombudsman.org.uk
              </a>
            </p>
          </div>
        </div>
      </section>
    </PrivatePolicyLayout>
  );
}
