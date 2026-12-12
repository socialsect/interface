import type { PolicyPatches } from "@/components/redesign/policy/PolicyPreview";

/**
 * The -new policy previews reuse the cloned policy pages, which tidied the
 * wording. These corrections put the text back exactly as it reads on
 * interfaceclinic.co.uk, spelling included. The original pages are untouched.
 */

const PROPERTY_LTD: readonly [string, string] = ["is the property of Interface Specialist Care Ltd.", "is the property of Interface Specialist Care Ltd ."];
const WRITING_LTD: readonly [string, string] = ["in writing from Interface Specialist Care Ltd.", "in writing from Interface Specialist Care Ltd ."];

const COMPLAINTS: PolicyPatches = {
  replace: [
    PROPERTY_LTD,
    ["The roles of Interface Specialist Care Ltd, NHS England", "The roles of Interface Specialist Care Ltd , NHS England"],
    ["treatment by Interface Specialist Care Ltd;", "treatment by Interface Specialist Care Ltd ;"],
    ["former patient, with his/her consent (please see consent policy)", "former patient,with his/her consent, (please see consent policy)"],
    ["treatment at Interface Specialist Care Ltd;", "treatment at Interface Specialist Care Ltd ;"],
    ["decisions reached, Interface Specialist Care Ltd records", "decisions reached,Interface Specialist Care Ltd records"],
    ["Millbank, London SW1P 4QP", "Millbank London SW1P 4QP"],
    ["introduced on 1st April 2009", "introduced on 1 st April 2009"],
    ["their staff are aware of", "their staffs are aware of"],
    ["any complaint from The Independent Complaints", "any complaint from the Patient The Independent Complaints"],
    ["to a person outside Interface Specialist Care Ltd, Mrs", "to a person outside the Interface Specialist Care Ltd, Mrs"],
    ["what will happen next", "what will happens next"],
    ["unreasonable, Interface Specialist Care Ltd will instigate", "unreasonable, the Interface Specialist Care Ltd will instigate"],
    ["‘Zero Tolerance Policy’.", "‘Zero Tolerance Policy."],
    ["0300 311 2233", "0300 3112233"],
    ["120 Broadway, Wimbledon, SW19 1RH", "120 Brodway ,Wimbledon,SW191RH"],
    ["0203 668 1221", "02036681221"],
    ["0345 015 4033", "0345 0154033"],
  ],
};

const DATA_PROTECTION_COMMON: ReadonlyArray<readonly [string, string]> = [
  ["Caldicott Guardian and how to contact them", "Caldicott Guardian how to contact them"],
  ["To do this you need to access", "To this you need to access"],
  ["The contracted processor for Interface Specialist Care Ltd is Amazon Web Services.", "The contracted processor for the Interface Specialist Care Ltd is Amzaon Web Services."],
  ["such as specialists, therapists", "such as specialist, therapists"],
  ["Information Commissioner’s Office", "Information Commissioners Office"],
  ["Data Protection Act 2018); however,", "Data Protection Act 2018) however;"],
  ["within a practice – responsible for", "within a practice- responsible for"],
  ["“public interest”, e.g. in cases", "“public interest”, e.g in cases"],
  ["How long is the information retained?", "How long is the information retained ?"],
  ["therapies and/or care.", "therapies and or care."],
];

const DUTY_OF_CANDOUR: PolicyPatches = {
  exact: [["Created By", "Version Created By:"], ["Approved By", "Version Approved By:"], ["Practices must:", "Practices must;"]],
  replace: [
    WRITING_LTD,
    ["with the ‘relevant person’", "with the “relevant person”"],
    ["“Openness”, “Transparency” and “Candour”:", "“Openness”, “Transparency” and “Candour”;"],
    ["makes sure that openness,", "makes sure that openness;"],
    ["defines a Patient Safety Incident as:", "defines a Patient Safety Incident as;"],
    ["physical and emotional impact;", "physical and emotional impact."],
    ["patient safety incidents happening in future.", "patient safety incidents happening in future;"],
    ["Impact not prevented – any incident", "Impact not prevented - any incident"],
    ["As soon as an incident has occurred or been identified:", "As soon as an incident has occurred or been identified;"],
    ["Mental Capacity Act) – this includes", "Mental Capacity Act) this includes"],
    ["should they wish to receive them.", "should they wish to receive them?"],
    ["A sincere expression of apology", "A Sincere expression of apology"],
    ["Role of Incident reporting in Improving Patient Safety:", "Role of Incident reporting in Improving Patient Safety;"],
    ["Saying Sorry Guidance Leaflet:", "Saying Sorry Guidance Leaflet;"],
    ["CQC Regulation 20, a Practice must:", "CQC Regulation 20, a Practice must be:"],
    ["Act in an open and transparent way with relevant persons", "Open and transparent way with relevant persons"],
    ["arrangements in place to notify", "arrangements place to notify"],
    ["affected by an incident if they are:", "affected by an incident if they are;"],
    ["representatives of the Practice give a meaningful apology to relevant persons, in person.", "representatives of the Practice to relevant persons give a meaningful apology, in person."],
    ["decision about who is most appropriate", "decision about that is most appropriate"],
  ],
};

