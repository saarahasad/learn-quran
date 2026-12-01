/** Lessons 25–29. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART3B = [
  {
    id: "l25",
    n: "25",
    title: "The dual in all three cases",
    titleAr: "إِعْرَابُ المُثَنَّى",
    focus: "مرفوع dual ends in انِ. منصوب and مجرور end in ينِ.",
    rules: [
      {
        title: "The endings",
        body: "Dual: ان when مرفوع. ين when منصوب or مجرور.\nمرفوع: كِتَابَانِ، أُخْتَانِ.\nمنصوب and مجرور: كِتَابَيْنِ، أُخْتَيْنِ.\nأَيْنَ المُعَلِّمَانِ؟ رَأَيْتُ المُعَلِّمَيْنِ. سَلَّمْتُ عَلَى المُعَلِّمَيْنِ.",
      },
      {
        title: "One of the two",
        body: "One of the two, then the other.\nMasculine: أَحَدُهُمَا … وَالآخَرُ.\nFeminine: إِحْدَاهُمَا … وَالأُخْرَى.",
      },
    ],
    examples: [
      { ar: "أُرِيدُ رِيَالَيْنِ.", en: "I want two riyals. منصوب dual." },
      { ar: "هٰذَانِ الرِّيَالانِ لِي.", en: "These two riyals are mine. مرفوع dual." },
    ],
    traps: ["Leaving انِ on a dual object. After a verb the ending is ينِ."],
    checks: [
      ask("“I have two brothers” is:", ["لِي أَخَوَانِ", "لِي أَخَوَيْنِ", "لِي أَخَوَانٌ", "لِي أُخْتَانِ"], 0, "After لي the noun is مرفوع, so ان."),
      ask("رَأَيْتُ …", ["طَالِبَيْنِ", "طَالِبَانِ", "طَالِبَيْنٌ", "طُلَّابَانِ"], 0, "Object, so the منصوب dual."),
      ask("Feminine “one of them … and the other” is:", ["إِحْدَاهُمَا … وَالأُخْرَى", "أَحَدُهُمَا … وَالآخَرُ", "إِحْدَى … وَعِشْرُونَ", "هُمَا … وَأُخْرَى"], 0, "إحداهما والأخرى is the feminine pair."),
    ],
    paper: ask(
      "سَلَّمْتُ عَلَى …",
      ["المُدِيرَيْنِ", "المُدِيرَانِ", "المُدِيرِينَ", "المُدِيرَتَانِ"],
      0,
      "After a preposition the dual is مجرور, ending in ين. The last option is feminine مرفوع.",
    ),
  },
  {
    id: "l26",
    n: "26",
    title: "لَمْ and لَمَّا, the three moods",
    titleAr: "جَزْمُ المُضَارِعِ",
    focus: "لَمْ and لَمَّا turn the present into a past negative and make it jussive. لَمَّا means “not yet”.",
    rules: [
      {
        title: "What لَمْ does",
        body: "لَمْ makes a past negative, and the verb is jussive.\nDamma drops: لَمْ يَذْهَبْ، لَمْ تَذْهَبْ، لَمْ أَذْهَبْ، لَمْ نَذْهَبْ.\nThe five-verb noon drops: لَمْ يَذْهَبُوا، لَمْ تَذْهَبِي.\nWomen’s noon stays: يَذْهَبْنَ، تَذْهَبْنَ.\nBefore hamzat al-wasl, add kasra: لَمْ يَكْتُبِ الطَّالِبُ.",
      },
      {
        title: "لَمَّا",
        body: "لَمَّا means not yet. It is jussive, and the time is past.\nلَمَّا أَشْرَبِ القَهْوَةَ.\nThe verb may be left out in the answer: هَلْ رَجَعَ أَبُوكَ؟ لَمَّا.",
      },
      {
        title: "The three moods",
        body: "Three moods. Learn the sign, then the word that causes it.\nIndicative: damma, or the noon stays.\nSubjunctive: fatḥa, or the noon drops. After أَنْ، لَنْ, and “in order to”.\nJussive: sukoon, or the noon drops. After لَمْ، لَمَّا, and prohibition.\nOn the noon-verbs, subjunctive and jussive look the same.",
      },
    ],
    table: {
      headers: ["Mood", "يَذْهَبُ", "يَذْهَبُونَ"],
      rows: [
        ["Indicative", "يَذْهَبُ", "يَذْهَبُونَ"],
        ["Subjunctive", "أَنْ يَذْهَبَ", "أَنْ يَذْهَبُوا"],
        ["Jussive", "لَمْ يَذْهَبْ", "لَمْ يَذْهَبُوا"],
      ],
    },
    examples: [
      { ar: "لَمْ أَفْهَمِ الدَّرْسَ.", en: "I did not understand the lesson. Kasra before ال." },
      { ar: "هَلْ خَرَجَ الطُّلَّابُ؟ لَمَّا.", en: "Not yet." },
    ],
    traps: [
      "لَمْ يَذْهَبَ with fatḥa. That fatḥa is for أن and لن. لم wants sukoon.",
      "Answering “not yet” with لَمْ alone. The word for “not yet” is لَمَّا.",
    ],
    checks: [
      ask("“She did not go” is:", ["لَمْ تَذْهَبْ", "لَمْ تَذْهَبَ", "مَا تَذْهَبُ", "لَمَّا ذَهَبَتْ"], 0, "لم plus jussive present, feminine ta."),
      ask("هَلْ كَتَبْتَ الوَاجِبَ؟ “Not yet” is:", ["لَمَّا", "لَمْ", "لَنْ", "لَا"], 0, "لما can stand alone as the answer."),
      ask("On يَذْهَبُونَ, subjunctive and jussive:", ["look the same: the noon drops", "take fatḥa and sukoon on the noon", "keep the noon", "become past verbs"], 0, "The mood difference is visible on يذهب, not on the noon-forms."),
    ],
    paper: ask(
      "Choose the jussive.",
      ["لَمْ يَكْتُبُوا الرِّسَالَةَ.", "لَنْ يَكْتُبُوا الرِّسَالَةَ.", "لَمْ يَكْتُبُونَ الرِّسَالَةَ.", "أَنْ يَكْتُبُوا الرِّسَالَةَ."],
      0,
      "لم is the jussive particle, and the noon drops. لن and أن are subjunctive even when the noon-form looks the same.",
    ),
  },
  {
    id: "l27",
    n: "27",
    title: "Noun, verb, and particle",
    titleAr: "أَنْوَاعُ الكَلِمَةِ",
    focus: "Every Arabic word is a noun, a verb, or a particle. مَهْلًا means wait. لَا … وَلَا is neither … nor.",
    rules: [
      {
        title: "Three kinds",
        body: "Every word is a noun, a verb, or a particle.\nNoun: names something. Can take tanween, ال, or a preposition.\nVerb: has a time and a doer. كَتَبَ، يَكْتُبُ، اُكْتُبْ.\nParticle: needs another word, and has no tense of its own.",
      },
      {
        title: "Two expressions",
        body: "مَا … وَلَا means neither … nor.\nمَا عِنْدِي قَلَمٌ وَلَا كِتَابٌ.\nمَهْلًا means wait.\nFeminine plural relatives: اللَّاتِي and اللَّائِي.",
      },
    ],
    examples: [
      { ar: "الكِتَابُ عَلَى المَكْتَبِ.", en: "Noun, particle, noun. The sentence is nominal." },
      { ar: "مَا أَكَلْتُ خُبْزًا وَلَا لَحْمًا.", en: "I ate neither bread nor meat." },
    ],
    traps: ["Calling فِي a noun because it translates as a word with meaning. It is a particle."],
    checks: [
      ask("In ذَهَبَ الطَّالِبُ إِلَى الفَصْلِ the particle is:", ["إِلَى", "ذَهَبَ", "الطَّالِبُ", "الفَصْلِ"], 0, "إلى has no tense and joins two nouns in meaning. ذهب is the verb."),
      ask("مَهْلًا means:", ["wait, take it easy", "not yet", "only", "because"], 0, "It calms the listener."),
      ask("“Neither tea nor coffee” uses:", ["لَا … وَلَا", "أَوْ … أَوْ", "أَمْ … أَمْ", "لَمَّا … لَمَّا"], 0, "The pair is لا ولا."),
    ],
    paper: ask(
      "Which sentence is verbal?",
      ["يَقْرَأُ الوَلَدُ القِصَّةَ.", "القِصَّةُ جَمِيلَةٌ.", "هٰذَا قَلَمٌ.", "المُعَلِّمُ فِي الفَصْلِ."],
      0,
      "It starts with a verb. The others start with a noun.",
    ),
  },
  {
    id: "l28",
    n: "28",
    title: "The sound masculine plural, and the tens",
    titleAr: "جَمْعُ المُذَكَّرِ وَأَلْفَاظُ العُقُودِ",
    focus: "A sound masculine plural ends in ون when it is مرفوع, and in ين when it is منصوب or مجرور. Twenty, thirty, and the other tens copy that same ending, and they use one form for men and for women.",
    rules: [
      {
        title: "The plural",
        body: "Sound masculine plural: ون when مرفوع. ين when منصوب or مجرور.\nخَرَجَ المُعَلِّمُونَ.\nرَأَيتُ المُعَلِّمِينَ. ذَهَبْتُ إِلَى المُعَلِّمِينَ.\nThere is no fatḥa and no kasra on this plural. ون or ين is the whole sign.",
      },
      {
        title: "20 to 90",
        body: "20 to 90 use one form for both genders, and they decline like ون and ين.\nمرفوع عِشْرُونَ. منصوب and مجرور عِشْرِينَ.\nThe noun after the ten is one word, منصوب: عِشْرُونَ طَالِبًا، عِشْرُونَ طَالِبَةً.\nYou saw them: رَأَيْتُ عِشْرِينَ مُعَلِّمًا.\nAfter a preposition the ten is مجرور, and the noun stays منصوب: بِعِشْرِينَ رِيَالًا.",
      },
      {
        title: "21 to 29 with a feminine noun",
        body: "21 and 22 agree. From 23 the first half takes the opposite look.\nFeminine 21: إِحْدَى وَعِشْرُونَ طَالِبَةً.\nFeminine 22 مرفوع: اِثْنَتَانِ وَعِشْرُونَ. منصوب or مجرور: اِثْنَتَيْنِ وَعِشْرِينَ.\nFeminine 23 to 29 drop ة: ثَلَاثٌ وَعِشْرُونَ طَالِبَةً.\nThe noun stays one word, منصوب.\nTwo past verbs negated together use لَا: لَا أَكَلَ وَلَا شَرِبَ.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "The tens, مرفوع. One form for men and women. The noun is one word, منصوب.",
          rows: [
            { n: "20", ar: "عِشْرُونَ طَالِبًا", en: "twenty male students" },
            { n: "20", ar: "عِشْرُونَ طَالِبَةً", en: "twenty female students. Same ten." },
            { n: "30", ar: "ثَلَاثُونَ طَالِبَةً", en: "thirty" },
            { n: "40", ar: "أَرْبَعُونَ طَالِبًا", en: "forty" },
            { n: "50", ar: "خَمْسُونَ طَالِبًا", en: "fifty" },
            { n: "60", ar: "سِتُّونَ طَالِبًا", en: "sixty" },
            { n: "70", ar: "سَبْعُونَ طَالِبًا", en: "seventy" },
            { n: "80", ar: "ثَمَانُونَ طَالِبًا", en: "eighty" },
            { n: "90", ar: "تِسْعُونَ طَالِبًا", en: "ninety" },
          ],
        },
        {
          label: "21 to 29 with female students. 21 and 22 agree. From 23 the first half drops ة.",
          rows: [
            { n: "21", ar: "إِحْدَى وَعِشْرُونَ طَالِبَةً", en: "twenty-one" },
            { n: "22", ar: "اِثْنَتَانِ وَعِشْرُونَ طَالِبَةً", en: "twenty-two, مرفوع" },
            { n: "23", ar: "ثَلَاثٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-three. No ة." },
            { n: "24", ar: "أَرْبَعٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-four" },
            { n: "25", ar: "خَمْسٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-five" },
            { n: "26", ar: "سِتٌّ وَعِشْرُونَ طَالِبَةً", en: "twenty-six" },
            { n: "27", ar: "سَبْعٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-seven" },
            { n: "28", ar: "ثَمَانٍ وَعِشْرُونَ طَالِبَةً", en: "twenty-eight. مرفوع drops the yaa." },
            { n: "29", ar: "تِسْعٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-nine" },
          ],
        },
      ],
    },
    examples: [
      { ar: "فِي القَاعَةِ ثَلَاثُونَ طَالِبَةً.", en: "There are thirty female students in the hall. Thirty is مرفوع, so it keeps ون. A feminine noun does not change the ten. The student is one word, and it is منصوب." },
      { ar: "نَجَحَتْ إِحْدَى وَعِشْرُونَ طَالِبَةً.", en: "Twenty-one female students passed. One agrees, so it is إحدى. Twenty is مرفوع. The student is one word, and it is منصوب." },
    ],
    traps: [
      "People write ثَلَاثَةٌ وَعِشْرُونَ طَالِبَةً for twenty-three female students. طالبة is feminine, so from 3 to 9 the number drops ة. The right form is ثَلَاثٌ وَعِشْرُونَ طَالِبَةً.",
      "People write عِشْرُونَ طَالِبَاتٍ, with a plural after twenty. A ten does not take a plural. The noun is one word and منصوب: عِشْرُونَ طَالِبَةً.",
    ],
    checks: [
      ask("“I saw the teachers” is:", ["رَأَيْتُ المُعَلِّمِينَ", "رَأَيْتُ المُعَلِّمُونَ", "رَأَيْتُ المُعَلِّمِينُ", "رَأَيْتُ المُعَلِّمَاتَ"], 0, "Sound masculine plural, منصوب, ends in ين."),
      ask("Forty female students, مرفوع:", ["أَرْبَعُونَ طَالِبَةً", "أَرْبَعُونَ طَالِبَاتٍ", "أَرْبَعَةٌ وَطَالِبَةً", "أَرْبَعِينَ طَالِبَةً"], 0, "The ten is مرفوع and has one form. The noun is singular منصوب."),
      ask("Twenty-three female students, مرفوع:", ["ثَلَاثٌ وَعِشْرُونَ طَالِبَةً", "ثَلَاثَةٌ وَعِشْرُونَ طَالِبَةً", "ثَلَاثَ عَشْرَةَ طَالِبَةً", "ثَلَاثٌ وَعِشْرُونَ طَالِبَاتٍ"], 0, "3–9 oppose the feminine noun, so no ة. The noun stays singular."),
    ],
    paper: ask(
      "اِشْتَرَيْتُ الكِتَابَ بِـ … رِيَالًا. “seventy”",
      ["سَبْعِينَ", "سَبْعُونَ", "سَبْعَةٍ", "سَبْعِينَ رِيَالَاتٍ"],
      0,
      "After ب the ten is مجرور: ين. The counted noun is already رِيَالًا.",
    ),
  },
  {
    id: "l29",
    n: "29",
    title: "The whole number system",
    titleAr: "قَوَاعِدُ العَدَدِ",
    focus: "Every number question is three decisions, in this order. First, is the thing masculine or feminine? Second, which range is the number in? Third, is the number itself مرفوع, منصوب, or مجرور? The chart after the rules is the whole system on one page.",
    rules: [
      {
        title: "Gender",
        body: "Decide the gender of the thing first. That fixes the number.\n1 and 2 agree, and they follow the noun.\n3 to 10 take the opposite look. Masculine keeps ة. Feminine drops ة.\n11 and 12 agree in both halves.\n13 to 19: first half opposite, second half agrees.\nTens, 100, and 1000 do not change for gender.\n200 and 2000 are duals, and the noon drops: مِئَتَا، أَلْفَا.",
      },
      {
        title: "The counted noun",
        body: "The range fixes the noun.\n3 to 10: plural, مجرور. خَمْسَةُ كُتُبٍ.\n11 to 99: one word, منصوب. أَحَدَ عَشَرَ كَوْكَبًا.\n100 and 1000: one word, مجرور. مِئَةُ طَالِبٍ. أَلْفُ رِيَالٍ.",
      },
      {
        title: "The number’s own case",
        body: "Last, give the number the case its job needs.\n1 and 2 follow the noun.\n3 to 10 decline normally: خَمْسَةُ، خَمْسَةَ، خَمْسَةِ. The noun stays مجرور.\n11 and 13 to 19 stay on fatḥa.\n12 declines only in the first half: اِثْنَا or اِثْنَيْ. عَشَرَ stays on fatḥa.",
      },
    ],
    forms: {
      title: "How a number in each range looks",
      groups: [
        {
          label: "One phrase for each range, so you can see the shape before the chart.",
          rows: [
            { n: "1", ar: "طَالِبٌ وَاحِدٌ", en: "1 agrees, and it follows the noun." },
            { n: "3", ar: "ثَلَاثَةُ طُلَّابٍ", en: "3 to 10, masculine: ة, plural مجرور." },
            { n: "3", ar: "ثَلَاثُ طَالِبَاتٍ", en: "3 to 10, feminine: no ة." },
            { n: "11", ar: "أَحَدَ عَشَرَ طَالِبًا", en: "11 and 12 agree. One word, منصوب." },
            { n: "13", ar: "ثَلَاثَةَ عَشَرَ طَالِبًا", en: "13 to 19. First half has ة." },
            { n: "20", ar: "عِشْرُونَ طَالِبًا", en: "The tens. One form. One word, منصوب." },
            { n: "100", ar: "مِئَةُ طَالِبٍ", en: "100. One word, مجرور." },
            { n: "1000", ar: "أَلْفُ رِيَالٍ", en: "1000. One word, مجرور." },
          ],
        },
      ],
    },
    table: {
      headers: ["Range", "Gender", "The noun"],
      rows: [
        ["1–2", "agrees, adjective", "the noun’s own case"],
        ["3–10", "opposite", "plural مجرور"],
        ["11–12", "both halves agree", "singular منصوب"],
        ["13–19", "first opposite, second agrees", "singular منصوب"],
        ["20–90", "one form", "singular منصوب"],
        ["100, 1000", "one form", "singular مجرور"],
      ],
    },
    examples: [
      { ar: "عِنْدِي مِئَةُ رِيَالٍ، وَأَلْفُ دُولَارٍ.", en: "I have a hundred riyals and a thousand dollars. مئة and ألف are مرفوع. Each counted noun is one word, and it is مجرور." },
      { ar: "هٰذَا القَلَمُ بِخَمْسَةَ عَشَرَ رِيَالًا.", en: "This pen is for fifteen riyals. Both halves stay on a fatḥa after ب. ريال is one word, and it is منصوب." },
      { ar: "ذَهَبْتُ إِلَى اثْنَتَيْ عَشْرَةَ مَدِينَةً.", en: "I went to twelve cities. إلى makes twelve مجرور, so it becomes اثنتي عشرة. The city is one word, and it is منصوب." },
    ],
    traps: [
      "Choosing the vowel before you name the range. Ask which range it is, then ask whether the number is مرفوع, منصوب, or مجرور.",
      "People write مِئَةُ طَالِبًا, with the student منصوب. After 100 the noun is مجرور, because مئة is joined to it. The right phrase is مِئَةُ طَالِبٍ.",
    ],
    checks: [
      ask("After أَلْف the noun is:", ["singular مجرور", "plural مجرور", "singular منصوب", "dual"], 0, "100 and 1000 take a singular مجرور."),
      ask("“I want fifteen riyals” — the number is:", ["built on fatḥa, and it does not change", "مرفوع because riyals are the point", "a sound plural", "an adjective"], 0, "13–19 do not decline. 12 is the exception."),
      ask("مِئَتَا كِتَابٍ drops the noon because:", ["the dual is mudaaf", "200 is a diptote", "books are feminine", "the sentence is a question"], 0, "A dual mudaaf drops ن, like اثنا."),
    ],
    paper: ask(
      "Which row is fully right?",
      [
        "خَمْسُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طَالِبًا / مِئَةُ دُولَارٍ",
        "خَمْسَةُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طُلَّابٍ / مِئَةُ دُولَارًا",
        "خَمْسُ سَيَّارَةً / إِحْدَى عَشَرَ طَالِبًا / أَلْفُ كُتُبٍ",
        "خَمْسَةُ سَيَّارَاتًا / اِثْنَا عَشَرَ طَالِبٍ / مِئَةِ دُولَارٍ",
      ],
      0,
      "Feminine 5 has no ة and a plural مجرور. 11 masculine agrees and takes a singular منصوب. 100 takes a singular مجرور.",
    ),
  },
];
