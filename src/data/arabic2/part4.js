/** Lessons 30–36 and the one-page summary. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART4 = [
  {
    id: "l30",
    n: "30",
    title: "كَانَ, father, and brother",
    titleAr: "كَانَ وَالأَبُ وَالأَخُ",
    focus: "كَانَ keeps the subject مرفوع and makes a single-word predicate منصوب.",
    rules: [
      {
        title: "كَانَ and لَا يَزَالُ",
        body: "كَانَ and لَا يَزَالُ: ism مرفوع. A single-word khabar is منصوب.\nبِلَالٌ مَرِيضٌ becomes كَانَ بِلَالٌ مَرِيضًا.\nA phrase stays a phrase: كَانَ المُعَلِّمُ فِي الفَصْلِ.\nA clause stays a clause: كَانَتْ زَيْنَبُ تَقْرَأُ.",
      },
      {
        title: "Father and brother",
        body: "أَب and أَخ in idafa: waw, alif, yaa.\nمرفوع أَبُوكَ. منصوب أَبَاكَ. مجرور أَبِيكَ.\nذُو is the same family: ذُو، ذَا، ذِي.",
      },
      {
        title: "قَبْلُ and the plural فَعْلَى",
        body: "When قبل or بعد loses its noun, it is built on damma: مِنْ قَبْلُ، مِنْ بَعْدُ.\nWith the noun present it is ordinary: قَبْلَ الأَذَانِ.\nThe plural فَعْلَى is a diptote: مَرْضَى، قَتْلَى، أَسْرَى، جَرْحَى.",
      },
    ],
    examples: [
      { ar: "كَانَ الجَوُّ بَارِدًا، وَلَا يَزَالُ بَارِدًا.", en: "It was cold, and it is still cold." },
      { ar: "أَيْنَ أَبُوكَ؟ رَأَيْتُ أَبَاكَ. سَلَّمْتُ عَلَى أَبِيكَ.", en: "Waw, alif, yaa." },
    ],
    traps: [
      "كَانَ الطَّالِبَ مَرِيضٌ. The ism stays مرفوع. The khabar takes the fatḥa.",
      "مِنْ قَبْلِ when the following noun is gone. The ending is then damma: مِنْ قَبْلُ.",
    ],
    checks: [
      ask("كَانَتْ زَيْنَبُ …", ["مَرِيضَةً", "مَرِيضَةٌ", "مَرِيضَةٍ", "مَرِيضَةُ"], 0, "Single-word khabar of kaana is منصوب."),
      ask("“I know your father” is:", ["أَعْرِفُ أَبَاكَ", "أَعْرِفُ أَبُوكَ", "أَعْرِفُ أَبِيكَ", "أَعْرِفُ أَبَكَ"], 0, "منصوب of أب in idafa is أبا."),
      ask("مَرْضَى takes no tanween because it is:", ["a diptote plural on فَعْلَى", "the dual of مريض", "a verb", "after ال"], 0, "This plural pattern is a diptote."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["لَا يَزَالُ المُدِيرُ مُعَلِّمًا.", "لَا يَزَالُ المُدِيرَ مُعَلِّمٌ.", "كَانَ أَبِيكَ طَبِيبًا.", "ذَهَبْتُ مِنْ قَبْلِ، with the noun omitted."],
      0,
      "Ism مرفوع, single-word khabar منصوب. أب as a مرفوع ism would be أبوك. Omitted قبل is مِنْ قَبْلُ.",
    ),
  },
  {
    id: "l31",
    n: "31",
    title: "Weak verbs, and the mithaal",
    titleAr: "الفِعْلُ المِثَالُ",
    focus: "Name the weak letter’s seat. If it is the first letter, the present usually drops it.",
    rules: [
      {
        title: "Faa, ayn, lam",
        body: "Name the root from فَعَلَ: faa, ayn, lam. Waw or yaa in the root makes the verb weak.\nFirst letter: وَقَفَ، وَزَنَ.\nMiddle letter: قَالَ، سَارَ.\nLast letter: دَعَا، بَكَى.\nMiddle and last: رَوَى.",
      },
      {
        title: "The mithaal present",
        body: "A weak first letter drops in the present.\nوَزَنَ يَزِنُ. وَقَفَ يَقِفُ.\nThe command needs no hamzat al-wasl: زِنْ، قِفْ، ضَعْ.",
      },
      {
        title: "The diminutive",
        body: "The diminutive makes a noun small: وَلَدٌ وُلَيْدٌ.\nهَا هُوَ ذَا here he is. هَا هِيَ ذِي here she is. هَا أَنَا ذَا here I am.\nذَهَابٌ is the masdar of ذَهَبَ.",
      },
    ],
    examples: [
      { ar: "قِفْ هُنَا، وَضَعِ الكِتَابَ.", en: "Commands of mithaal verbs. No wasl alif." },
      { ar: "هَا أَنَا ذَا.", en: "Here I am." },
    ],
    traps: ["يَوْزِنُ. The waw of this mithaal does not stay in the present.", "اِزِنْ. The command is زِنْ."],
    checks: [
      ask("وَقَفَ is weak in:", ["the first root letter", "the second", "the third", "all three"], 0, "That is the mithaal."),
      ask("The present of وَزَنَ is:", ["يَزِنُ", "يَوْزِنُ", "يَزْنُ", "وَزَنَ"], 0, "The waw drops."),
      ask("The diminutive of وَلَدٌ is:", ["وُلَيْدٌ", "أَوْلَادٌ", "وِلْدٌ", "وَلِيدٌ"], 0, "The diminutive is a small or affectionate form, not the plural."),
    ],
    paper: ask(
      "Command of يَضَعُ:",
      ["ضَعْ", "اِضَعْ", "وَضَعَ", "يَوْضَعُ"],
      0,
      "The present already dropped the waw and starts with a vowel, so the command does too.",
    ),
  },
  {
    id: "l32",
    n: "32",
    title: "Hollow verbs",
    titleAr: "الفِعْلُ الأَجْوَفُ",
    focus: "The middle weak letter drops when the ending has a vowel. The first letter then shows which family the verb is.",
    rules: [
      {
        title: "Where they come from",
        body: "A vowelled ending drops the middle letter of a hollow verb.\nPresent with damma: the first letter takes damma. قُلْتُ.\nOtherwise the first letter takes kasra: سِرْتُ، نِمْتُ.\nAn unvowelled ending keeps the alif: قَالُوا، قَالَتْ.",
      },
      {
        title: "Jussive and command",
        body: "Jussive and command drop the middle letter: لَمْ يَقُلْ، قُلْ.\nThe same four forms: يَقُلْ، تَقُلْ، أَقُلْ، نَقُلْ.\nFeminine plurals keep it: يَقُلْنَ.\nظَنَّ takes two objects: ظَنَنْتُ الجَوَّ بَارِدًا.",
      },
    ],
    examples: [
      { ar: "قُلْتُ، وَسِرْتُ، وَنِمْتُ.", en: "Damma only for the يقول family." },
      { ar: "لَمْ يَقُلْ شَيْئًا.", en: "Jussive hollow: the alif is gone." },
    ],
    traps: ["قَالْتُ. The alif cannot stay in front of a vowelled ending.", "لَمْ يَقُولْ. The jussive drops the waw."],
    checks: [
      ask("“I said” is:", ["قُلْتُ", "قَلْتُ", "قِلْتُ", "قَالْتُ"], 0, "يقول has damma, so the past with ت takes damma."),
      ask("“I walked” is:", ["سِرْتُ", "سُرْتُ", "سَرْتُ", "سَارْتُ"], 0, "يسير has kasra, so the first letter takes kasra."),
      ask("The command of يَنَامُ is:", ["نَمْ", "اِنَمْ", "نَامْ", "يَنَمْ"], 0, "The middle letter drops, and the word already starts with a vowel."),
    ],
    paper: ask(
      "Choose the set.",
      ["قُلْتُ / سِرْتُ / لَمْ يَقُلْ", "قِلْتُ / سُرْتُ / لَمْ يَقُولْ", "قَالْتُ / سَارْتُ / لَمْ قَالَ", "قُلْتَ meaning “I” / نَامْتُ / يَقُلْنَ with the waw deleted"],
      0,
      "Damma for قال, kasra for سار, and the jussive drops the weak letter.",
    ),
  },
  {
    id: "l33",
    n: "33",
    title: "Defective verbs",
    titleAr: "الفِعْلُ النَّاقِصُ",
    focus: "A weak last letter becomes alif in the past, and it drops whenever it would have sukoon.",
    rules: [
      {
        title: "The past",
        body: "Before a vowelled ending, the weak letter comes back.\nدَعَوْتُ. بَكَيْتُ. نَسِيتُ.\nThey, men, drop it: دَعَوْا، بَكَوْا، نَسُوا.\nShe drops it: دَعَتْ، بَكَتْ.",
      },
      {
        title: "The present, jussive, and command",
        body: "Present: يَدْعُو، يَبْكِي، يَنْسَى.\nJussive and command drop the weak letter and leave a short vowel.\nلَمْ يَدْعُ، اُدْعُ. لَمْ يَبْكِ، اِبْكِ. لَمْ يَنْسَ، اِنْسَ.",
      },
    ],
    examples: [
      { ar: "دَعَوْتُ اللهَ، وَلَمْ يَنْسَنِي.", en: "The weak letter returns with ت, and drops in the jussive." },
      { ar: "اُدْعُ رَبَّكَ.", en: "Command. The waw is gone. A damma remains." },
    ],
    traps: [
      "لَمْ يَدْعُوْ with the waw still written. The jussive ends in a short damma.",
      "نَسِوُا. The kasra cannot sit before the plural waw. The vowel becomes damma: نَسُوا.",
    ],
    checks: [
      ask("“She wept” is:", ["بَكَتْ", "بَكَاتْ", "بَكَيْتْ", "بَكْتُ"], 0, "Feminine singular past drops the weak letter."),
      ask("Jussive of يَبْكِي is:", ["لَمْ يَبْكِ", "لَمْ يَبْكِي", "لَمْ يَبْكُ", "لَمْ بَكَى"], 0, "The yaa drops and a kasra remains."),
      ask("“I forgot” is:", ["نَسِيتُ", "نَسَوْتُ", "نَسُوتُ", "نَسْتُ"], 0, "With a vowelled ending the yaa returns, because the middle vowel was kasra."),
    ],
    paper: ask(
      "Choose the command set.",
      ["اُدْعُ / اِبْكِ / اِنْسَ", "اُدْعُو / اِبْكِي / اِنْسَى", "دَعَا / بَكَى / نَسِيَ", "اِدْعُ / اُبْكِ / اُنْسَ"],
      0,
      "The weak letter drops. Damma remains for the waw-verb, kasra for the yaa-verb, fatḥa for the alif-verb.",
    ),
  },
  {
    id: "l34",
    n: "34",
    title: "The doubled verb",
    titleAr: "الفِعْلُ المُضَعَّفُ",
    focus: "The second and third root letters are the same. They separate in front of a vowelled ending.",
    rules: [
      {
        title: "What it is",
        body: "A doubled verb merges two identical letters: حَجَّ was حَجَجَ.\nA vowelled ending separates them: حَجَجْتُ. شَمِمْتُ.\nAn unvowelled ending keeps them merged: حَجُّوا.",
      },
      {
        title: "Jussive and command",
        body: "Jussive of a doubled verb takes fatḥa, not sukoon: لَمْ يَحُجَّ.\nCommand: the same fatḥa, and no hamzat al-wasl. حُجَّ.\nFeminine plural separates the letters: يَحْجُجْنَ.",
      },
      {
        title: "When, never, and thanks",
        body: "لَمَّا plus a past verb can mean when. With a present, “when” is عِنْدَمَا.\nقَطُّ strengthens a past negation. أَبَدًا strengthens a future negation.\nThe polite refusal keeps the thanks: لَا، وَشُكْرًا.",
      },
    ],
    examples: [
      { ar: "حَجَجْتُ، وَلَمْ يَحُجَّ، وَحُجَّ.", en: "Separated past, fatḥa in the jussive, fatḥa in the command." },
      { ar: "لَا، وَشُكْرًا.", en: "No, and thank you." },
    ],
    traps: ["لَمْ يَحْجُجْ with sukoon if the paper wants the merged form. This course uses لَمْ يَحُجَّ.", "لَا شُكْرًا. That negates the thanks."],
    checks: [
      ask("“I performed Hajj” is:", ["حَجَجْتُ", "حَجَّتُ", "حَجَجُوا", "حُجَّتُ"], 0, "A vowelled ending separates the two letters."),
      ask("“He has not performed Hajj” is:", ["لَمْ يَحُجَّ", "لَمْ يَحُجُّ", "لَمْ حَجَّ", "لَمْ يَحْجُجُ"], 0, "Jussive of a doubled verb takes fatḥa, not sukoon."),
      ask("“When I entered, I sat” uses:", ["لَمَّا with the past", "لَمَّا with the meaning “not yet”", "عِنْدَمَا only", "لَمْ"], 0, "This lamma means “when”, and it takes the past. Not-yet lamma takes the jussive present."),
    ],
    paper: ask(
      "Choose the polite refusal.",
      ["لَا، وَشُكْرًا.", "لَا شُكْرًا.", "شُكْرًا لَا.", "لَنْ شُكْرًا."],
      0,
      "The waw keeps the thanks affirmative. لا شكرًا would mean there is no thanks.",
    ),
  },
  {
    id: "l35",
    n: "35",
    title: "The dual pronouns",
    titleAr: "ضَمَائِرُ المُثَنَّى",
    focus: "One second-person dual for masculine and feminine. The dual noon drops in the subjunctive and the jussive.",
    rules: [
      {
        title: "Past and present",
        body: "Two people: one “you” form for both genders.\nThey went: هُمَا ذَهَبَا. They, women: هُمَا ذَهَبَتَا. You two: ذَهَبْتُمَا.\nThere is no “we” for two. Use نَحْنُ.\nPresent: يَذْهَبَانِ and تَذْهَبَانِ. Command: اِذْهَبَا.",
      },
      {
        title: "The five verbs, completed",
        body: "The five verbs keep their noon when ordinary, and drop it in the subjunctive and the jussive.\nيَذْهَبُونَ، تَذْهَبُونَ، تَذْهَبِينَ، يَذْهَبَانِ، تَذْهَبَانِ.\nأَنْ يَذْهَبَا. لَمْ يَذْهَبَا. Those two look the same.",
      },
      {
        title: "The loose dual pronouns",
        body: "Loose dual pronouns take the case of their job.\nمرفوع: هُمَا، أَنْتُمَا. First person, two speakers: نَحْنُ.\nمجرور: كِتَابُهُمَا. منصوب: رَأَيْتُهُمَا.\nمَا اسْمَاكُمَا؟ asks two people their names.",
      },
    ],
    table: {
      headers: ["", "They, masculine", "They, feminine / you two"],
      rows: [
        ["Past", "ذَهَبَا", "ذَهَبَتَا / ذَهَبْتُمَا"],
        ["Present", "يَذْهَبَانِ", "تَذْهَبَانِ"],
        ["Subjunctive or jussive", "يَذْهَبَا", "تَذْهَبَا"],
        ["Command", "—", "اِذْهَبَا"],
      ],
    },
    examples: [
      { ar: "اِذْهَبَا يَا أَخَوَانِ، وَاذْهَبَا يَا أُخْتَانِ.", en: "One command for both." },
      { ar: "لَمْ تَذْهَبَا.", en: "You two did not go. The noon is gone." },
    ],
    traps: ["A separate feminine “you two” in the past. أَنْتُمَا has one verb: ذَهَبْتُمَا."],
    checks: [
      ask("“You two went”, feminine, is:", ["ذَهَبْتُمَا", "ذَهَبْتُنَّ", "ذَهَبَتَا", "تَذْهَبَانِ"], 0, "Second person dual is one form. ذهبتا is “they”, feminine."),
      ask("لَمْ … “the two students go”", ["يَذْهَبَا", "يَذْهَبَانِ", "يَذْهَبُوا", "ذَهَبَا"], 0, "Jussive drops the dual noon."),
      ask("“I saw them both” is:", ["رَأَيْتُهُمَا", "رَأَيْتُهُمْ", "رَأَيْتُكُمَا", "هُمَا رَأَيْتُ"], 0, "Third person dual object is هما."),
    ],
    paper: ask(
      "Which pair is indicative, then subjunctive?",
      ["يَكْتُبَانِ / أَنْ يَكْتُبَا", "يَكْتُبَا / أَنْ يَكْتُبَانِ", "يَكْتُبُونَ / أَنْ يَكْتُبَانِ", "كَتَبَا / يَكْتُبَا"],
      0,
      "The noon is the indicative. أن removes it.",
    ),
  },
  {
    id: "l36",
    n: "36",
    title: "The adjective",
    titleAr: "النَّعْتُ",
    focus: "The adjective follows the noun, and it matches it in four things.",
    rules: [
      {
        title: "The four matches",
        body: "The adjective follows the noun and matches it: definite or not, gender, number, and case.\nهٰذَا كِتَابٌ جَدِيدٌ.\nهٰذَا الكِتَابُ الجَدِيدُ.\nرَأَيتُ المُعَلِّمَ الجَدِيدَ.\nA dual noun takes a dual adjective: أَخَوَانِ كَبِيرَانِ.",
      },
    ],
    examples: [
      { ar: "الطَّالِبَةُ الجَدِيدَةُ فِي الفَصْلِ.", en: "Definite, feminine, singular, مرفوع. All four match." },
      { ar: "سَأَلْتُ المُعَلِّمَةَ الجَدِيدَةَ.", en: "Both منصوب." },
    ],
    traps: [
      "Putting the adjective first, as in English.",
      "Matching the meaning and missing the case. If the noun is مجرور, the adjective is مجرور.",
    ],
    checks: [
      ask("“A new teacher”, object of “I saw”:", ["مُعَلِّمًا جَدِيدًا", "مُعَلِّمٌ جَدِيدٌ", "المُعَلِّمَ الجَدِيدَ", "جَدِيدًا مُعَلِّمًا"], 0, "Indefinite, masculine, singular, منصوب, noun first."),
      ask("مِنَ المُعَلِّمِ …", ["الجَدِيدِ", "الجَدِيدَ", "الجَدِيدُ", "جَدِيدٍ"], 0, "The noun is definite and مجرور, so the adjective is too."),
      ask("The adjective in Arabic:", ["follows the noun", "precedes the noun", "is always منصوب", "never agrees in case"], 0, "The noun comes first."),
    ],
    paper: ask(
      "Choose the phrase.",
      ["أَخَوَانِ كَبِيرَانِ", "أَخَوَانِ كَبِيرَيْنِ", "كَبِيرَانِ أَخَوَانِ", "أَخَوَانٍ كَبِيرَانِ"],
      0,
      "مرفوع dual noun, so a مرفوع dual adjective, and the noun comes first.",
    ),
  },
  {
    id: "cram",
    n: "⧉",
    title: "One-page summary",
    titleAr: "الخُلاصَةُ",
    focus: "Read this after the lessons. It gathers what you have just learned. Then sit the paper with it closed.",
    rules: [
      {
        title: "Numbers",
        body: "Six ranges. Say the range, then the noun.\n1–2 agree, and they follow the noun.\n3–10 opposite. Noun plural مجرور.\n11–12 agree in both halves. Noun one word, منصوب.\n13–19: first half opposite, second agrees. Noun one word, منصوب.\nTens: one form, ون or ين. Noun one word, منصوب.\n100 and 1000: one form. Noun one word, مجرور.\n12 declines in the first half only. 11 and 13–19 stay on fatḥa.",
      },
      {
        title: "Particles that look alike",
        body: "Learn each particle by the one job you might mix up.\nمَا past negation, or a question, or “that which”.\nلَا present, damma stays. Prohibition, sukoon.\nلَنْ future, and fatḥa. لَمْ past negative, jussive. لَمَّا not yet.\nبَلَى overturns a negative question. نَعَمْ agrees with it.\nإِنَّ after قَالَ. أَنَّ after other verbs. أَنْ plus fatḥa.\nأَمْ “or” in a question. أَوْ “or” in a statement.",
      },
      {
        title: "The verb",
        body: "Past ending = the doer. Noun after the verb: verb stays singular.\nPresent starts with أ ت ي ن.\nOrdinary: damma, or the noon stays.\nSubjunctive: fatḥa, or the noon drops.\nJussive: sukoon, or the noon drops.\nWomen’s noon never drops.\nCommand: drop ت and the damma. Hollow and defective drop the weak letter. Doubled verbs take fatḥa.",
      },
      {
        title: "Case families",
        body: "Say the family, then the ending.\nDiptote: no tanween. مجرور is one fatḥa, unless ال or idafa.\nSound feminine plural: kasra for منصوب and مجرور.\nSound masculine plural and the tens: ون مرفوع, ين otherwise.\nDual: ان مرفوع, ين otherwise.\nأَب and أَخ: waw, alif, yaa.\nإِنَّ: ism منصوب, khabar مرفوع.\nكَانَ، لَيْسَ، لَا يَزَالُ: ism مرفوع, khabar منصوب.\nAdjective: follows, and matches.",
      },
    ],
    examples: [
      { ar: "خَمْسَةُ كُتُبٍ / خَمْسُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طَالِبًا / إِحْدَى عَشْرَةَ طَالِبَةً / مِئَةُ رِيَالٍ", en: "Say the range, then the gender, then the noun’s case." },
      { ar: "لَا يَذْهَبُ / لَا تَذْهَبْ / لَمْ يَذْهَبْ / لَنْ يَذْهَبَ / أَنْ يَذْهَبَ", en: "Damma, sukoon, sukoon, fatḥa, fatḥa." },
    ],
    traps: ["Opening the paper on the first option that looks familiar. Name the rule, then choose."],
    checks: [
      ask("Singular منصوب noun belongs to:", ["11–99", "3–10", "100 and 1000", "1 and 2 only"], 0, "3–10 are plural مجرور. 100 and 1000 are singular مجرور."),
      ask("The noon that never drops is:", ["the feminine plural noon", "the noon of يذهبون", "the noon of the dual", "noon al-wiqayah only"], 0, "يذهبن and تذهبن keep the noon in every mood."),
      ask("A diptote after إِلَى, with no ال and no idafa, ends in:", ["a single fatḥa", "tanween kasra", "damma", "the dual ان"], 0, "That is the مجرور of a diptote."),
    ],
    paper: ask(
      "Which sentence breaks a rule from this page?",
      ["لَمْ يَذْهَبَ الطَّالِبُ.", "لَنْ يَذْهَبَ الطَّالِبُ.", "لَا يَذْهَبُ الطَّالِبُ.", "خَمْسُ طَالِبَاتٍ فِي الفَصْلِ."],
      0,
      "لم takes sukoon: لَمْ يَذْهَبْ. Fatḥa belongs to لن and أن.",
    ),
  },
];
