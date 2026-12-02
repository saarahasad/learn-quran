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
        body: "Two people: one أَنْتُمَا for a man and a woman.\nهُمَا went: ذَهَبَا. هُمَا, two women: ذَهَبَتَا. أَنْتُمَا: ذَهَبْتُمَا.\nThere is no separate “we two”. Use نَحْنُ.\nPresent: يَذْهَبَانِ and تَذْهَبَانِ. Command: اِذْهَبَا.",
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
      headers: ["", "هُمَا", "هُمَا feminine / أَنْتُمَا"],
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
    title: "The grammar, in order",
    titleAr: "الخُلاصَةُ",
    focus: "These charts are the whole course, arranged as grammar rather than as lesson numbers. Read down the page. Then close it and sit the paper.",
    rules: [
      {
        title: "How to use the charts",
        body: "Name the family first, then read across for the ending.\nEach chart is one family.\nThe checks under the charts ask the same rules.",
      },
    ],
    tables: [
      {
        title: "1. Three kinds of word",
        titleAr: "أَقْسَامُ الكَلِمَة",
        align: "start",
        headers: ["Kind · النَّوْع", "What it does", "Example · مِثَال"],
        rows: [
          ["Noun · اِسْم", "It takes مرفوع, منصوب, or مجرور", "طَالِبٌ"],
          ["Verb · فِعْل", "The ending tells you who did it", "ذَهَبَ"],
          ["Particle · حَرْف", "One job, and it does not decline", "فِي"],
        ],
      },
      {
        title: "2. Which case the job takes",
        titleAr: "العَلَامَةُ الأَصْلِيَّة",
        align: "start",
        headers: ["The job", "The sign · العَلَامَة", "Example · مِثَال"],
        rows: [
          ["Starting noun, doer, khabar · مُبْتَدَأ، فَاعِل، خَبَر", "مرفوع is a ضَمَّة", "الطَّالِبُ مُجْتَهِدٌ"],
          ["Object, after كَمْ, ism of إِنَّ, single khabar of كَانَ", "منصوب is a فَتْحَة", "رَأَيْتُ الطَّالِبَ"],
          ["After a preposition, or the second noun of idafa", "مجرور is a كَسْرَة", "مَرَرْتُ بِالطَّالِبِ"],
        ],
      },
      {
        title: "3. When the ending is not a short vowel",
        titleAr: "العَلَامَاتُ الفَرْعِيَّة",
        align: "start",
        headers: ["Family · النَّوْع", "The sign · العَلَامَة", "Example · مِثَال"],
        rows: [
          ["Ordinary noun · اِسْم", "مرفوع is a ضَمَّة, often with تَنْوِين", "كِتَابٌ"],
          ["Dual · المُثَنَّى", "مرفوع is انِ. منصوب and مجرور are يْنِ", "كِتَابَانِ"],
          ["Sound masculine plural, and 20–90 · جَمْعُ المُذَكَّر", "مرفوع is ونَ. Otherwise ينَ", "مُسْلِمُونَ"],
          ["Sound feminine plural · جَمْعُ المُؤَنَّث", "مرفوع is اتُ. منصوب and مجرور are اتِ", "الطَّالِبَاتُ"],
          ["Bare diptote · مَمْنُوعٌ بِلَا أَلِفٍ وَلَام", "No تَنْوِين. مجرور is one فَتْحَة", "إِلَى عُثْمَانَ"],
          ["Diptote with ال, or itself mudaaf", "مجرور is a كَسْرَة again. Still no تَنْوِين", "فِي المَسَاجِدِ"],
          ["أَب، أَخ، ذُو in idafa · الأَسْمَاءُ الخَمْسَة", "مرفوع is وَاو. منصوب is أَلِف. مجرور is يَاء", "أَبُوكَ"],
          ["قَبْلُ and بَعْدُ with the noun gone", "Built on a ضَمَّة", "مِنْ قَبْلُ"],
        ],
      },
      {
        title: "4. Which nouns are diptotes",
        titleAr: "المَمْنُوعُ مِنَ الصَّرْف",
        align: "start",
        headers: ["The shape · الوَزْن", "Example · مِثَال"],
        rows: [
          ["A feminine name, or a masculine name with ة", "فَاطِمَةُ"],
          ["A name on أَلِف and نُون, and a فَعْلَان adjective", "عُثْمَانُ"],
          ["The pattern أَفْعَلُ", "أَحْمَدُ"],
          ["A foreign name", "إِبْرَاهِيمُ"],
          ["Broken plural on مَفَاعِل or مَفَاعِيل", "مَسَاجِدُ"],
          ["The plural فَعْلَى", "مَرْضَى"],
          ["The exception. Three letters, middle سُكُون", "نُوحٌ"],
        ],
      },
      {
        title: "5. The sentence",
        titleAr: "الجُمْلَة",
        align: "start",
        headers: ["Sentence · الجُمْلَة", "The rule", "Example · مِثَال"],
        rows: [
          ["Nominal · جُمْلَةٌ اِسْمِيَّة", "It starts with a noun. That noun and the khabar are مرفوع", "الطَّالِبُ مُجْتَهِدٌ"],
          ["Verbal · جُمْلَةٌ فِعْلِيَّة", "The doer is مرفوع. The object is منصوب. The verb stays singular if the noun follows", "كَتَبَ الطَّالِبُ الدَّرْسَ"],
          ["إِنَّ and her sisters", "The ism is منصوب. The khabar is مرفوع. قَالَ takes إِنَّ", "إِنَّ المُعَلِّمَ جَدِيدٌ"],
          ["كَانَ، لَا يَزَالُ، لَيْسَ", "The ism is مرفوع. A single-word khabar is منصوب", "كَانَ الجَوُّ بَارِدًا"],
          ["The adjective · النَّعْت", "It follows the noun and matches it", "الكِتَابُ الجَدِيدُ"],
        ],
      },
      {
        title: "6. The number",
        titleAr: "العَدَد",
        align: "start",
        headers: ["Range · النَّوْع", "The rule", "Example · مِثَال"],
        rows: [
          ["كَمْ", "One word, indefinite, منصوب. Never a plural", "كَمْ كِتَابًا؟"],
          ["1–2", "Agrees, and comes after the noun", "طَالِبٌ وَاحِدٌ"],
          ["3–10", "Opposite gender. A masculine noun keeps ة. The noun is plural مجرور", "ثَلَاثَةُ طُلَّابٍ"],
          ["11–12", "Both halves agree. One word, منصوب", "أَحَدَ عَشَرَ طَالِبًا"],
          ["13–19", "The first half is opposite. One word, منصوب", "ثَلَاثَةَ عَشَرَ طَالِبًا"],
          ["20–90", "One form. One word, منصوب", "عِشْرُونَ طَالِبًا"],
          ["21–99", "The units, then وَ, then the ten. One word, منصوب", "وَاحِدٌ وَعِشْرُونَ طَالِبًا"],
          ["100 and 1000", "One form. One word, مجرور", "مِئَةُ طَالِبٍ"],
          ["200 and 2000", "A dual, and the نُون drops", "مِئَتَا كِتَابٍ"],
        ],
      },
      {
        title: "7. The number’s own ending",
        titleAr: "إِعْرَابُ العَدَد",
        align: "start",
        headers: ["Range", "What changes", "Example · مِثَال"],
        rows: [
          ["3–10", "The number takes the case of its job. The noun stays مجرور", "خَمْسَةَ كُتُبٍ"],
          ["11 and 13–19", "Both halves stay on a فَتْحَة, even after a preposition", "بِخَمْسَةَ عَشَرَ رِيَالًا"],
          ["12", "Only the first half declines. عَشَرَ stays on a فَتْحَة", "اِثْنَيْ عَشَرَ طَالِبًا"],
          ["20–90", "ونَ when مرفوع. ينَ when منصوب or مجرور", "عِشْرِينَ طَالِبًا"],
          ["Eight, masculine, 3–10", "The ة stays", "ثَمَانِيَةُ طُلَّابٍ"],
          ["Eight, feminine, 3–10", "The يَاء has no vowel", "ثَمَانِي طَالِبَاتٍ"],
          ["Twenty-eight, feminine, مرفوع", "The يَاء drops", "ثَمَانٍ وَعِشْرُونَ طَالِبَةً"],
        ],
      },
      {
        title: "8. The past verb",
        titleAr: "أَمْثِلَةُ الفِعْلِ المَاضِي",
        align: "start",
        headers: ["Who · الضَّمِير", "The ending · العَلَامَة", "Example · مِثَال"],
        rows: [
          ["He · هُوَ", "No extra letter", "ذَهَبَ"],
          ["She · هِيَ", "تْ. A كَسْرَة before ال is only for pronunciation", "ذَهَبَتْ"],
          ["I · أَنَا", "تُ. This is the doer, not case", "ذَهَبْتُ"],
          ["You, man · أَنْتَ", "تَ", "ذَهَبْتَ"],
          ["You, woman · أَنْتِ", "تِ", "ذَهَبْتِ"],
          ["We · نَحْنُ", "نَا", "ذَهَبْنَا"],
          ["You, men · أَنْتُمْ", "تُمْ", "ذَهَبْتُمْ"],
          ["You, women · أَنْتُنَّ", "تُنَّ", "ذَهَبْتُنَّ"],
          ["Two men · هُمَا", "ا", "ذَهَبَا"],
          ["Two women · هُمَا", "تَا", "ذَهَبَتَا"],
          ["You two · أَنْتُمَا", "تُمَا", "ذَهَبْتُمَا"],
          ["They, men · هُمْ", "وا. The أَلِف after the وَاو is silent", "ذَهَبُوا"],
          ["They, women · هُنَّ", "نَ", "ذَهَبْنَ"],
          ["A noun after the verb", "The verb stays singular", "ذَهَبَ الطُّلَّابُ"],
          ["The object pronoun · ضَمِيرُ النَّصْب", "It sticks to the verb", "رَأَيْتُهُ"],
        ],
      },
      {
        title: "9. The present, in three moods",
        titleAr: "أَحْوَالُ المُضَارِع",
        align: "start",
        headers: ["Mood · الحَالَة", "The sign · العَلَامَة", "Example · مِثَال"],
        rows: [
          ["The prefix · حَرْفُ المُضَارَعَة", "أَ، تَ، يَ، or نَ", "يَكْتُبُ"],
          ["Indicative · الرَّفْع", "A ضَمَّة, or the نُون stays", "يَكْتُبُونَ"],
          ["Subjunctive · النَّصْب", "A فَتْحَة, or the نُون drops. After أَنْ and لَنْ", "لَنْ يَكْتُبَ"],
          ["Jussive · الجَزْم", "A سُكُون, or the نُون drops. After لَمْ and لَا of prohibition", "لَمْ يَكْتُبْ"],
          ["Feminine plural · نُونُ النِّسْوَة", "The نُون never drops", "يَكْتُبْنَ"],
          ["The five verbs · الأَفْعَالُ الخَمْسَة", "The نُون drops in النَّصْب and الجَزْم", "لَمْ يَكْتُبُوا"],
        ],
      },
      {
        title: "10. Command and prohibition",
        titleAr: "الأَمْرُ وَالنَّهْي",
        align: "start",
        headers: ["Form · النَّوْع", "How it is built", "Example · مِثَال"],
        rows: [
          ["Command · الأَمْر", "From the jussive. Drop the present prefix and the ضَمَّة", "اُكْتُبْ"],
          ["هَمْزَة with a ضَمَّة", "The next letter has a ضَمَّة", "اُكْتُبْ"],
          ["هَمْزَة with a كَسْرَة", "The next letter does not have a ضَمَّة", "اِجْلِسْ"],
          ["لَا with a ضَمَّة", "Does not. The verb stays مرفوع", "لَا يَذْهَبُ"],
          ["لَا with a سُكُون", "Do not. The verb is مجزوم", "لَا تَذْهَبْ"],
          ["Mithaal command · أَمْرُ المِثَال", "No هَمْزَةُ وَصْل", "قِفْ"],
        ],
      },
      {
        title: "11. Weak and doubled verbs",
        titleAr: "أَمْثِلَةُ الفِعْلِ المُعْتَلّ",
        align: "start",
        headers: ["Kind · النَّوْع", "Where it is weak", "Example · مِثَال"],
        rows: [
          ["Mithaal · المِثَال", "The first letter. The present already dropped it", "قِفْ"],
          ["Hollow, ضَمَّة family · الأَجْوَف", "The middle letter drops", "لَمْ يَقُلْ"],
          ["Hollow, كَسْرَة family · الأَجْوَف", "The middle letter drops", "لَمْ يَسِرْ"],
          ["Defective, وَاو · النَّاقِص", "The last letter drops. A short ضَمَّة remains", "اُدْعُ"],
          ["Defective, يَاء · النَّاقِص", "The last letter drops. A short كَسْرَة remains", "اِبْكِ"],
          ["Defective, أَلِف · النَّاقِص", "The last letter drops. A short فَتْحَة remains", "اِنْسَ"],
          ["Doubled · المُضَعَّف", "Jussive and command take a فَتْحَة, not a سُكُون", "لَمْ يَحُجَّ"],
        ],
      },
      {
        title: "12. Particles that look alike",
        titleAr: "حُرُوفٌ تَتَشَابَهُ",
        align: "start",
        headers: ["You see · الحَرْف", "Read it as", "Example · مِثَال"],
        rows: [
          ["مَا before a past verb", "Did not", "مَا ذَهَبَ"],
          ["لَا with a ضَمَّة", "Does not", "لَا يَذْهَبُ"],
          ["لَا with a سُكُون", "Do not", "لَا تَذْهَبْ"],
          ["لَنْ", "Will not. The verb takes a فَتْحَة", "لَنْ يَذْهَبَ"],
          ["لَمْ", "Did not. The verb takes a سُكُون", "لَمْ يَذْهَبْ"],
          ["لَمَّا with a present", "Not yet. Jussive", "لَمَّا يَذْهَبْ"],
          ["لَمَّا with a past", "When", "لَمَّا دَخَلَ جَلَسَ"],
          ["إِنَّ", "Indeed, and after قَالَ. The ism is منصوب", "قَالَ إِنَّ الدَّرْسَ سَهْلٌ"],
          ["أَنَّ", "That, after other verbs. The ism is منصوب", "عَرَفْتُ أَنَّ الدَّرْسَ سَهْلٌ"],
          ["أَنْ", "That, or in order to. The verb is منصوب", "أُرِيدُ أَنْ أَذْهَبَ"],
          ["نَعَمْ", "Yes, and it agrees", "نَعَمْ"],
          ["بَلَى", "Yes, and it overturns a negative question", "بَلَى"],
          ["أَمْ", "Or, inside a question", "أَزَيْدٌ أَمْ عَمْرٌو؟"],
          ["أَوْ", "Or, inside a statement", "جَاءَ زَيْدٌ أَوْ عَمْرٌو"],
        ],
      },
    ],

    examples: [
      { ar: "خَمْسَةُ كُتُبٍ / خَمْسُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طَالِبًا / إِحْدَى عَشْرَةَ طَالِبَةً / مِئَةُ رِيَالٍ", en: "Say the range, then the gender, then the noun’s case." },
      { ar: "لَا يَذْهَبُ / لَا تَذْهَبْ / لَمْ يَذْهَبْ / لَنْ يَذْهَبَ / أَنْ يَذْهَبَ", en: "ضَمَّة، سُكُون، سُكُون، فَتْحَة، فَتْحَة." },
    ],
    traps: ["Opening the paper on the first option that looks familiar. Name the rule, then choose."],
    checks: [
      ask("Singular منصوب noun belongs to:", ["11–99", "3–10", "100 and 1000", "1 and 2 only"], 0, "3–10 are plural مجرور. 100 and 1000 are singular مجرور."),
      ask("The نُون that never drops is:", ["the feminine plural نُون", "the نُون of يذهبون", "the نُون of the dual", "نُون الوِقَايَة only"], 0, "يذهبن and تذهبن keep the نُون in every mood."),
      ask("A diptote after إِلَى, with no ال and no idafa, ends in:", ["a single فَتْحَة", "تَنْوِين with a كَسْرَة", "a ضَمَّة", "the dual ان"], 0, "That is the مجرور of a diptote."),
    ],
    paper: ask(
      "Which sentence breaks a rule from this page?",
      ["لَمْ يَذْهَبَ الطَّالِبُ.", "لَنْ يَذْهَبَ الطَّالِبُ.", "لَا يَذْهَبُ الطَّالِبُ.", "خَمْسُ طَالِبَاتٍ فِي الفَصْلِ."],
      0,
      "لم takes a سُكُون: لَمْ يَذْهَبْ. A فَتْحَة belongs to لن and أن.",
    ),
  },
];