const EQUALITY: PolicyPatches = {
  replace: [["is the property of Interface Specialist Care Ltd", "is the property Interface Specialist Care Ltd"], WRITING_LTD],
};

const CHAPERONE: PolicyPatches = {
  replace: [
    PROPERTY_LTD,
    ["guidance and policy – i.e.:", "guidance and policy –i.e.:"],
    ["if formal chaperone is unavailable", "if formal chaparone unavailable"],
    ["indication of distress and should be courteous", "indication of distress but should be courteous"],
  ],
};

const PSIRF_TABLE: readonly [string, string] = ["outcomes of an activity or event have been", "outcomes of an activity or event, have been"];

const PSIRF_HEADING: readonly [string, string] = ["Patient Safety Incident Response Framework (PSIRF) Policy", "Patient Safety Incidence Reporting Framework (PSIRF) Policy"];

export const POLICY_LIVE_TEXT: Record<string, PolicyPatches> = {
  "nhs/complaints-policy": COMPLAINTS,
  "private/complaints-policy": {
    ...COMPLAINTS,
    // The live private page shows this list without its heading.
    removeElements: ["Annual Review of Complaints"],
  },
  "nhs/data-protection-policy": {
    exact: [["understandingpatientdata.org.uk/what-you-need-know", "https//understandingpatinetdata.org.uk/"]],
    replace: [
      ...DATA_PROTECTION_COMMON,
      // On the live NHS page only the first half of this address is underlined.
      [". Please note that you can change your choice at any time.", "what-you-need-know. Please note that you can change your choice at any time."],
    ],
  },
  "private/data-protection-policy": {
    exact: [
      ["understandingpatientdata.org.uk/what-you-need-know", "https//understandingpatinetdata.org.uk/what-you-need-know"],
      ["The information we hold on you", "The Information We Hold on You"],
      ["How is your information stored?", "How Is Your Information Stored?"],
    ],
    replace: [
      ...DATA_PROTECTION_COMMON,
      ["who contribute to your personal care.", "who contribute to your personal care:"],
      ["Or you can write to them at The ICO", "Or you can write to them at: The ICO"],
    ],
  },
  "nhs/duty-of-candour-policy": DUTY_OF_CANDOUR,
  "private/duty-of-candour-policy": DUTY_OF_CANDOUR,
  "nhs/equality-diversity-policy": EQUALITY,
  "private/equality-diversity-policy": EQUALITY,
  "nhs/chaperone-policy": CHAPERONE,
  "private/chaperone-policy": CHAPERONE,
  "nhs/psirf-policy": { exact: [PSIRF_HEADING], replace: [PSIRF_TABLE] },
  "private/psirf-policy": {
    exact: [PSIRF_HEADING],
    replace: [
      PSIRF_TABLE,
      ["our patient’s demographic", "our patient's demographic"],
      ["patient’s safety incident response is effective", "patient's safety incident response is effective"],
      ["voluntarily uses this framework to report safety incidents regarding patients seen outside of the NHS (independently / privately).", "voluntarily uses this farmework to report safety incidences regarding patients seen outside of the NHS (independently/ privately)."],
      ["shift in the way the NHS responds to patient safety incidents.", "shift in the way an organisation responds to patient safety incidents."],
      ["to create a safe, transparent, and responsive environment for our patients, service users and staff.", "to create a safe, transparent, and responsive environment for our patients, service users and staff. Our focus is on ensuring that lessons are learned from incidents and that these lessons result in tangible improvements in our practices and processes."],
      ["Our internal assurance process ensures accountability at all levels of our organisation, up to and including South West London Integrated Care Board (SWL ICB).", "Our internal assurance process ensures accountability at all levels of our organisation."],
    ],
    // Not on the live private page (the learning response table stays).
    removeSections: ["6. Openness"],
    removeElements: [
      "7. Process for Responding and Learning from Incidents",
      "When we have a patient safety incident, we will respond by utilising the recommended PSIRF learning response tools. This may include the following, as appropriate:",
    ],
  },
};
