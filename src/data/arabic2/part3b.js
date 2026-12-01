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
    focus: "Nominative dual ends in انِ. Accusative and genitive end in ينِ.",
    rules: [
      {
        title: "The endings",
        body: "A singular noun uses damma, fatḥa, and kasra. The dual does not. Nominative: كِتَابَانِ، أُخْتَانِ. Accusative: كِتَابَيْنِ، أُخْتَيْنِ. Genitive: كِتَابَيْنِ، أُخْتَيْنِ. أَيْنَ المُعَلِّمَانِ؟ رَأَيْتُ المُعَلِّمَيْنِ. سَلَّمْتُ عَلَى المُعَلِّمَيْنِ.",
      },
      {
        title: "One of the two",
        body: "Masculine: أَحَدُهُمَا … وَالآخَرُ. Feminine: إِحْدَاهُمَا … وَالأُخْرَى. لِي أَخَوَانِ، أَحَدُهُمَا طَبِيبٌ وَالآخَرُ مُهَنْدِسٌ. لِي أُخْتَانِ، إِحْدَاهُمَا مُعَلِّمَةٌ وَالأُخْرَى مُمَرِّضَةٌ.",
      },
    ],
    examples: [
      { ar: "أُرِيدُ رِيَالَيْنِ.", en: "I want two riyals. Accusative dual." },
      { ar: "هٰذَانِ الرِّيَالانِ لِي.", en: "These two riyals are mine. Nominative dual." },
    ],
    traps: ["Leaving انِ on a dual object. After a verb the ending is ينِ."],
    checks: [
      ask("“I have two brothers” is:", ["لِي أَخَوَانِ", "لِي أَخَوَيْنِ", "لِي أَخَوَانٌ", "لِي أُخْتَانِ"], 0, "After لي the noun is nominative, so ان."),
      ask("رَأَيْتُ …", ["طَالِبَيْنِ", "طَالِبَانِ", "طَالِبَيْنٌ", "طُلَّابَانِ"], 0, "Object, so the accusative dual."),
      ask("Feminine “one of them … and the other” is:", ["إِحْدَاهُمَا … وَالأُخْرَى", "أَحَدُهُمَا … وَالآخَرُ", "إِحْدَى … وَعِشْرُونَ", "هُمَا … وَأُخْرَى"], 0, "إحداهما والأخرى is the feminine pair."),
    ],
    paper: ask(
      "سَلَّمْتُ عَلَى …",
      ["المُدِيرَيْنِ", "المُدِيرَانِ", "المُدِيرِينَ", "المُدِيرَتَانِ"],
      0,
      "After a preposition the dual is genitive, ending in ين. The last option is feminine nominative.",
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
        body: "لَمْ يَذْهَبْ means “he did not go”. It does two things: the time becomes past, and the verb is jussive. The four damma-verbs drop the damma: لَمْ يَذْهَبْ، لَمْ تَذْهَبْ، لَمْ أَذْهَبْ، لَمْ نَذْهَبْ. The five-verb noon drops: لَمْ يَذْهَبُوا، لَمْ تَذْهَبِي. Nothing changes in يَذْهَبْنَ and تَذْهَبْنَ. Before hamzat al-wasl, add kasra: لَمْ يَكْتُبِ الطَّالِبُ.",
      },
      {
        title: "لَمَّا",
        body: "لَمَّا is also jussive and also past, with the meaning “he has not done it yet”: لَمَّا أَشْرَبِ القَهْوَةَ. The verb may be dropped in the answer: هَلْ رَجَعَ أَبُوكَ؟ لَمَّا. Use لَمَّا, not a colloquial “not yet”.",
      },
      {
        title: "The three moods",
        body: "Indicative: damma, or the noon stays. Nothing is forcing the verb. Subjunctive: fatḥa, or the noon drops, after أَنْ، لَنْ، and the lam of purpose. Jussive: sukoon, or the noon drops, after لَمْ، لَمَّا، and the لَا of prohibition. The difference between subjunctive and jussive shows on the four damma-verbs. On the noon-verbs both moods just drop the noon.",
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
        body: "A noun names something and can take tanween, ال, or a preposition: كِتَابٌ، المَدْرَسَةُ. A verb takes time and a subject: كَتَبَ، يَكْتُبُ، اُكْتُبْ. A particle needs another word and has no tense of its own: فِي، مِنْ، هَلْ، لَمْ، وَ. A nominal sentence starts with a noun. A verbal sentence starts with a verb.",
      },
      {
        title: "Two expressions",
        body: "مَا عِنْدِي قَلَمٌ وَلَا كِتَابٌ means “I have neither a pen nor a book”. مَهْلًا means “wait” or “take it easy”. The feminine plural relatives are اللَّاتِي and اللَّائِي.",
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
    focus: "ونَ for nominative. ينَ for accusative and genitive. The tens use that same pattern for men and women.",
    rules: [
      {
        title: "The plural",
        body: "خَرَجَ المُعَلِّمُونَ. رَأَيْتُ المُعَلِّمِينَ. ذَهَبْتُ إِلَى المُعَلِّمِينَ. Accusative and genitive share ينَ.",
      },
      {
        title: "20 to 90",
        body: "عِشْرُونَ، ثَلَاثُونَ، أَرْبَعُونَ, up to تِسْعُونَ, decline like this plural, and they do not change for gender: عِشْرُونَ طَالِبًا، عِشْرُونَ طَالِبَةً. The noun is singular accusative. رَأَيْتُ عِشْرِينَ مُعَلِّمًا. اِشْتَرَيْتُهُ بِعِشْرِينَ رِيَالًا.",
      },
      {
        title: "21 to 29 with a feminine noun",
        body: "21 uses إِحْدَى: إِحْدَى وَعِشْرُونَ طَالِبَةً. 22 uses the feminine dual: اِثْنَتَانِ وَعِشْرُونَ طَالِبَةً, and اِثْنَتَيْنِ وَعِشْرِينَ when accusative or genitive. 23 to 29 drop ة, because the noun is feminine: ثَلَاثٌ وَعِشْرُونَ طَالِبَةً. Two past verbs negated together take لَا: لَا أَكَلَ وَلَا شَرِبَ. A lam can name the author: المُوَطَّأُ لِلإِمَامِ مَالِكٍ.",
      },
    ],
    examples: [
      { ar: "فِي القَاعَةِ ثَلَاثُونَ طَالِبَةً.", en: "Thirty female students. The ten does not change gender." },
      { ar: "نَجَحَتْ إِحْدَى وَعِشْرُونَ طَالِبَةً.", en: "Twenty-one female students." },
    ],
    traps: [
      "ثَلَاثَةٌ وَعِشْرُونَ طَالِبَةً. Feminine nouns drop the ة from 3–9.",
      "عِشْرُونَ طَالِبَاتٍ. The noun after a ten is singular accusative.",
    ],
    checks: [
      ask("“I saw the teachers” is:", ["رَأَيْتُ المُعَلِّمِينَ", "رَأَيْتُ المُعَلِّمُونَ", "رَأَيْتُ المُعَلِّمِينُ", "رَأَيْتُ المُعَلِّمَاتَ"], 0, "Sound masculine plural, accusative, ends in ين."),
      ask("Forty female students, nominative:", ["أَرْبَعُونَ طَالِبَةً", "أَرْبَعُونَ طَالِبَاتٍ", "أَرْبَعَةٌ وَطَالِبَةً", "أَرْبَعِينَ طَالِبَةً"], 0, "The ten is nominative and has one form. The noun is singular accusative."),
      ask("Twenty-three female students, nominative:", ["ثَلَاثٌ وَعِشْرُونَ طَالِبَةً", "ثَلَاثَةٌ وَعِشْرُونَ طَالِبَةً", "ثَلَاثَ عَشْرَةَ طَالِبَةً", "ثَلَاثٌ وَعِشْرُونَ طَالِبَاتٍ"], 0, "3–9 oppose the feminine noun, so no ة. The noun stays singular."),
    ],
    paper: ask(
      "اِشْتَرَيْتُ الكِتَابَ بِـ … رِيَالًا. “seventy”",
      ["سَبْعِينَ", "سَبْعُونَ", "سَبْعَةٍ", "سَبْعِينَ رِيَالَاتٍ"],
      0,
      "After ب the ten is genitive: ين. The counted noun is already رِيَالًا.",
    ),
  },
  {
    id: "l29",
    n: "29",
    title: "The whole number system",
    titleAr: "قَوَاعِدُ العَدَدِ",
    focus: "One grid: gender, then the case of the number, then the case of the noun.",
    rules: [
      {
        title: "Gender",
        body: "1 and 2 agree, and they are adjectives. 3–10 oppose the noun: masculine noun, number with ة; feminine noun, number without ة. 11 and 12 agree in both halves. 13–19: the first half opposes, the second half agrees. The tens, 100, and 1000 have one form for both genders. 200 and 2000 are duals: مِئَتَا طَالِبٍ، أَلْفَا دُولَارٍ, and the noon of the dual drops because they are mudaaf.",
      },
      {
        title: "The counted noun",
        body: "After 3–10 it is plural genitive: خَمْسَةُ كُتُبٍ. After 11–99 it is singular accusative: أَحَدَ عَشَرَ كَوْكَبًا، تِسْعَةٌ وَتِسْعُونَ سَيَّارَةً. After 100 and 1000 it is singular genitive: مِئَةُ طَالِبٍ، أَلْفُ رِيَالٍ.",
      },
      {
        title: "The number’s own case",
        body: "1 and 2 follow the noun, because they are adjectives. 3–10 decline normally: خَمْسَةُ، خَمْسَةَ، خَمْسَةِ. 11 and 13–19 are built on fatḥa and do not change, except 12. In 12 the first half declines like a dual, and عَشَرَ or عَشْرَةَ stays on fatḥa: اِثْنَا عَشَرَ، اِثْنَيْ عَشَرَ، اِثْنَتَا عَشْرَةَ، اِثْنَتَيْ عَشْرَةَ.",
      },
    ],
    table: {
      headers: ["Range", "Gender", "The noun"],
      rows: [
        ["1–2", "agrees, adjective", "the noun’s own case"],
        ["3–10", "opposite", "plural genitive"],
        ["11–12", "both halves agree", "singular accusative"],
        ["13–19", "first opposite, second agrees", "singular accusative"],
        ["20–90", "one form", "singular accusative"],
        ["100, 1000", "one form", "singular genitive"],
      ],
    },
    examples: [
      { ar: "عِنْدِي مِئَةُ رِيَالٍ، وَأَلْفُ دُولَارٍ.", en: "Singular genitive after 100 and 1000." },
      { ar: "هٰذَا القَلَمُ بِخَمْسَةَ عَشَرَ رِيَالًا.", en: "The teen stays on fatḥa. The noun is singular accusative." },
      { ar: "ذَهَبْتُ إِلَى اثْنَتَيْ عَشْرَةَ مَدِينَةً.", en: "12’s first half is genitive. The second half stays." },
    ],
    traps: [
      "One rule for every number. Say the range before you choose the vowel.",
      "مِئَةُ طَالِبًا. After 100 the noun is genitive: طَالِبٍ.",
    ],
    checks: [
      ask("After أَلْف the noun is:", ["singular genitive", "plural genitive", "singular accusative", "dual"], 0, "100 and 1000 take a singular genitive."),
      ask("“I want fifteen riyals” — the number is:", ["built on fatḥa, and it does not change", "nominative because riyals are the point", "a sound plural", "an adjective"], 0, "13–19 do not decline. 12 is the exception."),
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
      "Feminine 5 has no ة and a plural genitive. 11 masculine agrees and takes a singular accusative. 100 takes a singular genitive.",
    ),
  },
];
