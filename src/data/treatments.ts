export interface TreatmentSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  afterBullets?: string[];
  grayBg?: boolean;
}

export interface TreatmentFaqItem {
  question: string;
  answers: string[];
}

export interface TreatmentDetailData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  /** Optional centered top H1 banner (rendered on Mole, Cyst, Seborrhoeic Keratoses, Haemangioma, DPN, Sebaceous Hyperplasia, Xanthelasma) */
  topBannerTitle?: string;
  /** Left intro heading (rendered as H1 when topBannerTitle is omitted, otherwise H2) */
  introHeading: string;
  image: string;
  introParagraphs: string[];
  /** Optional full-width continuation paragraphs below intro split (e.g., Lipoma) */
  introContinuation?: string[];
  detailSections: TreatmentSectionBlock[];
  faqs: TreatmentFaqItem[];
  defaultOpenFaqIndex?: number | null;
  alternativeNamesTitle: string;
  alternativeNames: string[];
}

export const TREATMENTS_DATA: TreatmentDetailData[] = [
  {
    slug: "mole-removal",
    metaTitle: "Mole Removal & Assessment | Interface Clinic",
    metaDescription:
      "Get expert guidance on mole removal at Interface Clinic. Discover treatment options, assessment, costs, recovery and aftercare to help you make an informed decision.",
    topBannerTitle: "Mole Assessment and Removal",
    introHeading: "Mole Removal",
    image: "/images/services/mole-removal.jpg",
    introParagraphs: [
      "There are two mole treatment pathways.",
      "One for benign (harmless) moles and one for suspicious moles.",
      "At the Interface Clinic, no GP referral is required, and patients can self-refer for treatment.",
    ],
    detailSections: [
      {
        heading: "Benign Moles",
        grayBg: false,
        paragraphs: [
          "A benign mole is a harmless one (not cancerous or pre-cancerous).",
          "Benign moles include intradermal naevus, compound naevus, congenital naevus, epidermal naevus, and benign pigmented naevus.",
          "Depending on the type of mole, its position on the body and its size, they can be removed by shave excision or resection.",
          "Resection is when the mole is cut out and the wound stitched closed.",
          "The choice of the above two treatments depends on the type of mole and an assessment of the best scar outcome possible.",
          "There is a small chance of the mole coming back with shave excision but in most cases, the lesser scarring outweighs any concerns about the small risk of it recurring in the future.",
          "Mole removal is a local anaesthetic procedure.",
          "Moles should be sent for histology and both the above two removal methods allow for a sample to be sent.",
        ],
      },
      {
        heading: "Suspicious Moles",
        grayBg: true,
        paragraphs: [
          "Cancerous or pre-cancerous (dysplastic) naevi.",
          "If you have a mole that has noticeably changed, especially over a period of 3–6 months, or that you are worried about, it is best to get it seen to.",
          "This is also the case for moles you may not have been aware of before and are worried might be new or different to all your other moles.",
          "It is good advice to get any suspicious moles seen by your GP who can advise if the mole should be dealt with by the Dermatology Department and its specialists.",
          "The NHS, in England, offers the Faster Diagnosis Standard whereby the mole is definitively diagnosed within 28 days of being referred by your GP.",
          "The Government has assigned a target of 80% of cases to be completed by 28 days on the FDS pathway.",
          "Private mole removal is typically sought if:",
        ],
        bullets: [
          "You are having difficulty getting a mole checked on the NHS",
          "Cannot get to the hospital appointment at the given time",
          "The anxiety of waiting on the 28 day FDS pathway gets too much",
          "You are concerned about the mole despite being told it is benign",
        ],
        afterBullets: [
          "Just to add, the above applies to all undiagnosed, suspicious, non-healing skin lesions as cancerous moles are just one type of skin cancer – the majority of skin cancers are non-melanomatous (not pigmented).",
        ],
      },
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At Interface Clinic, no GP referral is required, and patients can self-refer for treatment. If you have however seen your GP regarding your mole, then it is good practice to ask them for your notes for your medical records with us.",
          "We also request you allow us to inform your GP of the clinical summary of your consultation with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Mole removal is a skin surgery procedure typically completed in 20–30 minutes. It is carried out with a local anaesthetic. Stitches are not always needed.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Dressings: A dressing will be applied to the area, which should be kept dry for at least 48 hours.",
          "Activity Restrictions: Strenuous activity should be avoided for a few days to reduce the risk of bleeding or irritation.",
          "Suture Removal: Typically 7–14 days if removable (non-absorbable) stitches are used. The time for suture removal depends on the site of the mole on the body.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can all moles be removed?",
        answers: [
          "Most moles can be removed. Some may be in complex sites and it may not be a better cosmetic outcome removing them. Suspicious (possibly cancerous) moles can be removed in our clinic but we would encourage you to try for these to be treated within the NHS first.",
          "Our doctors do their best for our patients and reserve the right to advise against treatment where they feel that is in the patient’s best interest.",
        ],
      },
      {
        question: "Can mole removal cause cancer?",
        answers: ["No. Mole removal does not cause cancer."],
      },
      {
        question: "How much does mole removal cost in the UK?",
        answers: [
          "The cost of mole removal depends on the type, size and location of the mole, the removal technique required and whether laboratory analysis is needed. Contact Interface Clinic to discuss the assessment process and applicable fees before proceeding with treatment.",
        ],
      },
      {
        question: "Is mole removal painful?",
        answers: [
          "Mole removal is usually performed under local anaesthetic to minimise discomfort during the procedure. You may feel a brief sting when the anaesthetic is injected, followed by some pressure or movement. Mild soreness may occur as the area heals.",
        ],
      },
      {
        question: "How long does it take for a mole removal wound to heal?",
        answers: [
          "Healing time varies according to the removal method, the location of the mole and individual healing factors. Minor wounds may heal within one to two weeks, while wounds requiring stitches can take longer. Your clinician will provide personalised aftercare instructions.",
        ],
      },
      {
        question: "Will mole removal leave a scar?",
        answers: [
          "Mole removal can leave a scar, although its appearance varies depending on the technique used, the size and depth of the mole, its location and your skin’s healing response. Your clinician can explain the likely cosmetic outcome before treatment.",
        ],
      },
      {
        question: "Are all moles suitable for immediate removal?",
        answers: [
          "Not all moles are suitable for immediate removal. A clinician should assess the mole and determine the appropriate course of action, particularly if it is changing, bleeding, itching or has an unusual appearance. Suspicious lesions may require specialist assessment rather than routine cosmetic removal.",
        ],
      },
      {
        question:
          "What is the difference between shave excision and surgical mole removal?",
        answers: [
          "Shave excision involves removing a raised lesion at or near the skin’s surface, whereas surgical excision removes the lesion with a margin of surrounding skin when clinically appropriate. The most suitable method depends on the mole’s characteristics and whether further diagnostic assessment is required.",
        ],
      },
      {
        question: "Can a mole be removed from the face?",
        answers: [
          "Facial mole removal may be possible following an appropriate clinical assessment. The clinician will consider the mole’s appearance, location, removal method and potential scarring before recommending treatment.",
        ],
      },
      {
        question: "Will my mole be tested after removal?",
        answers: [
          "Depending on the clinical circumstances and the removal method, a tissue sample may be sent to a laboratory for histological examination. Your clinician will explain whether this is indicated and how you will receive the results.",
        ],
      },
      {
        question: "Can I return to work after mole removal?",
        answers: [
          "Many people can return to normal daily activities shortly after a minor procedure. However, you may need to avoid strenuous exercise, friction or activities that put pressure on the treated area while it heals. Follow the specific advice provided by your clinician.",
        ],
      },
      {
        question:
          "What should I do if a mole changes in size, shape or colour?",
        answers: [
          "A mole that changes in size, shape or colour, or starts bleeding, itching or developing an irregular appearance, should be assessed promptly by an appropriate healthcare professional. Do not assume it is harmless or arrange cosmetic removal without first obtaining suitable medical assessment.",
        ],
      },
      {
        question:
          "How do I book a mole removal consultation at Interface Clinic?",
        answers: [
          "Contact Interface Clinic through its website to enquire about mole assessment and removal. The clinic can explain the consultation process, treatment suitability and available appointment options.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Mole Removal",
    alternativeNames: [
      "Benign Moles (Naevi) Removal",
      "Melanocytic Naevi Excision",
      "Excision of Naevus",
      "Surgical Mole Removal",
      "Pigmented Lesion Removal",
      "Naevus Excision",
      "Shave Excision of Mole",
    ],
  },
  {
    slug: "skin-tag-removal",
    metaTitle: "Skin Tag Removal | Interface Clinic",
    metaDescription:
      "Safe skin tag removal at Interface Clinic, with clear assessment and patient-focused care.",
    introHeading: "Skin Tag Removal",
    image: "/images/services/skin-tag-removal.jpg",
    introParagraphs: [
      "Skin tags are overgrowths of skin that commonly appear on areas such as the neck, armpits, eyelids, groin, or under the breasts. They can be skin coloured, pigmented and pink. Most are soft and “jelly like”, some can be firm.",
      "Skin tags are benign (harmless) but may cause irritation, discomfort, or cosmetic (aesthetic) upset.",
      "It is becoming increasingly difficult to have skin tags removed on the NHS.",
      "Skin tags are removed, by their base, under local anaesthetic. Typically the healing wounds are very small and heal by themselves but larger lesions may require sutures.",
      "Occasionally, the lesion looks suspicious or the clinical diagnosis is not a skin tag. In these circumstances, sending the specimen to histology is required.",
    ],
    detailSections: [
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Skin tag removal is a quick and straightforward procedure, typically completed in 10–20 minutes. The method used depends on the size, location, and number of skin tags being removed. Methods to remove skin tags are cryotherapy (freezing), shave excision or, for some large base lesions, resection (cutting the lesion out with a thin margin of skin around it).",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Full aftercare information will be discussed and given in writing.",
          "Healing time is between 7–12 days depending on site and size of the lesion.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is skin tag removal painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless.",
        ],
      },
      {
        question: "Do I need a GP referral for skin tag removal?",
        answers: [
          "No, patients can self-refer for private skin tag removal at Interface Clinic.",
        ],
      },
      {
        question: "Can I remove a skin tag myself?",
        answers: [
          "While some people attempt home removal, it is not recommended due to the risk of infection, irritation, or incomplete removal. Professional removal is safer and more effective.",
        ],
      },
      {
        question: "Will a skin tag grow back after removal?",
        answers: [
          "Once a skin tag is removed, it will not grow back. However, most people with skin tags have the tendency to make new skin tags and these may develop over time.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Skin Tag Removal",
    alternativeNames: [
      "Acrochordon Removal",
      "Snip Excision of Skin Tag",
      "Cryotherapy for Skin Tags",
      "Cautery Skin Tag Removal",
      "Benign Skin Growth Removal",
      "Skin Tag Excision",
    ],
  },
  {
    slug: "cyst-removal",
    metaTitle: "Cyst Removal | Interface Clinic",
    metaDescription:
      "Safe cyst removal at Interface Clinic with proper assessment, minor surgery, and histology for reassurance.",
    topBannerTitle: "Cyst Removal at Interface Clinic",
    introHeading: "Cyst Removal",
    image: "/images/services/cyst-removal.jpg",
    introParagraphs: [
      "Skin cyst removal is a minor surgical procedure used to remove cysts that develop in the skin. Cysts of the skin develop from the upper layer of skin called the epidermis or, in more hair bearing areas, such as the scalp, can originate from the hair root.",
      "They are not a risk to your health but can become inflamed from time to time or catch on fingernails and combs etc. They can also be quite prominent and cause cosmetic (aesthetic) upset.",
      "The criteria for treating skin cysts is becoming more stringent on the NHS.",
      "Removal is performed under local anaesthetic and in most cases, scarring is minimal.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At the Interface Clinic, no GP referral is required, and patients can self-refer for treatment.",
          "If you have however seen your GP regarding your cyst then it is good practice to ask for your notes to be sent to us for your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Cyst removal is a straightforward minor surgical procedure that typically takes 20–30 minutes, depending on the cyst’s size and location. The sac of the cyst is removed and stitches applied to close the incision wound. If suitable for the site, absorbable sutures can be applied. If non-absorbable sutures are used, removal of sutures is at our clinic.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Healing Time: Most cyst removal sites heal within 1–2 weeks depending on the size and location of the cyst. Full aftercare instructions are given following the procedure.",
          "Histology: It is standard practice at the Interface Clinic to send the removed cyst for histology for analysis by Consultant Histopathologists at UK accredited laboratories.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will my cyst come back after removal?",
        answers: [
          "There is a small possibility that the cyst may recur and this is even less likely for uncomplicated cysts with no inflammation.",
        ],
      },
      {
        question: "Is cyst removal painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless and the area numb.",
        ],
      },
      {
        question:
          "If my cyst is red, enlarged, tender and feels boggy, can I still have it removed?",
        answers: [
          "These are the signs of an inflamed cyst. The treatment for this is to give local anaesthetic and make an incision to drain the fluid out of the cyst and clear out as much of the cavity as possible. The wound is then left open to heal and drain.",
          "Dressings are changed at regular intervals. There is the possibility that the cyst may recur with time. If it does, it can be removed whilst it is quiet (not inflamed, red etc.).",
          "Inflamed skin cysts are frequently treated by the NHS.",
        ],
      },
    ],
    alternativeNamesTitle: "Types of cyst removal can include:",
    alternativeNames: [
      "Epidermal Cyst",
      "Pilar Cyst",
      "Sebaceous Cyst",
      "Skin Cyst",
    ],
  },
  {
    slug: "lipoma-removal",
    metaTitle: "Lipoma Removal | Interface Clinic",
    metaDescription:
      "Lipoma removal at Interface Clinic with clinical assessment and histology for patient reassurance.",
    introHeading: "Lipoma Removal",
    image: "/images/services/lipoma-removal.jpg",
    introParagraphs: [
      "The honest answer is that nobody fully knows. Lipomata (plural of lipoma) are overgrowths of ordinary fat cells, usually — though not always — contained within a thin fibrous capsule. The common ones sitting just beneath the skin are typically well encapsulated.",
      "Deeper lipomata, particularly those lying within muscle, are often poorly defined and blend into the surrounding tissue instead, which is part of why the chance of recurrence varies so much from one lipoma to another.",
      "As for why they form at all: genetics clearly play a part, since many lipomas carry a gene variant that appears to drive the fat cells to multiply, and a tendency to develop them often runs in families, particularly among people who get several.",
      "They become more common with age and are occasionally reported at the site of a previous blunt injury — though whether the injury causes the lipoma or simply draws attention to one already forming is still debated.",
      "What they are not is a consequence of anything you’ve done. Lipomata are not caused by diet, body weight, cholesterol, or lifestyle, and they don’t shrink if you lose weight.",
      "A lipoma is slow growing, harmless and in the majority of cases painless themselves, though discomfort is often reported. They can hurt if pressed for prolonged periods against surfaces such as tables, rucksacks etc.",
    ],
    introContinuation: [
      "Most patients seek removal as lipomata can be aesthetically (cosmetically) upsetting, make the skin feel lumpy, be uncomfortable or painful when pressing on surfaces or they just want to know exactly what it is and for it to be analysed (histology).",
      "What won’t get rid of them: There’s no evidence that any cream, oil, supplement, or dietary change removes them. Apple cider vinegar, castor oil, and turmeric pastes all circulate online. None of them work.",
      "DIY “treatment” of lipoma at home deserves a specific warning. Attempts to squeeze really hard or get a pin to “make a hole to get the stuff out of it” end in bleeding, swelling, infection and scarring the lesion, making it more difficult to surgically remove.",
      "Lipomata have no opening and no contents to express — they are solid lumps of fat.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At the Interface Clinic, no GP referral is required, and patients can self-refer for treatment. If you have however seen your GP regarding your lipoma then it is good practice to ask them for your notes for your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Lipoma removal is a routine minor surgical procedure that typically takes 20–40 minutes, depending on the size and location of the lump.",
          "The surgery is carried out under local anaesthetic. All lipomata are sent for histology.",
          "The lipoma is surgically removed through a small incision. The fatty lump is extracted. The wound is then closed with sutures (stitches).",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Healing Time: 7–14 days depending on site. Full aftercare instructions are explained and given following the procedure.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will my lipoma come back after removal?",
        answers: [
          "For some lipomata, there is a small risk of them recurring. This is dependent on their type and location within the tissues. You get a much better idea if the lipoma might come back at the time of the surgery itself.",
        ],
      },
      {
        question: "Is lipoma removal painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless and the area numb.",
        ],
      },
      {
        question: "Do lipomata run in the family?",
        answers: [
          "They don’t always, but there is a familial tendency to develop them. Particularly in individuals with multiple lipomata, there is an inherited pattern to these.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Lipoma Removal",
    alternativeNames: [
      "Benign Fatty Lump Removal",
      "Lipoma Excision",
      "Subcutaneous Tumour Removal",
      "Fatty Tissue Growth Removal",
      "Surgical Lipoma Extraction",
    ],
  },
  {
    slug: "dermatofibroma-removal",
    metaTitle: "Dermatofibroma Removal | Interface Clinic",
    metaDescription:
      "Interface Clinic offers dermatofibroma removal following careful diagnosis and clinically safe procedures.",
    introHeading: "Dermatofibroma Removal",
    image: "/images/services/dermatofibroma-removal.jpg",
    introParagraphs: [
      "A dermatofibroma is a benign skin growth that commonly appears as a firm, raised nodule, often on the legs and arms but also on the trunk.",
      "Whilst harmless, some may cause discomfort, itching, catch on razors or cause cosmetic (aesthetic) upset.",
      "The diagnosis of dermatofibroma is best made by a Dermatologist as other skin lesions can look like it.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At Interface Clinic, no GP referral is required, and patients can self-refer for treatment. If you have however seen your GP regarding your dermatofibroma, then it is good practice to ask for your notes for your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Dermatofibroma removal is a minor surgical procedure that typically takes 30 minutes. The dermatofibroma is surgically removed by resection (cutting it out with a small margin of skin around it). The lesion and underlying tissue are removed. The wound is then closed with stitches. All removed dermatofibromata are sent for analysis by Consultant Histopathologists at UK accredited laboratories.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Full aftercare instructions will be explained and given after the procedure.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will a dermatofibroma grow back after removal?",
        answers: [
          "There is a very small possibility of this, but generally – no.",
        ],
      },
      {
        question: "Is dermatofibroma removal painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless and the area numb.",
        ],
      },
      {
        question: "How long does it take for the wound to heal?",
        answers: [
          "12–14 days for removal of sutures. The scar then continues to heal and mature with time.",
        ],
      },
      {
        question: "What causes dermatofibromas to develop?",
        answers: [
          "Any small injury, typically an insect bite, in individuals prone to forming a dermatofibroma. Dermatofibromata can be multiple if you have this tendency.",
        ],
      },
      {
        question: "Will a dermatofibroma go away on its own?",
        answers: ["No, a dermatofibroma will not go away on its own."],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Dermatofibroma Removal",
    alternativeNames: [
      "Benign Skin Nodule Excision",
      "Fibrous Histiocytoma Removal",
      "Skin Lump Excision",
      "Dermatology Lesion Removal",
    ],
  },
  {
    slug: "seborrhoeic-keratoses-removal",
    metaTitle: "Seborrhoeic Keratoses Removal | Interface Clinic",
    metaDescription:
      "Seborrhoeic keratoses removal at Interface Clinic after careful diagnosis and clinical confirmation.",
    topBannerTitle: "Seborrhoeic Keratoses Removal",
    introHeading: "Seborrhoeic Keratoses Removal",
    image: "/images/services/seborrhoeic-keratoses-removal.jpg",
    introParagraphs: [
      "Seborrhoeic keratoses are benign, wart-like skin growths that commonly appear with age. They vary in colour from light brown to black and often, though not always, have a rough, raised texture.",
      "The diagnosis of seborrhoeic keratosis is best made by a Dermatologist as other skin lesions can look like it.",
      "Whilst harmless, they may become irritated, catch on clothing or cause cosmetic (aesthetic) upset.",
      "Removal is performed under local anaesthetic using simple, non-invasive techniques.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At the Interface Clinic, no GP referral is required and patients can self-refer for treatment. If you have however seen your GP regarding your seborrhoeic keratosis then it is good practice to ask for your notes for our records as part of your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Seborrhoeic keratoses removal takes approximately 15–30 minutes, depending on the number and size of the lesions. Unless otherwise decided by our doctor and with your agreement, the removed lesion will be sent for analysis by Consultant Histopathologists at UK accredited laboratories.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Healing Time: The area typically heals within one to three weeks, depending on the site and size of lesion.",
          "Scarring: Scarring is uncommon; there are typically lighter, but sometimes darker coloured blemishes left at the surgery sites. Many patients heal without any mark.",
          "Activity Restrictions: Normal activities can usually be resumed immediately, but the area should be kept clean and dry for 2 days.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can seborrhoeic keratoses grow back after removal?",
        answers: ["There is a small chance they may grow back."],
      },
      {
        question: "Is the removal procedure painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless and the area numb.",
        ],
      },
      {
        question: "How long does it take for the area to heal?",
        answers: [
          "The area typically heals within one to two weeks, depending on the site and size of lesion.",
        ],
      },
      {
        question: "What causes seborrhoeic keratoses to develop?",
        answers: [
          "Common factors are getting older, sun exposure, and familial tendency. Younger women may develop them in pregnancy.",
        ],
      },
      {
        question: "Is removal necessary, or can I leave them untreated?",
        answers: [
          "A confidently diagnosed seborrhoeic keratosis does not need removal unless it is causing enough disruption (physical or psychological) to warrant treatment.",
        ],
      },
    ],
    alternativeNamesTitle:
      "Alternative Names for Seborrhoeic Keratoses Removal",
    alternativeNames: [
      "Senile Wart Removal",
      "Seborrhoeic Wart Excision",
      "Benign Skin Growth Removal",
      "Keratotic Lesion Removal",
    ],
  },
  {
    slug: "haemangioma-removal",
    metaTitle: "Haemangioma Removal | Interface Clinic",
    metaDescription:
      "Assessment and removal of haemangiomas at Interface Clinic with a focus on patient safety and reassurance.",
    topBannerTitle: "Haemangioma Assessment and Removal",
    introHeading: "Haemangioma Removal",
    image: "/images/services/haemangioma-removal.jpg",
    introParagraphs: [
      "A haemangioma is a benign vascular growth caused by an abnormal collection of blood vessels. It can appear as a red or purple raised lesion on the skin. It is commonly called a Cherry Angioma.",
      "Whilst harmless, some haemangiomata may grow in size, become irritated, or be removed for cosmetic (aesthetic) reasons. Bleeding is seldom reported unless the lesion is in a position to be traumatised, such as when shaving.",
      "Removal is performed under local anaesthetic using a minor surgical procedure.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At Interface Clinic, no GP referral is required, and patients can self-refer for treatment, but if you have seen your GP for this condition before, it is good practice to let us have the GP’s letter for your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "A clinician will assess the haemangioma to confirm its nature and discuss the most appropriate removal method. Haemangioma removal is a minor, local anaesthetic, surgical procedure that typically takes 20 minutes, depending on the size and location of the lesion. Most lesions are removed by shave excision (and no stitches); very few may require resection with suture closure.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Full aftercare instructions are explained and given in writing.",
          "Scarring: Scarring is minimal with the expected outcome being some lighter coloured skin at the site of the haemangioma.",
          "Activity Restrictions: None required, but the healing wound needs to be kept clean and dry for 2 days.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will a haemangioma return after removal?",
        answers: [
          "There is a very small chance treated haemangiomata can recur. An estimate from our practice is less than 3%. This means more than 97% will not reappear.",
        ],
      },
      {
        question: "Is haemangioma removal painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless.",
        ],
      },
      {
        question: "How long does it take for the wound to heal?",
        answers: ["Usually 7 – 10 days."],
      },
      {
        question: "What causes haemangiomas to develop?",
        answers: [
          "There are specific gene anomalies associated with haemangiomata and they happen more as we get older. They can also happen during pregnancy.",
        ],
      },
      {
        question: "Do haemangiomas go away on their own?",
        answers: ["No, haemangiomas do not go away on their own."],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Haemangioma Removal",
    alternativeNames: [
      "Vascular Lesion Excision",
      "Benign Blood Vessel Growth Removal",
      "Cherry Angioma Treatment",
      "Capillary Haemangioma Excision",
      "Superficial Haemangioma Removal",
    ],
  },
  {
    slug: "dermatosis-papulosa-nigra",
    metaTitle: "Dermatosis Papulosa Nigra Treatment | Interface Clinic",
    metaDescription:
      "Treatment options for dermatosis papulosa nigra at Interface Clinic, focusing on safety and skin health.",
    topBannerTitle: "Dermatosis Papulosa Nigra Treatment",
    introHeading: "Dermatosis Papulosa Nigra",
    image: "/images/services/dermatosis-papulosa-nigra.jpg",
    introParagraphs: [
      "Dermatosis Papulosa Nigra (DPN) is a benign, harmless skin condition characterised by small, dark papules that commonly appear on the face, neck, and upper body. It affects people with skin of colour.",
      "Many people leave their DPN untreated whilst some choose to have them removed due to cosmetic (aesthetic) upset.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At Interface Clinic, no GP referral is required, and patients can self-refer for treatment, but if you have seen your GP for this condition before, it is good practice to let us have the GP’s letter for your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Removal is performed using a minimally invasive technique under local anaesthetic.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Patients will receive aftercare guidance to promote healing and minimise irritation.",
          "Healing Time: The treated area usually heals within 7 – 10 days. It is common in skin of colour to have some skin pigmentation change at the site of the treated lesions. This is usually a darkening of the treated sites. This recovers in 90% of patients over time. Once the skin itself has healed, make up can be applied to any resolving darker areas.",
          "Scarring: Scarring is uncommon but there is the possibility of a dipped scar at the site of larger lesions. Shallow scars flatten with time and again are an uncommon occurrence.",
          "Activity Restrictions: Normal activities as usual, but it is best not to have the procedure close to functions and events whilst you are healing post-operatively.",
        ],
      },
    ],
    defaultOpenFaqIndex: 0,
    faqs: [
      {
        question: "Can Dermatosis Papulosa Nigra grow back after removal?",
        answers: [
          "People with DPN have the tendency to make lesions with new lesions slowly appearing over time. Therefore, it is possible for the condition to be a feature again, in the future, after treatment.",
        ],
      },
      {
        question: "Is the removal procedure painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless.",
        ],
      },
      {
        question: "What causes Dermatosis Papulosa Nigra (DPN) to develop?",
        answers: [
          "Dermatosis Papulosa Nigra lesions are identical histologically to small seborrhoeic keratoses.",
          "DPN is likely genetic with 40–50% of patients having a family history. It is believed to be due to a developmental anomaly of the hair follicle.",
        ],
      },
      {
        question: "What removal method for DPN do you offer?",
        answers: [
          "Electrodessication under local anaesthesia. This produces little trauma and a very good cosmetic outcome.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Dermatosis Papulosa Nigra",
    alternativeNames: [
      "DPN Lesion Removal",
      "Benign Pigmented Papule Treatment",
      "Skin Papule Excision",
      "Seborrhoeic Papule Removal",
      "Hyperpigmented Lesion Removal",
    ],
  },
  {
    slug: "sebaceous-hyperplasia",
    metaTitle: "Sebaceous Hyperplasia Treatment | Interface Clinic",
    metaDescription:
      "Interface Clinic offers safe treatment options for sebaceous hyperplasia following expert skin assessment.",
    topBannerTitle: "Sebaceous Hyperplasia Treatment",
    introHeading: "Sebaceous Hyperplasia",
    image: "/images/services/sebaceous-hyperplasia.jpg",
    introParagraphs: [
      "Sebaceous hyperplasia is a benign skin condition caused by enlarged sebaceous glands, resulting in small, yellowish or skin-coloured bumps on the face or sometimes chest. A Dermatologist’s assessment is recommended to confirm the diagnosis.",
      "Sebaceous hyperplasia is a harmless condition that does not require medical treatment unless it causes cosmetic (aesthetic) upset or if lesions are catching on the razor etc.",
      "Removal is performed using a minimally invasive technique under local anaesthetic.",
    ],
    detailSections: [
      {
        heading: "GP Referrals",
        grayBg: false,
        paragraphs: [
          "At the Interface Clinic, no GP referral is required, and patients can self-refer for treatment. If you have seen your GP for the condition before, it is good practice to ask them for your notes so we can add the information to your medical records with us.",
        ],
      },
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "At the Interface Clinic, sebaceous hyperplasia are removed by electrodessication and curettage, a minimally invasive procedure that typically takes 15–30 minutes, depending on the number of lesions being treated.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Full aftercare instructions are explained and written information given after the procedure.",
          "Healing Time: The treated area usually heals within one to two weeks, depending on the removal method and the number of lesions treated.",
          "Scarring: Some larger lesions can result in small dipped scars. Some of these will flatten out with time. Overall most patients find an improvement in their appearance following treatment, but the possibility of small dipped scars has to be considered before having any treatment.",
          "Activity Restrictions: Normal activities can usually be resumed immediately, but the area should be kept clean and protected. If you have a function or social event, you may want to time surgery to give yourself around 2 weeks to heal after which you should be able to apply make up to the healing area(s).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can sebaceous hyperplasia grow back after removal?",
        answers: [
          "There is the possibility of sebaceous hyperplasia growing back; some lesions are deep and to minimise scarring, it is not always possible to electrodessicate each lesion in its entirety in the deeper layers of the skin.",
        ],
      },
      {
        question: "Is the removal procedure painful?",
        answers: [
          "The local anaesthetic administration stings a bit but after that the procedure is painless.",
        ],
      },
      {
        question: "What causes sebaceous hyperplasia to develop?",
        answers: [
          "They are seen typically above the age of 40 years. Some patients on immunosuppression medication may also develop lesions.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Sebaceous Hyperplasia",
    alternativeNames: [
      "Enlarged Sebaceous Gland Removal",
      "Sebaceous Gland Overgrowth Treatment",
      "Benign Skin Bump Excision",
      "Sebaceous Papule Removal",
      "Non-Cancerous Skin Lesion Treatment",
    ],
  },
  {
    slug: "xanthelasma",
    metaTitle: "Xanthelasma Assessment & Treatment | Interface Clinic",
    metaDescription:
      "Xanthelasma assessment and treatment at Interface Clinic with a focus on safety and appropriate care.",
    topBannerTitle: "Xanthelasma Assessment and Treatment",
    introHeading: "Xanthelasma",
    image: "/images/services/xanthelasma.jpg",
    introParagraphs: [
      "Xanthelasma is a benign yellowish cholesterol deposit that forms under the skin, typically around the eyes.",
      "While harmless, it may gradually enlarge over time and become a cosmetic concern. The lesions are often multiple (plural xanthelasmata).",
      "Removal can be by different methods from surgical excision to chemical ablation.",
      "At the Interface Clinic we offer surgical excision or electrodessication (lightly cauterising thinner deposits using an electrical device). These procedures are carried out under local anaesthetic.",
      "It is important to address any underlying conditions associated with xanthelasma and this will be discussed with you at the time of initial consultation.",
    ],
    detailSections: [
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Xanthelasma removal is a minor surgical procedure that typically takes 20–40 minutes, depending on the size and location of the deposits.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Healing Time: The area usually heals within one to two weeks, depending on the removal method and size of the deposits.",
          "Dressings: A dressing may be applied, and the area should be kept clean and dry. All aftercare is explained and given in writing after the procedure.",
          "Scarring: As with any surgical procedure, some may occur. For xanthelasma treatment, residual blemishes/scarring is typically minor and, in most cases, fades further over time.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can xanthelasma recur after surgery?",
        answers: [
          "There is an up to 40% chance it can recur after surgery (typically between 15% and 40% in studies).",
          "With control of blood cholesterol levels, the recurrence is less, but in some people xanthelasmata occur irrespective of cholesterol levels.",
        ],
      },
      {
        question:
          "Do I need a consultation or can I be seen for the treatment at the first appointment?",
        answers: [
          "Xanthelasma occur on one of the most cosmetically sensitive sites on our person.",
          "The reasons for treatment and benefits of it need to be discussed.",
          "Possible outcomes and appearance after surgery are discussed. It is also associated with internal, metabolic problems and a complete treatment should include a discussion of these possible medical conditions.",
        ],
      },
      {
        question:
          "If I haven't been investigated adequately for underlying medical problems, what happens?",
        answers: [
          "Most wounds heal within one to two weeks, depending on the removal method and size of the deposits.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Xanthelasma",
    alternativeNames: [
      "Cholesterol Deposit Removal",
      "Xanthelasma Palpebrarum Treatment",
      "Eyelid Plaque Excision",
      "Benign Fatty Deposit Removal",
      "Periorbital Cholesterol Lesion Removal",
    ],
  },
  {
    slug: "foreign-body-removal",
    metaTitle: "Foreign Body Removal | Interface Clinic",
    metaDescription:
      "Interface Clinic provides careful foreign body removal using safe minor surgical techniques.",
    introHeading: "Foreign Body Removal",
    image: "/images/services/foreign-body-removal.jpg",
    introParagraphs: [
      "Foreign body removal is a minor procedure used to safely extract objects that have become embedded in the skin, such as splinters, glass, metal fragments, or embedded piercings.",
      "If left untreated, foreign bodies can cause irritation, infection, or inflammation. Removal is performed using sterile techniques under local anaesthetic if necessary.",
    ],
    detailSections: [
      {
        heading: "Procedure",
        grayBg: true,
        paragraphs: [
          "Foreign body removal is a quick minor procedure that typically takes 15–30 minutes, depending on the type and depth of the object.",
        ],
      },
      {
        heading: "Aftercare And Recovery",
        grayBg: false,
        paragraphs: [
          "Healing Time: Most areas heal within a few days to a week, depending on the size of the wound.",
          "Dressings: A dressing may be applied if necessary to protect the area.",
          "Scarring: Small marks may be left at the removal site, but these typically fade over time.",
          "Activity Restrictions: Patients should avoid excessive pressure on the affected area until fully healed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a foreign body cause infection if left untreated?",
        answers: [
          "Yes, embedded objects can lead to irritation, inflammation, or infection if not removed properly.",
        ],
      },
      {
        question: "What types of foreign bodies can be removed?",
        answers: [
          "Common foreign bodies include splinters, glass shards, metal fragments, embedded piercings, plastic, and other small objects lodged in the skin.",
        ],
      },
      {
        question:
          "When should I seek medical removal instead of removing it myself?",
        answers: [
          "Medical removal is recommended if the object is deeply embedded, causing pain or swelling, showing signs of infection (redness, pus, warmth), or if you are unable to remove it safely at home.",
        ],
      },
      {
        question: "Do you remove stuck or embedded piercings?",
        answers: [
          "Yes, we can remove embedded piercings or jewellery that has become trapped under the skin, often due to swelling or improper healing.",
        ],
      },
      {
        question: "Will I need stitches after foreign body removal?",
        answers: [
          "Most cases do not require stitches, but if a larger incision is needed, sutures may be used to close the wound.",
        ],
      },
    ],
    alternativeNamesTitle: "Alternative Names for Foreign Body Removal",
    alternativeNames: [
      "Embedded Object Extraction",
      "Splinter Removal",
      "Piercing Removal",
      "Superficial Foreign Object Removal",
    ],
  },
];

export function getTreatmentBySlug(slug: string): TreatmentDetailData | undefined {
  return TREATMENTS_DATA.find((t) => t.slug === slug);
}
