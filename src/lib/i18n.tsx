import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { L, Lang } from "./types";

type Entry = L;

const d: Record<string, Entry> = {
  /* nav + common */
  nav_features: { en: "Features", ur: "خصوصیات", roman: "Features" },
  nav_how: { en: "How it works", ur: "کیسے کام کرتا ہے", roman: "Kaise kaam karta hai" },
  nav_safety: { en: "Safety", ur: "حفاظت", roman: "Safety" },
  nav_faq: { en: "FAQ", ur: "سوالات", roman: "Sawalat" },
  open_app: { en: "Open the app", ur: "ایپ کھولیں", roman: "App kholain" },
  back_home: { en: "Home", ur: "ہوم", roman: "Home" },
  app_home: { en: "Home", ur: "ہوم", roman: "Home" },
  app_scan: { en: "Scan", ur: "اسکین", roman: "Scan" },
  app_medicines: { en: "My medicines", ur: "میری دوائیں", roman: "Meri dawaiyan" },
  app_interactions: { en: "Interactions", ur: "تکراؤ", roman: "Takrao" },
  app_summary: { en: "Pharmacist summary", ur: "فارماسسٹ سمری", roman: "Pharmacist summary" },
  app_pharmacy: { en: "Pharmacies", ur: "فارمیسیاں", roman: "Pharmacies" },
  app_settings: { en: "Settings", ur: "سیٹنگز", roman: "Settings" },
  language: { en: "Language", ur: "زبان", roman: "Zaban" },
  english: { en: "English", ur: "انگریزی", roman: "English" },
  urdu: { en: "Urdu", ur: "اردو", roman: "Urdu" },
  roman_urdu: { en: "Roman Urdu", ur: "رومن اردو", roman: "Roman Urdu" },

  /* landing */
  hero_eyebrow: { en: "Built for Pakistan", ur: "پاکستان کے لیے", roman: "Pakistan ke liye" },
  hero_line1: { en: "Don't read the brand.", ur: "برانڈ کا نام نہ دیکھیں۔", roman: "Brand ka naam na dekhein." },
  hero_line2: { en: "Read the ingredient.", ur: "اصل ingredient دیکھیں۔", roman: "Asal ingredient dekhein." },
  hero_sub: {
    en: "Photograph a medicine pack. Medigyo reads the pack, shows what is inside in plain Urdu and English, warns you when two medicines share the same ingredient, and flags known interactions.",
    ur: "دوا کے پتے کی تصویر لیں۔ میڈیجیو پتہ پڑھ کر سادہ اردو اور انگریزی میں بتاتا ہے کہ اندر کیا ہے، ایک ہی ingredient والی دو دوائیوں پر خبردار کرتا ہے اور معلوم تکراؤ بتاتا ہے۔",
    roman: "Dawa ke pattay ki tasveer lein. Medigyo patta parh kar saadi Urdu aur English mein batata hai ke andar kya hai, ek hi ingredient wali do dawaiyon par khabardar karta hai aur maloom takrao batata hai.",
  },
  cta_scan: { en: "Scan a pack", ur: "پتہ اسکین کریں", roman: "Patta scan karein" },
  cta_how: { en: "See how it works", ur: "کیسے کام کرتا ہے دیکھیں", roman: "Kaise kaam karta hai dekhein" },
  trust_free: { en: "No API key · no paid service", ur: "کوئی API key نہیں · کوئی پیسے نہیں", roman: "Koi API key nahi · koi paisay nahi" },
  trust_offline: { en: "Works offline after first load", ur: "ایک بار کھلنے کے بعد آف لائن چلتی ہے", roman: "Ek baar khulne ke baad offline chalti hai" },
  trust_lang: { en: "Urdu, Roman Urdu and English", ur: "اردو، رومن اردو اور انگریزی", roman: "Urdu, Roman Urdu aur English" },
  trust_private: { en: "Your data stays on your device", ur: "آپ کا ڈیٹا آپ کے آلے پر رہتا ہے", roman: "Aap ka data aap ke device par rehta hai" },

  problem_eyebrow: { en: "The problem", ur: "مسئلہ", roman: "Masla" },
  problem_title: { en: "Three packs. One ingredient.", ur: "تین پتے۔ ایک ہی ingredient۔", roman: "Teen pattay. Ek hi ingredient." },
  problem_sub: {
    en: "Panadol, Calpol and a cold syrup can all contain paracetamol. People buy the name on the box, not the ingredient inside — and end up taking the same medicine twice.",
    ur: "پیناڈول، کیلپول اور نزلے کا شربت — تینوں میں paracetamol ہو سکتا ہے۔ لوگ ڈبے کا نام دیکھ کر خریدتے ہیں، اندر کا ingredient نہیں — اور ایک ہی دوا دو بار لے لیتے ہیں۔",
    roman: "Panadol, Calpol aur nazlay ka syrup — teeno mein paracetamol ho sakta hai. Log dibbay ka naam dekh kar kharidte hain, andar ka ingredient nahi — aur ek hi dawa do baar le lete hain.",
  },
  problem_1_title: { en: "Brand-first buying", ur: "نام دیکھ کر خریدنا", roman: "Naam dekh kar khareedna" },
  problem_1_text: {
    en: "The same ingredient is sold under dozens of brand names. The box does not say 'you already have this'.",
    ur: "ایک ہی ingredient درجنوں ناموں سے بکتا ہے۔ ڈبہ نہیں بتاتا کہ یہ آپ کے پاس پہلے سے ہے۔",
    roman: "Ek hi ingredient darjanon naamon se bikta hai. Dibba nahi batata ke yeh aap ke paas pehle se hai.",
  },
  problem_2_title: { en: "Hidden interactions", ur: "چھپا ہوا تکراؤ", roman: "Chhupa hua takrao" },
  problem_2_text: {
    en: "Two ordinary medicines can clash — blood thinners with painkillers, antibiotics with heart tablets. Most families never hear about it.",
    ur: "دو عام دوائیں ٹکرا سکتی ہیں — خون پتلی کرنے والی دوا درد کش کے ساتھ، اینٹی بائیوٹک دل کی گولی کے ساتھ۔ زیادہ تر گھروں کو پتہ نہیں ہوتا۔",
    roman: "Do aam dawaiyan takra sakti hain — khoon patli karne wali dawa dard kash ke saath, antibiotic dil ki goli ke saath. Zyada tar gharon ko pata nahi hota.",
  },
  problem_3_title: { en: "The label is hard to read", ur: "پتہ پڑھنا مشکل", roman: "Patta parhna mushkil" },
  problem_3_text: {
    en: "Tiny print, English-only text, and expiry dates that are easy to miss. Elderly parents often cannot check for themselves.",
    ur: "چھوٹا پرنٹ، صرف انگریزی اور expiry جو نظر سے رہ جاتی ہے۔ بزرگ خود جانچ نہیں پاتے۔",
    roman: "Chhota print, sirf English aur expiry jo nazar se reh jati hai. Buzurg khud janch nahi paate.",
  },

  sol_eyebrow: { en: "How it works", ur: "کیسے کام کرتا ہے", roman: "Kaise kaam karta hai" },
  sol_title: { en: "Photo in. A clear answer out.", ur: "تصویر ڈالیں۔ صاف جواب پائیں۔", roman: "Tasveer daalein. Saaf jawab payein." },
  sol_sub: {
    en: "Everything runs inside your browser at zero cost. No hidden AI, no guessing: the brand-to-ingredient map and every interaction note is written and verified up front.",
    ur: "سب کچھ آپ کے براؤزر میں مفت چلتا ہے۔ کوئی چھپا AI نہیں، کوئی اندازہ نہیں: برانڈ سے ingredient کا نقشہ اور ہر تکراؤ کا نوٹ پہلے سے لکھا اور جانچا ہوا ہے۔",
    roman: "Sab kuch aap ke browser mein muft chalta hai. Koi chhupa AI nahi, koi andaza nahi: brand se ingredient ka naqsha aur har takrao ka note pehle se likha aur jancha hua hai.",
  },
  step_1_title: { en: "Photograph the pack", ur: "پتے کی تصویر لیں", roman: "Pattay ki tasveer lein" },
  step_1_text: { en: "Use the camera or a photo from your gallery. The pack text is read on your own device.", ur: "کیمرہ یا گیلری سے تصویر استعمال کریں۔ پتے کا متن آپ کے آلے پر پڑھا جاتا ہے۔", roman: "Camera ya gallery se tasveer istemal karein. Pattay ka matan aap ke device par parha jata hai." },
  step_2_title: { en: "Text becomes a brand", ur: "متن سے برانڈ", roman: "Matan se brand" },
  step_2_text: { en: "A fuzzy match finds the brand even from a tilted, blurry label. You can always type the name yourself.", ur: "ٹیڑھا یا دھندلا لیبل بھی fuzzy match سے پہچان لیا جاتا ہے۔ آپ نام خود بھی لکھ سکتے ہیں۔", roman: "Teerha ya dhundla label bhi fuzzy match se pehchan liya jata hai. Aap naam khud bhi likh sakte hain." },
  step_3_title: { en: "See the ingredients", ur: "ingredients دیکھیں", roman: "Ingredients dekhein" },
  step_3_text: { en: "Brand, strength, what it is used for, cautions and expiry — in the language you picked.", ur: "برانڈ، طاقت، کس کام آتی ہے، احتیاط اور expiry — آپ کی چنی ہوئی زبان میں۔", roman: "Brand, strength, kis kaam aati hai, ehtiyat aur expiry — aap ki chuni hui zaban mein." },
  step_4_title: { en: "Check the whole home", ur: "پورے گھر کی جانچ", roman: "Pooray ghar ki janch" },
  step_4_text: { en: "Repeat ingredients, known interactions and caution profiles are checked against every medicine on the list.", ur: "دہرائے گئے ingredients، معلوم تکراؤ اور احتیاطی پروفائل ہر دوا کے خلاف جانچے جاتے ہیں۔", roman: "Dohraye gaye ingredients, maloom takrao aur ehtiyati profile har dawa ke khilaf janche jaate hain." },

  feat_eyebrow: { en: "Inside the app", ur: "ایپ کے اندر", roman: "App ke andar" },
  feat_title: { en: "Three tiers. One promise.", ur: "تین درجے۔ ایک وعدہ۔", roman: "Teen darjay. Ek wada." },
  feat_sub: {
    en: "Must-haves protect you today. The differentiators are what make Medigyo actually useful. The wow tier is where the demo shines.",
    ur: "بنیادی خصوصیات آج حفاظت دیتی ہیں۔ فرق کرنے والی خصوصیات میڈیجیو کو واقعی کارآمد بناتی ہیں۔ آخری درجہ ڈیمو کا اصل رنگ ہے۔",
    roman: "Bunyadi features aaj hifazat deti hain. Farq karne wali features Medigyo ko waqai kaarآمد banati hain. Aakhri darja demo ka asal rang hai.",
  },
  tier_1: { en: "Must-have", ur: "بنیادی", roman: "Bunyadi" },
  tier_2: { en: "Differentiators", ur: "فرق کرنے والی", roman: "Farq karne wali" },
  tier_3: { en: "Wow factor", ur: "حیران کن", roman: "Hairan kun" },

  demo_eyebrow: { en: "Two-minute demo", ur: "دو منٹ کا ڈیمو", roman: "Do minute ka demo" },
  demo_title: { en: "Panadol and Calpol. Same ingredient.", ur: "پیناڈول اور کیلپول۔ ایک ہی ingredient۔", roman: "Panadol aur Calpol. Ek hi ingredient." },
  demo_sub: {
    en: "The fastest way to understand the product is to watch a duplicate catch happen in real time.",
    ur: "پروڈکٹ سمجھنے کا تیز ترین طریقہ یہ ہے کہ دہرایا ہوا ingredient ہوتے دیکھیں۔",
    roman: "Product samajhne ka tez tareen tareeqa yeh hai ke dohraya hua ingredient hotay dekhein.",
  },
  demo_1: { en: "Scan the Panadol strip — brand, strength and expiry appear.", ur: "پیناڈول کا پتہ اسکین کریں — برانڈ، طاقت اور expiry آ جاتی ہے۔", roman: "Panadol ka patta scan karein — brand, strength aur expiry aa jati hai." },
  demo_2: { en: "Scan Calpol — Medigyo says both contain paracetamol. Do not take together.", ur: "کیلپول اسکین کریں — میڈیجیو کہتا ہے دونوں میں paracetamol ہے۔ ساتھ نہ لیں۔", roman: "Calpol scan karein — Medigyo kehta hai dono mein paracetamol hai. Saath na lein." },
  demo_3: { en: "Add Disprin — a bleeding warning appears against a blood thinner.", ur: "ڈسپرین شامل کریں — خون پتلی دوا کے ساتھ خون بہنے کی وارننگ آتی ہے۔", roman: "Disprin shamil karein — khoon patli dawa ke saath khoon behne ki warning aati hai." },
  demo_4: { en: "Open the pharmacist summary and show the whole list on one page.", ur: "فارماسسٹ سمری کھول کر پوری فہرست ایک صفحے پر دکھائیں۔", roman: "Pharmacist summary khol kar poori list ek page par dikhayein." },
  demo_5: { en: "Tap listen — the same answer is spoken in Urdu.", ur: "سننے کا بٹن دبائیں — وہی جواب اردو میں سنائیں۔", roman: "Sunne ka button dabayein — wohi jawab Urdu mein sunayein." },

  safety_eyebrow: { en: "Safety first", ur: "حفاظت پہلے", roman: "Hifazat pehle" },
  safety_title: { en: "Advisory only. Never a replacement for a pharmacist.", ur: "صرف رہنمائی۔ فارماسسٹ کا متبادل نہیں۔", roman: "Sirf rehnumai. Pharmacist ka mutabadil nahi." },
  safety_sub: {
    en: "Medigyo does not claim to detect counterfeit medicine, does not give doses, and never says a combination is 'safe'. It tells you what the data knows — and who to ask.",
    ur: "میڈیجیو جعلی دوا پکڑنے کا دعویٰ نہیں کرتا، خوراک نہیں بتاتا اور کبھی نہیں کہتا کہ کوئی ملاپ 'محفوظ' ہے۔ یہ بتاتا ہے کہ ڈیٹا کیا جانتا ہے — اور کس سے پوچھیں۔",
    roman: "Medigyo jaali dawa pakrne ka dawa nahi karta, khorak nahi batata aur kabhi nahi kehta ke koi milaap 'mehfooz' hai. Yeh batata hai ke data kya jaanta hai — aur kis se poochein.",
  },
  who_eyebrow: { en: "Who it is for", ur: "کس کے لیے ہے", roman: "Kis ke liye hai" },
  who_title: { en: "Built for the family medicine drawer.", ur: "گھر کے دوا کے ڈبے کے لیے۔", roman: "Ghar ke dawa ke dibbay ke liye." },
  who_1: { en: "Elderly parents taking several medicines daily", ur: "بزرگ والدین جو روزانہ کئی دوائیں لیتے ہیں", roman: "Buzurg walidain jo rozana kai dawaiyan lete hain" },
  who_2: { en: "Mothers buying medicines for children", ur: "مائیں جو بچوں کی دوا خریدتی ہیں", roman: "Maayein jo bachon ki dawa kharidti hain" },
  who_3: { en: "Anyone who wants to understand the pack in their own language", ur: "ہر وہ شخص جو پتہ اپنی زبان میں سمجھنا چاہتا ہے", roman: "Har woh shakhs jo patta apni zaban mein samajhna chahta hai" },
  who_4: { en: "Students living away from home", ur: "گھر سے دور رہنے والے طلبہ", roman: "Ghar se door rehne wale talba" },
  who_5: { en: "Caregivers managing a parent's medicines", ur: "والدین کی دوائیں سنبھالنے والے", roman: "Walidain ki dawaiyan sambhalne wale" },
  who_6: { en: "Anyone buying medicine for a neighbour or relative", ur: "پڑوسی یا رشتہ دار کے لیے دوا خریدنے والے", roman: "Padosi ya rishtedar ke liye dawa kharidne wale" },
  who_sub: { en: "One household, many people, one clear list each.", ur: "ایک گھر، بہت لوگ، ہر ایک کی واضح فہرست۔", roman: "Ek ghar, bohat log, har ek ki wazeh fehrist." },
  cmp_eyebrow: { en: "The difference", ur: "فرق", roman: "Farq" },
  cmp_title: { en: "Paper slips vs. a clear answer.", ur: "پرچی بمقابلہ واضح جواب۔", roman: "Parchi bamqabla wazeh jawab." },
  cmp_sub: { en: "Both start with a pack in your hand. Only one tells you what is inside it.", ur: "دونوں ہاتھ میں پیک سے شروع ہوتے ہیں۔ صرف ایک بتاتا ہے اندر کیا ہے۔", roman: "Dono haath mein pack se shuru hote hain. Sirf ek batata hai andar kya hai." },
  cmp_old_title: { en: "Traditional checking", ur: "روایتی طریقہ", roman: "Riwayati tareeqa" },
  cmp_old_tag: { en: "Names · memory · guesswork", ur: "نام · یادداشت · اندازہ", roman: "Naam · yaaddasht · andaza" },
  cmp_old_1: { en: "You read the brand, not the ingredients.", ur: "آپ برانڈ پڑھتے ہیں، اجزاء نہیں۔", roman: "Aap brand parhte hain, ajza nahi." },
  cmp_old_2: { en: "Two packs with the same ingredient look different.", ur: "ایک ہی جز والے دو پیک مختلف لگتے ہیں۔", roman: "Ek hi juz wale do pack mukhtalif lagte hain." },
  cmp_old_3: { en: "Nobody checks interactions between them.", ur: "ان کے آپس کے ملاپ کا خیال کوئی نہیں رکھتا۔", roman: "Un ke aapas ke milaap ka khayal koi nahi rakhta." },
  cmp_old_4: { en: "Expiry is checked only when someone remembers.", ur: "expiry تبھی دیکھی جاتی ہے جب یاد رہے۔", roman: "Expiry tabhi dekhi jati hai jab yaad rahe." },
  cmp_new_title: { en: "With Medigyo", ur: "میڈیجیو کے ساتھ", roman: "Medigyo ke saath" },
  cmp_new_tag: { en: "Ingredients · warnings · history", ur: "اجزاء · انتباہات · ریکارڈ", roman: "Ajza · intibahat · record" },
  cmp_new_1: { en: "Ingredients are read from the pack and shown in plain words.", ur: "اجزاء پیک سے پڑھ کر آسان زبان میں دکھائے جاتے ہیں۔", roman: "Ajza pack se parh kar aasan zaban mein dikhaye jate hain." },
  cmp_new_2: { en: "A repeated ingredient is flagged before the second dose.", ur: "دوسری خوراک سے پہلے دہرایا جز خبردار کرتا ہے۔", roman: "Doosri khorak se pehle dohraya juz khabardar karta hai." },
  cmp_new_3: { en: "Every pair on the list gets a graded interaction note.", ur: "فہرست کے ہر جوڑے کا درجہ بند ملاپ نوٹ ملتا ہے۔", roman: "Fehrist ke har jore ka darja band milaap note milta hai." },
  cmp_new_4: { en: "Batch and expiry are checked on every scan.", ur: "ہر اسکین پر بیچ اور expiry جانچی جاتی ہے۔", roman: "Har scan par batch aur expiry janchi jati hai." },
  cta_title: { en: "Open it. Scan one pack. See for yourself.", ur: "کھولیں۔ ایک پتہ اسکین کریں۔ خود دیکھیں۔", roman: "Kholain. Ek patta scan karein. Khud dekhein." },
  cta_sub: { en: "Free, private and installable on your phone. Nothing to sign up for.", ur: "مفت، نجی اور فون پر انسٹال ہو سکتی ہے۔ کسی رجسٹریشن کی ضرورت نہیں۔", roman: "Muft, naji aur phone par install ho sakti hai. Kisi registration ki zaroorat nahi." },
  footer_tag: { en: "Dawai ka naam nahi, ingredient dekho.", ur: "دوا کا نام نہیں، ingredient دیکھو۔", roman: "Dawai ka naam nahi, ingredient dekho." },
  footer_made: { en: "Made in Pakistan", ur: "پاکستان میں بنایا گیا", roman: "Pakistan mein banaya gaya" },
  footer_disclaimer: {
    en: "Medigyo is an information tool. It is not a doctor or pharmacist, does not diagnose, does not give doses and cannot confirm whether a medicine is genuine. Always check with a qualified professional.",
    ur: "میڈیجیو ایک معلوماتی ٹول ہے۔ یہ ڈاکٹر یا فارماسسٹ نہیں، تشخیص نہیں کرتا، خوراک نہیں بتاتا اور دوا کے اصل ہونے کی تصدیق نہیں کر سکتا۔ ہمیشہ مستند پیشہ ور سے پوچھیں۔",
    roman: "Medigyo ek maloomati tool hai. Yeh doctor ya pharmacist nahi, tashkhees nahi karta, khorak nahi batata aur dawa ke asal hone ki tasdeeq nahi kar sakta. Hamesha mustanad peshawar se poochein.",
  },

  anatomy_eyebrow: { en: "Anatomy of a pack", ur: "پیک کی ساخت", roman: "Pack ki banawat" },
  anatomy_title: { en: "What Medigyo reads, line by line.", ur: "میڈیجیو پیک پر کیا کیا پڑھتا ہے۔", roman: "Medigyo pack par kya kya parhta hai." },
  anatomy_sub: { en: "Scroll a real strip and watch each part get picked up.", ur: "ایک اصلی پتی پر اسکرول کریں اور دیکھیں ہر حصہ کیسے پکڑا جاتا ہے۔", roman: "Ek asli patti par scroll karein aur dekhein har hissa kaise pakra jata hai." },
  anatomy_1_title: { en: "Brand and strength", ur: "برانڈ اور طاقت", roman: "Brand aur strength" },
  anatomy_1_text: { en: "The printed name and the mg on the pack, matched to the ingredient list.", ur: "پیک پر لکھا نام اور mg، اجزاء کی فہرست سے ملا کر۔", roman: "Pack par likha naam aur mg, ajza ki fehrist se mila kar." },
  anatomy_2_title: { en: "Batch and expiry", ur: "بیچ اور تاریخِ اختتام", roman: "Batch aur expiry" },
  anatomy_2_text: { en: "Batch number and expiry are read together, so a near-expiry pack is flagged.", ur: "بیچ نمبر اور expiry ساتھ پڑھے جاتے ہیں، قریب ختم پیک خبردار ہو جاتا ہے۔", roman: "Batch number aur expiry saath parhe jate hain, qareeb khatam pack khabardar ho jata hai." },
  anatomy_3_title: { en: "Ingredients", ur: "اجزاء", roman: "Ajza" },
  anatomy_3_text: { en: "Every active ingredient, so a duplicate across two brands cannot hide.", ur: "ہر فعال جز، تاکہ دو برانڈز میں دہرایا جز چھپ نہ سکے۔", roman: "Har active ingredient, taake do brands mein dohraya juz chhup na sake." },
  anatomy_4_title: { en: "Warnings", ur: "انتباہات", roman: "Warnings" },
  anatomy_4_text: { en: "Duplicate, interaction and caution flags are attached to the same scan.", ur: "دہرایا جز، ملاپ اور احتیاط کے جھنڈے اسی اسکین سے جڑ جاتے ہیں۔", roman: "Dohraya juz, milaap aur ehtiyat ke jhande usi scan se jur jate hain." },
  stats_brands: { en: "Pakistani brands mapped", ur: "پاکستانی برانڈز", roman: "Pakistani brands" },
  stats_interactions: { en: "Interaction pairs checked", ur: "ملائے گئے ملاپ", roman: "Interaction pairs" },
  stats_profiles: { en: "Caution profiles", ur: "احتیاطی پروفائل", roman: "Caution profiles" },
  stats_langs: { en: "Languages", ur: "زبانیں", roman: "Zabanain" },
  scroll_hint: { en: "Scroll", ur: "اسکرول", roman: "Scroll" },

  /* app common */
  member: { en: "Member", ur: "فرد", roman: "Fard" },
  add: { en: "Add", ur: "شامل کریں", roman: "Shamil karein" },
  remove: { en: "Remove", ur: "ہٹائیں", roman: "Hataayein" },
  cancel: { en: "Cancel", ur: "منسوخ", roman: "Mansookh" },
  save: { en: "Save", ur: "محفوظ کریں", roman: "Mehfooz karein" },
  search: { en: "Search", ur: "تلاش", roman: "Talash" },
  search_placeholder: { en: "Type a brand name, e.g. Panadol", ur: "برانڈ کا نام لکھیں، مثلاً Panadol", roman: "Brand ka naam likhein, maslan Panadol" },
  no_results: { en: "No medicine found. Try the generic name.", ur: "کوئی دوا نہیں ملی۔ generic نام آزمائیں۔", roman: "Koi dawa nahi mili. Generic naam azmayein." },
  brand: { en: "Brand", ur: "برانڈ", roman: "Brand" },
  ingredients: { en: "Ingredients", ur: "اجزاء", roman: "Ajza" },
  uses: { en: "What it is used for", ur: "کس کام آتی ہے", roman: "Kis kaam aati hai" },
  caution: { en: "Caution", ur: "احتیاط", roman: "Ehtiyat" },
  expiry: { en: "Expiry", ur: "تاریخِ اختتام", roman: "Expiry" },
  batch: { en: "Batch", ur: "بیچ", roman: "Batch" },
  severity: { en: "Severity", ur: "شدت", roman: "Shiddat" },
  mild: { en: "Mild", ur: "ہلکا", roman: "Halka" },
  moderate: { en: "Moderate", ur: "درمیانہ", roman: "Darmiyana" },
  severe: { en: "Severe", ur: "خطرناک", roman: "Khatarnak" },
  none_found: { en: "None found", ur: "کچھ نہیں ملا", roman: "Kuch nahi mila" },
  loading: { en: "Loading…", ur: "لوڈ ہو رہا ہے…", roman: "Load ho raha hai…" },
  print: { en: "Print", ur: "پرنٹ", roman: "Print" },
  listen: { en: "Listen", ur: "سنیں", roman: "Sunein" },
  stop: { en: "Stop", ur: "روکیں", roman: "Rokein" },
  close: { en: "Close", ur: "بند کریں", roman: "Band karein" },
  disclaimer_short: {
    en: "Advisory only — not a substitute for a doctor or pharmacist.",
    ur: "صرف رہنمائی — ڈاکٹر یا فارماسسٹ کا متبادل نہیں۔",
    roman: "Sirf rehnumai — doctor ya pharmacist ka mutabadil nahi.",
  },
  choose_member: { en: "Whose medicine is this?", ur: "یہ دوا کس کی ہے؟", roman: "Yeh dawa kis ki hai?" },
  add_member: { en: "Add family member", ur: "خاندان کا فرد شامل کریں", roman: "Khandan ka fard shamil karein" },
  member_name: { en: "Name", ur: "نام", roman: "Naam" },
  conditions: { en: "Caution profiles", ur: "احتیاطی پروفائل", roman: "Ehtiyati profile" },

  /* scan */
  scan_title: { en: "Scan a medicine pack", ur: "دوا کا پتہ اسکین کریں", roman: "Dawa ka patta scan karein" },
  scan_sub: {
    en: "Take a clear photo of the strip or box. The text is read on this device.",
    ur: "پتے یا ڈبے کی صاف تصویر لیں۔ متن اسی آلے پر پڑھا جاتا ہے۔",
    roman: "Pattay ya dibbay ki saaf tasveer lein. Matan isi device par parha jata hai.",
  },
  take_photo: { en: "Take photo", ur: "تصویر لیں", roman: "Tasveer lein" },
  upload_photo: { en: "Upload photo", ur: "تصویر اپ لوڈ کریں", roman: "Tasveer upload karein" },
  or_type: { en: "or type the name", ur: "یا نام لکھیں", roman: "ya naam likhein" },
  scanning: { en: "Reading the pack…", ur: "پتہ پڑھا جا رہا ہے…", roman: "Patta parha ja raha hai…" },
  scan_failed: { en: "Could not find a medicine on this pack. Type the name below.", ur: "اس پتے پر دوا نہیں ملی۔ نیچے نام لکھیں۔", roman: "Is pattay par dawa nahi mili. Neeche naam likhein." },
  ocr_text: { en: "Text read from the photo", ur: "تصویر سے پڑھا گیا متن", roman: "Tasveer se parha gaya matan" },
  add_to_list: { en: "Add to my medicines", ur: "میری دوائیوں میں شامل کریں", roman: "Meri dawaiyon mein shamil karein" },
  added: { en: "Added", ur: "شامل ہو گئی", roman: "Shamil ho gayi" },
  candidates: { en: "Did you mean", ur: "کیا آپ کا مطلب ہے", roman: "Kya aap ka matlab hai" },
  enter_manually: { en: "Enter the name manually", ur: "نام خود لکھیں", roman: "Naam khud likhein" },
  adhoc_warning: {
    en: "If the pack cannot be read, the brand name must be typed. Handwritten prescriptions cannot be read yet.",
    ur: "اگر پتہ نہ پڑھا جا سکے تو برانڈ کا نام خود لکھنا ہوگا۔ ہاتھ سے لکھی پرچی ابھی نہیں پڑھی جا سکتی۔",
    roman: "Agar patta na parha ja sake to brand ka naam khud likhna hoga. Haath se likhi parchi abhi nahi parhi ja sakti.",
  },

  /* result */
  expired_warning: { en: "This pack is expired. Do not use it.", ur: "یہ پتہ expiry شدہ ہے۔ استعمال نہ کریں۔", roman: "Yeh patta expiry shuda hai. Istemal na karein." },
  expiring_soon: { en: "Expires within 3 months.", ur: "3 ماہ میں expire ہو رہی ہے۔", roman: "3 maah mein expire ho rahi hai." },
  expiry_ok: { en: "Expiry looks valid.", ur: "Expiry درست لگتی ہے۔", roman: "Expiry durust lagti hai." },
  expiry_unknown: { en: "Expiry not detected — check the pack yourself.", ur: "Expiry نہیں ملی — خود پتہ دیکھیں۔", roman: "Expiry nahi mili — khud patta dekhein." },
  duplicate_warning: { en: "Duplicate ingredient", ur: "دہرایا ہوا ingredient", roman: "Dohraya hua ingredient" },
  duplicate_hint: {
    en: "Another medicine on this list contains the same ingredient. Taking both can mean a double dose.",
    ur: "اس فہرست میں ایک اور دوا میں بھی یہی ingredient ہے۔ دونوں لینے کا مطلب دہری خوراک ہو سکتا ہے۔",
    roman: "Is fehrist mein ek aur dawa mein bhi yehi ingredient hai. Dono lene ka matlab dohri khorak ho sakta hai.",
  },
  interaction_warning: { en: "Known interaction", ur: "معلوم تکراؤ", roman: "Maloom takrao" },
  no_known: { en: "No known interaction found in our data.", ur: "ہمارے ڈیٹا میں کوئی معلوم تکراؤ نہیں ملا۔", roman: "Hamare data mein koi maloom takrao nahi mila." },
  no_known_hint: {
    en: "This does not mean the combination is safe. Still ask a pharmacist.",
    ur: "اس کا مطلب یہ نہیں کہ ملاپ محفوظ ہے۔ پھر بھی فارماسسٹ سے پوچھیں۔",
    roman: "Is ka matlab yeh nahi ke milaap mehfooz hai. Phir bhi pharmacist se poochein.",
  },
  caution_profile: { en: "Caution profile match", ur: "احتیاطی پروفائل سے مطابقت", roman: "Ehtiyati profile se mutabiqat" },
  verify_title: { en: "Verify the pack", ur: "پتہ جانچیں", roman: "Patta jancheain" },
  verify_1: { en: "DRAP registration number is printed and readable", ur: "DRAP رجسٹریشن نمبر درج اور صاف ہے", roman: "DRAP registration number darj aur saaf hai" },
  verify_2: { en: "Batch number and expiry are stamped, not scratched", ur: "بیچ اور expiry مہر شدہ ہیں، کھرچے ہوئے نہیں", roman: "Batch aur expiry muhr shuda hain, khurche hue nahi" },
  verify_3: { en: "Foil, print quality and spelling look consistent", ur: "فوائل، پرنٹ اور ہجے درست لگتے ہیں", roman: "Foil, print aur hijjay durust lagte hain" },
  verify_4: { en: "Buy from a licensed pharmacy and keep the receipt", ur: "لائسنس یافتہ فارمیسی سے خریدیں اور رسید رکھیں", roman: "Licensed pharmacy se khareedein aur receipt rakhein" },
  verify_note: {
    en: "These are checks you can do yourself. Medigyo cannot confirm authenticity.",
    ur: "یہ جانچ آپ خود کر سکتے ہیں۔ میڈیجیو اصل ہونے کی تصدیق نہیں کر سکتا۔",
    roman: "Yeh janch aap khud kar sakte hain. Medigyo asal hone ki tasdeeq nahi kar sakta.",
  },

  /* medicines */
  meds_title: { en: "My medicines", ur: "میری دوائیں", roman: "Meri dawaiyan" },
  meds_sub: { en: "One list per family member, kept only on this device.", ur: "ہر فرد کی الگ فہرست، صرف اسی آلے پر۔", roman: "Har fard ki alag fehrist, sirf isi device par." },
  empty_meds: { en: "No medicines added yet.", ur: "ابھی کوئی دوا شامل نہیں۔", roman: "Abhi koi dawa shamil nahi." },
  empty_hint: { en: "Scan a pack or search a brand to start the list.", ur: "فہرست شروع کرنے کے لیے پتہ اسکین کریں یا برانڈ تلاش کریں۔", roman: "Fehrist shuru karne ke liye patta scan karein ya brand talash karein." },
  go_scan: { en: "Scan a pack", ur: "پتہ اسکین کریں", roman: "Patta scan karein" },
  expiry_expired: { en: "Expired", ur: "Expiry شدہ", roman: "Expired" },
  expiry_soon: { en: "Expiring soon", ur: "جلد ختم", roman: "Jald khatam" },
  expiry_fine: { en: "Valid", ur: "درست", roman: "Durust" },
  check_all: { en: "Check this list", ur: "یہ فہرست جانچیں", roman: "Yeh fehrist jancheain" },

  /* interactions */
  int_title: { en: "Interaction check", ur: "تکراؤ کی جانچ", roman: "Takrao ki janch" },
  int_sub: {
    en: "Every medicine on the selected member's list is checked against every other one.",
    ur: "منتخب فرد کی فہرست کی ہر دوا ہر دوسری دوا کے خلاف جانچی جاتی ہے۔",
    roman: "Muntakhab fard ki fehrist ki har dawa har doosri dawa ke khilaf janchi jati hai.",
  },
  int_none: { en: "No known interaction in our dataset.", ur: "ہمارے ڈیٹا میں کوئی معلوم تکراؤ نہیں۔", roman: "Hamare data mein koi maloom takrao nahi." },
  int_none_hint: { en: "Absence of a warning is not proof of safety. Ask a pharmacist.", ur: "وارننگ نہ ہونا حفاظت کا ثبوت نہیں۔ فارماسسٹ سے پوچھیں۔", roman: "Warning na hona hifazat ka saboot nahi. Pharmacist se poochein." },
  int_empty: { en: "Add at least two medicines to run a check.", ur: "جانچ کے لیے کم از کم دو دوائیں شامل کریں۔", roman: "Janch ke liye kam az kam do dawaiyan shamil karein." },
  int_between: { en: "between", ur: "کے درمیان", roman: "ke darmiyan" },
  duplicate_block: { en: "Same ingredient in more than one medicine", ur: "ایک ہی ingredient ایک سے زیادہ دواؤں میں", roman: "Ek hi ingredient ek se zyada dawaon mein" },

  /* summary */
  sum_title: { en: "Pharmacist summary", ur: "فارماسسٹ سمری", roman: "Pharmacist summary" },
  sum_sub: {
    en: "Hand this page to a pharmacist. It lists the medicines, ingredients, caution profiles and every warning found.",
    ur: "یہ صفحہ فارماسسٹ کو دکھائیں۔ اس میں دوائیں، اجزاء، احتیاطی پروفائل اور ہر وارننگ ہے۔",
    roman: "Yeh page pharmacist ko dikhayein. Is mein dawaiyan, ajza, ehtiyati profile aur har warning hai.",
  },
  prepared_for: { en: "Prepared for", ur: "کے لیے تیار", roman: "ke liye tayyar" },
  generated_on: { en: "Generated on", ur: "بنایا گیا", roman: "Banaya gaya" },
  warnings_found: { en: "Warnings found", ur: "ملی وارننگز", roman: "Mili warnings" },
  show_pharmacist: {
    en: "I am taking these medicines. Please check them together.",
    ur: "میں یہ دوائیں لے رہا/رہی ہوں۔ براہِ کرم انہیں ملا کر جانچیں۔",
    roman: "Main yeh dawaiyan le raha/rahi hoon. Barah-e-karam inhein mila kar jancheain.",
  },
  no_warnings: { en: "No warnings in our dataset for this list.", ur: "اس فہرست کے لیے ہمارے ڈیٹا میں کوئی وارننگ نہیں۔", roman: "Is fehrist ke liye hamare data mein koi warning nahi." },
  member_none: { en: "Add a family member in Settings first.", ur: "پہلے سیٹنگز میں فرد شامل کریں۔", roman: "Pehle settings mein fard shamil karein." },

  /* pharmacy */
  ph_title: { en: "Nearby pharmacies", ur: "قریبی فارمیسیاں", roman: "Qareebi pharmacies" },
  ph_sub: {
    en: "Uses OpenStreetMap. Pharmacy locations are community data and may be incomplete — call before you travel.",
    ur: "OpenStreetMap استعمال ہوتا ہے۔ فارمیسی کے مقام کمیونٹی ڈیٹا ہیں، ادھورے ہو سکتے ہیں — جانے سے پہلے کال کریں۔",
    roman: "OpenStreetMap istemal hota hai. Pharmacy ke maqam community data hain, adhoore ho sakte hain — jaane se pehle call karein.",
  },
  find_nearby: { en: "Find pharmacies near me", ur: "میرے قریب فارمیسیاں تلاش کریں", roman: "Mere qareeb pharmacies talash karein" },
  or_city: { en: "or search a city / area", ur: "یا شہر / علاقہ تلاش کریں", roman: "ya shehar / ilaqa talash karein" },
  city_placeholder: { en: "e.g. Gulshan, Karachi", ur: "مثلاً گلشن، کراچی", roman: "maslan Gulshan, Karachi" },
  locate: { en: "Use my location", ur: "میرا مقام استعمال کریں", roman: "Mera maqam istemal karein" },
  searching: { en: "Searching…", ur: "تلاش جاری…", roman: "Talash jari…" },
  no_pharmacies: { en: "No pharmacies found nearby. Try a wider area.", ur: "قریب کوئی فارمیسی نہیں ملی۔ وسیع علاقہ آزمائیں۔", roman: "Qareeb koi pharmacy nahi mili. Wasee ilaqa azmayein." },
  results_near: { en: "pharmacies found", ur: "فارمیسیاں ملیں", roman: "pharmacies mili" },
  open_map: { en: "Open in maps", ur: "نقشے میں کھولیں", roman: "Naqshay mein kholain" },
  location_denied: { en: "Location permission was declined. Search a city instead.", ur: "مقام کی اجازت نہیں دی گئی۔ شہر تلاش کریں۔", roman: "Maqam ki ijazat nahi di gayi. Shehar talash karein." },
  cached_note: { en: "Saved from an earlier search on this device.", ur: "اسی آلے کی پچھلی تلاش سے محفوظ۔", roman: "Isi device ki pichli talash se mehfooz." },

  /* settings */
  set_title: { en: "Settings", ur: "سیٹنگز", roman: "Settings" },
  profile_section: { en: "Family members", ur: "خاندان کے افراد", roman: "Khandan ke afraad" },
  cond_hint: { en: "Select the profiles that apply. They add extra cautions.", ur: "جو پروفائل لاگو ہوں منتخب کریں۔ یہ اضافی احتیاطیں دیتے ہیں۔", roman: "Jo profile lagoo hon muntakhab karein. Yeh izafi ehtiyatain deti hain." },
  voice_section: { en: "Voice", ur: "آواز", roman: "Awaaz" },
  voice_hint: { en: "Read answers aloud. Urdu voice availability depends on the device.", ur: "جوابات بلند آواز میں پڑھیں۔ اردو آواز ہر آلے پر نہیں ہوتی۔", roman: "Jawabat buland awaaz mein parhein. Urdu awaaz har device par nahi hoti." },
  privacy_section: { en: "Privacy and data", ur: "نجی معلومات اور ڈیٹا", roman: "Niji maloomat aur data" },
  privacy_hint: {
    en: "All data is stored in this browser only. There is no account and no server.",
    ur: "تمام ڈیٹا صرف اسی براؤزر میں محفوظ ہے۔ کوئی اکاؤنٹ اور سرور نہیں۔",
    roman: "Tamaam data sirf isi browser mein mehfooz hai. Koi account aur server nahi.",
  },
  delete_all: { en: "Delete all my data", ur: "میرا سارا ڈیٹا حذف کریں", roman: "Mera saara data delete karein" },
  confirm_delete: { en: "Delete everything? This cannot be undone.", ur: "سب کچھ حذف کریں؟ یہ واپس نہیں ہوگا۔", roman: "Sab kuch delete karein? Yeh wapas nahi hoga." },
  deleted: { en: "All data deleted.", ur: "سارا ڈیٹا حذف ہو گیا۔", roman: "Saara data delete ho gaya." },
  about_section: { en: "About Medigyo", ur: "میڈیجیو کے بارے میں", roman: "Medigyo ke baare mein" },
  about_text: {
    en: "A local-first medicine ingredient checker. Built with React, Tesseract.js and OpenStreetMap. No paid APIs.",
    ur: "دواؤں کے اجزاء کی جانچ، پہلے آپ کے آلے پر۔ React، Tesseract.js اور OpenStreetMap سے بنا۔ کوئی پیڈ API نہیں۔",
    roman: "Dawaon ke ajza ki janch, pehle aap ke device par. React, Tesseract.js aur OpenStreetMap se bana. Koi paid API nahi.",
  },
  reports_section: { en: "Suspicious medicine report", ur: "مشکوک دوا کی رپورٹ", roman: "Mashkook dawa ki report" },
  reports_hint: {
    en: "Reports are saved on this device only. Medigyo cannot confirm authenticity — take the pack and receipt to a licensed pharmacy or DRAP.",
    ur: "رپورٹ صرف اسی آلے پر محفوظ ہوتی ہے۔ میڈیجیو اصل ہونے کی تصدیق نہیں کر سکتا — پتہ اور رسید لائسنس یافتہ فارمیسی یا DRAP کو دکھائیں۔",
    roman: "Report sirf isi device par mehfooz hoti hai. Medigyo asal hone ki tasdeeq nahi kar sakta — patta aur receipt licensed pharmacy ya DRAP ko dikhayein.",
  },
  report_placeholder: { en: "What looked wrong? (print, spelling, seal, seller…)", ur: "کیا غلط لگا؟ (پرنٹ، ہجے، سیل، دکاندار…)", roman: "Kya ghalat laga? (print, hijjay, seal, dukandar…)" },
  submit_report: { en: "Save report", ur: "رپورٹ محفوظ کریں", roman: "Report mehfooz karein" },
  report_saved: { en: "Report saved on this device.", ur: "رپورٹ اسی آلے پر محفوظ ہو گئی۔", roman: "Report isi device par mehfooz ho gayi." },
};

export const LANGS: { id: Lang; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English" },
  { id: "ur", label: "Urdu", native: "اردو" },
  { id: "roman", label: "Roman Urdu", native: "Roman Urdu" },
];

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  tx: (value: L) => string;
  dir: "ltr" | "rtl";
};

const I18nContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "medigyo.lang";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    return saved && ["en", "ur", "roman"].includes(saved) ? saved : "en";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "ur" ? "ur" : "en";
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("font-urdu", lang === "ur");
  }, [lang]);

  const value = useMemo<Ctx>(() => {
    const t = (key: string) => {
      const entry = d[key];
      if (!entry) return key;
      return entry[lang] || entry.en;
    };
    const tx = (v: L) => v[lang] || v.en;
    return {
      lang,
      setLang: setLangState,
      t,
      tx,
      dir: lang === "ur" ? "rtl" : "ltr",
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
