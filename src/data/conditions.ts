import type { Condition } from "../lib/types";

/* Caution profiles — “ehtiyat” rules by medical condition.               */
/* These are general safety flags, not personal medical advice.          */

export const CONDITIONS: Condition[] = [
  {
    id: "pregnancy",
    label: { en: "Pregnancy / breastfeeding", ur: "حمل یا دودھ پلانا", roman: "Hamal ya doodh pilana" },
    severity: "severe",
    flag: [
      "ibuprofen", "diclofenac", "mefenamic acid", "naproxen", "piroxicam", "meloxicam", "etoricoxib",
      "aspirin", "warfarin", "sodium valproate", "doxycycline", "sulfamethoxazole", "trimethoprim",
      "lisinopril", "captopril", "losartan", "valsartan", "methotrexate", "carbimazole",
      "atorvastatin", "simvastatin", "rosuvastatin", "ergotamine", "tramadol", "bromazepam",
      "alprazolam", "clonazepam", "diazepam", "zolpidem",
    ],
    note: {
      en: "Several of these are avoided in pregnancy. Ask your doctor before taking anything.",
      ur: "ان میں سے کئی دوائیں حمل میں نہیں لی جاتیں۔ کچھ بھی لینے سے پہلے ڈاکٹر سے پوچھیں۔",
      roman: "In mein se kai dawaiyan hamal mein nahi li jati. Kuch bhi lene se pehle doctor se poochein.",
    },
  },
  {
    id: "asthma",
    label: { en: "Asthma", ur: "دمہ", roman: "Dama" },
    severity: "severe",
    flag: ["propranolol", "atenolol", "bisoprolol", "aspirin", "ibuprofen", "diclofenac", "naproxen"],
    note: {
      en: "Beta blockers and NSAIDs can trigger asthma attacks in some people.",
      ur: "بیٹا بلاکر اور اینٹی انفلیمیٹری دوائیں کچھ لوگوں میں دمے کا دورہ بڑھا سکتی ہیں۔",
      roman: "Beta blocker aur NSAID kuch logon mein dama ka dora barha sakti hain.",
    },
  },
  {
    id: "kidney",
    label: { en: "Kidney disease", ur: "گردے کی بیماری", roman: "Gurde ki bimari" },
    severity: "severe",
    flag: [
      "ibuprofen", "diclofenac", "mefenamic acid", "naproxen", "piroxicam", "meloxicam", "etoricoxib",
      "metformin", "spironolactone", "lisinopril", "captopril", "losartan", "valsartan",
      "colchicine", "methotrexate",
    ],
    note: {
      en: "NSAIDs and some diabetes/BP medicines need dose review in kidney disease.",
      ur: "گردے کی بیماری میں اینٹی انفلیمیٹری اور کچھ شوگر/بی پی کی دوائیں خوراک کے جائزے کی ضرورت رکھتی ہیں۔",
      roman: "Gurde ki bimari mein NSAID aur kuch sugar/BP ki dawaiyan khorak ke jaizay ki zaroorat rakhti hain.",
    },
  },
  {
    id: "liver",
    label: { en: "Liver disease", ur: "جگر کی بیماری", roman: "Jigar ki bimari" },
    severity: "moderate",
    flag: ["paracetamol", "methotrexate", "sodium valproate", "carbamazepine", "atorvastatin", "simvastatin", "rosuvastatin"],
    note: {
      en: "These are processed by the liver. Doses may need lowering.",
      ur: "یہ دوائیں جگر سے گزرتی ہیں۔ خوراک کم کرنی پڑ سکتی ہے۔",
      roman: "Yeh dawaiyan jigar se guzarti hain. Khorak kam karni par sakti hai.",
    },
  },
  {
    id: "ulcer",
    label: { en: "Stomach ulcer / bleeding", ur: "معدے کا السر یا خون", roman: "Maiday ka ulcer ya khoon" },
    severity: "severe",
    flag: ["ibuprofen", "diclofenac", "mefenamic acid", "naproxen", "piroxicam", "meloxicam", "etoricoxib", "aspirin"],
    note: {
      en: "NSAIDs and aspirin can cause or worsen stomach bleeding.",
      ur: "اینٹی انفلیمیٹری دوائیں اور اسپرین معدے میں خون بہا سکتی ہیں یا بڑھا سکتی ہیں۔",
      roman: "NSAID dawaiyan aur aspirin maiday mein khoon beha sakti hain ya barha sakti hain.",
    },
  },
  {
    id: "heart",
    label: { en: "Heart failure", ur: "دل کی کمزوری", roman: "Dil ki kamzori" },
    severity: "moderate",
    flag: ["ibuprofen", "diclofenac", "naproxen", "piroxicam", "meloxicam", "etoricoxib", "sodium bicarbonate", "sodium alginate"],
    note: {
      en: "NSAIDs and high-sodium antacids can worsen fluid build-up.",
      ur: "اینٹی انفلیمیٹری دوائیں اور سوڈیم والے اینٹاسڈ پانی جمع ہونے کو بڑھا سکتے ہیں۔",
      roman: "NSAID dawaiyan aur sodium walay antacid paani jama hone ko barha sakte hain.",
    },
  },
  {
    id: "diabetes",
    label: { en: "Diabetes", ur: "ذیابیطس", roman: "Diabetes" },
    severity: "moderate",
    flag: ["prednisolone", "gliclazide", "glibenclamide", "glimepiride", "metformin"],
    note: {
      en: "Steroids raise sugar; diabetes tablets can lower it too much. Keep a sweet with you.",
      ur: "سٹیرائیڈ شوگر بڑھاتے ہیں؛ شوگر کی گولیاں زیادہ کم کر سکتی ہیں۔ میٹھی چیز ساتھ رکھیں۔",
      roman: "Steroid sugar barhatay hain; sugar ki goliyan zyada kam kar sakti hain. Meethi cheez saath rakhein.",
    },
  },
  {
    id: "glaucoma",
    label: { en: "Glaucoma (eye pressure)", ur: "آنکھ کا دباؤ", roman: "Aankh ka dabao" },
    severity: "moderate",
    flag: ["pseudoephedrine", "triprolidine", "chlorpheniramine", "diphenhydramine", "hyoscine butylbromide"],
    note: {
      en: "Some cold and allergy medicines raise eye pressure.",
      ur: "کچھ نزلہ اور الرجی کی دوائیں آنکھ کا دباؤ بڑھا سکتی ہیں۔",
      roman: "Kuch nazla aur allergy ki dawaiyan aankh ka dabao barha sakti hain.",
    },
  },
];
