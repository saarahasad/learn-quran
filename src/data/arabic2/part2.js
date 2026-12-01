/** Lessons 9–18. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART2 = [
  {
    id: "l09",
    n: "9",
    title: "The comparative, and 11–19",
    titleAr: "اسْمُ التَّفْضِيلِ والعَدَدُ المُرَكَّبُ",
    focus: "أَفْعَلُ مِنْ compares two things. From 11 to 19 the counted noun is singular accusative.",
    rules: [
      {
        title: "Comparative and superlative",
        body: "The pattern أَفْعَلُ compares two things that share a quality: بِلَالٌ أَطْوَلُ مِنْ آمِنَةَ. The word after مِنْ is genitive, and أَفْعَل is a diptote, so no tanween. The same pattern serves masculine and feminine, singular and plural. For a pronoun: أَطْوَلُ مِنِّي، أَطْوَلُ مِنْكَ. Without مِنْ, and joined in idafa to an indefinite noun, it is the superlative: فَاطِمَةُ أَكْبَرُ طَالِبَةٍ فِي الفَصْلِ.",
      },
      {
        title: "كَأَنَّ and لٰكِنَّ",
        body: "Both are sisters of إِنَّ. The ism is accusative and the khabar is nominative. كَأَنَّ means “as if”: كَأَنَّ الإِمَامَ مَرِيضٌ. لٰكِنَّ means “but”: بِلَالٌ مُجْتَهِدٌ لٰكِنَّ حَامِدًا كَسْلَانُ. أَلَيْسَ كَذٰلِكَ؟ asks “is it not so?”. أَيُّهُمَا asks “which of the two?”.",
      },
      {
        title: "11 to 19 with a masculine noun",
        body: "The counted noun is singular accusative. Both parts of the number are built on fatḥa, so they do not change case, except the first half of 12. 11 and 12 agree with the noun in both halves: أَحَدَ عَشَرَ طَالِبًا، اِثْنَا عَشَرَ طَالِبًا. From 13 to 19 the first half is opposite (it has ة) and the second half agrees (عَشَرَ, with fatḥa on ش): ثَلَاثَةَ عَشَرَ طَالِبًا. 12 declines in the first half like a dual: اِثْنَا عَشَرَ nominative, اِثْنَيْ عَشَرَ accusative and genitive. Ordinals agree as adjectives: الطَّالِبُ الأَوَّلُ، الطَّالِبُ الثَّانِي، الطَّالِبَةُ الأُولَى.",
      },
    ],
    examples: [
      { ar: "هٰذَا الدَّرْسُ أَسْهَلُ مِنْ ذٰلِكَ.", en: "This lesson is easier than that one." },
      { ar: "فِي الفَصْلِ أَحَدَ عَشَرَ طَالِبًا.", en: "Eleven male students." },
      { ar: "رَأَيْتُ خَمْسَةَ عَشَرَ كِتَابًا.", en: "I saw fifteen books." },
    ],
    traps: [
      "Putting a plural after 15. From 11 up, the noun is singular accusative.",
      "Writing ثَلَاثَ عَشَرَ طَالِبًا. A masculine noun wants ة on the first half: ثَلَاثَةَ.",
    ],
    checks: [
      ask("“Bilal is taller than Hamid.”", ["بِلَالٌ أَطْوَلُ مِنْ حَامِدٍ.", "بِلَالٌ أَطْوَلٌ مِنْ حَامِدٍ.", "بِلَالٌ طَوِيلٌ مِنْ حَامِدٍ.", "بِلَالٌ أَطْوَلُ عَنْ حَامِدٍ."], 0, "أَفْعَل is a diptote, and the comparison uses مِنْ."),
      ask("Fourteen male students:", ["أَرْبَعَةَ عَشَرَ طَالِبًا", "أَرْبَعَ عَشَرَ طَالِبًا", "أَرْبَعَةَ عَشَرَ طُلَّابٍ", "أَرْبَعَةٌ عَشَرٌ طَالِبًا"], 0, "First half opposite, so it has ة. Second half agrees. Noun singular accusative. Both halves on fatḥa."),
      ask("كَأَنَّ البَيْتَ مَسْجِدٌ. The ism of كَأَنَّ is:", ["البَيْتَ", "مَسْجِدٌ", "كَأَنَّ", "both"], 0, "Sisters of inna: ism accusative, khabar nominative."),
    ],
    paper: ask(
      "Choose “twelve male students”, nominative.",
      ["اِثْنَا عَشَرَ طَالِبًا", "اِثْنَيْ عَشَرَ طَالِبًا", "اِثْنَتَا عَشْرَةَ طَالِبًا", "اِثْنَا عَشَرَ طُلَّابٍ"],
      0,
      "12 agrees in both halves. Nominative first half is اِثْنَا. The noun is singular accusative.",
    ),
  },
  {
    id: "l10",
    n: "10",
    title: "The past tense",
    titleAr: "الفِعْلُ المَاضِي",
    focus: "The ending on the past verb is the subject. مَا negates it. بَلَى and نَعَمْ answer a negative question in opposite ways.",
    rules: [
      {
        title: "The hidden subject",
        body: "ذَهَبَ already contains “he”. ذَهَبَتْ already contains “she”, and its ت is the feminine marker, not a separate pronoun. Those two pronouns are hidden. If a clear noun follows, it is the subject: ذَهَبَتْ فَاطِمَةُ. The ت is then only the feminine sign.",
      },
      {
        title: "Endings you can see",
        body: "أَنْتَ ذَهَبْتَ. أَنْتِ ذَهَبْتِ. أَنْتُمْ ذَهَبْتُمْ. أَنْتُنَّ ذَهَبْتُنَّ. أَنَا ذَهَبْتُ. نَحْنُ ذَهَبْنَا. هُمْ ذَهَبُوا. The alif after the waw is not pronounced. هُنَّ ذَهَبْنَ. Most roots have three letters.",
      },
      {
        title: "مَا, نَعَمْ, بَلَى, لِأَنَّ",
        body: "مَا before the past makes it negative: مَا ذَهَبَ. To a negative question, بَلَى rejects the negation and نَعَمْ accepts it. أَلَسْتَ مُسْلِمًا؟ A Muslim answers بَلَى، أَنَا مُسْلِمٌ. Someone who is not answers نَعَمْ (yes, I am not). لِأَنَّ means “because” and governs like إِنَّ: ذَهَبْتُ لِأَنَّ الجَوَّ جَمِيلٌ.",
      },
    ],
    examples: [
      { ar: "مَا رَجَعَ بِلَالٌ.", en: "Bilal did not return." },
      { ar: "ذَهَبُوا إِلَى المَسْجِدِ.", en: "They went. The alif is silent." },
      { ar: "سَافَرْتُ لِأَنَّ أَبِي مَرِيضٌ.", en: "I travelled because my father is ill." },
    ],
    traps: [
      "Answering أَلَيْسَ كَذٰلِكَ؟ with نَعَمْ when you mean “yes, it is so”. That “yes” is بَلَى.",
      "Pronouncing the alif of ذَهَبُوا.",
    ],
    checks: [
      ask("“You (feminine singular) went” is:", ["ذَهَبْتِ", "ذَهَبْتَ", "ذَهَبْتُ", "ذَهَبَتْ"], 0, "Kasra on the ta is feminine singular “you”. Sukoon on ta is “she”."),
      ask("أَلَمْ تَكْتُبِ الوَاجِبَ؟ You did write it. You say:", ["بَلَى", "نَعَمْ", "لَا", "مَا"], 0, "بَلَى overturns the negation: yes, I did."),
      ask("The subject inside ذَهَبَ is:", ["a hidden هُوَ", "the alif", "a visible ت", "the listener"], 0, "Third person masculine singular is hidden in the verb."),
    ],
    paper: ask(
      "مَا … إِلَى السُّوقِ. “I did not go.”",
      ["ذَهَبْتُ", "ذَهَبَ", "أَذْهَبُ", "ذَهَبْتَ"],
      0,
      "مَا negates the past. “I” is ـتُ.",
    ),
  },
  {
    id: "l11",
    n: "11",
    title: "The subject and the object",
    titleAr: "الفَاعِلُ والمَفْعُولُ بِهِ",
    focus: "The doer after the verb is nominative. The thing the action lands on is accusative. Do not mark the verb plural if the doer is already a noun after it.",
    rules: [
      {
        title: "The subject",
        body: "Every verbal sentence has a subject, the faa'il. It is nominative. It may be a noun or a pronoun. When the noun comes after the verb, the verb stays singular: ذَهَبَ الطُّلَّابُ، ذَهَبَتِ الطَّالِبَاتُ. ذَهَبُوا الطُّلَّابُ is wrong, because that sentence would have two subjects. If the noun comes first, it is a mubtada, and the verb may carry the pronoun: الطُّلَّابُ ذَهَبُوا.",
      },
      {
        title: "The object",
        body: "The maf'ool bihi is the noun that receives the action. It is accusative: فَتَحَ الوَلَدُ البَابَ. A pronoun can be the object: شَرِبَ المَاءَ، and رَأَيْتُهُ. In رَأَيْتُ أُمَّهُ the object is أُمَّ, and the ه is only possessive.",
      },
      {
        title: "A kasra that helps pronunciation",
        body: "When tanween is followed by ال, the noon of the tanween takes kasra, because two sukoons would meet: شَرِبَ حَامِدٌ المَاءَ is said شَرِبَ حَامِدُنِ المَاءَ.",
      },
    ],
    examples: [
      { ar: "كَتَبَ الطَّالِبُ الدَّرْسَ.", en: "The student wrote the lesson. Subject damma, object fatḥa." },
      { ar: "الطَّالِبَاتُ ذَهَبْنَ.", en: "The noun is first, so the verb may show the plural." },
    ],
    traps: [
      "كَتَبُوا الطُّلَّابُ الوَاجِبَ. The waw and the noun cannot both be the subject when the noun follows the verb.",
    ],
    checks: [
      ask("Which is correct?", ["قَرَأَ الطُّلَّابُ الكِتَابَ.", "قَرَؤُوا الطُّلَّابُ الكِتَابَ.", "قَرَأَ الطُّلَّابَ الكِتَابُ.", "قَرَأَ الطُّلَّابِ الكِتَابَ."], 0, "Verb singular, subject nominative, object accusative."),
      ask("In فَتَحَتِ البِنْتُ النَّافِذَةَ the object is:", ["النَّافِذَةَ", "البِنْتُ", "فَتَحَتِ", "the hidden pronoun"], 0, "The window receives the action, so it is accusative."),
      ask("حَامِدٌ المَاءَ is pronounced with a kasra on the noon because:", ["tanween meets ال", "حَامِد is feminine", "the object is dual", "المَاء is a diptote"], 0, "Two sukoons cannot sit together, so the noon takes kasra."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["ذَهَبَتِ الطَّالِبَاتُ إِلَى الفَصْلِ.", "ذَهَبْنَ الطَّالِبَاتُ إِلَى الفَصْلِ.", "ذَهَبَ الطَّالِبَاتُ إِلَى الفَصْلِ.", "ذَهَبَتْ الطَّالِبَاتَ إِلَى الفَصْلِ."],
      0,
      "A feminine subject after the verb needs the feminine marker, not the feminine plural ending. The subject stays nominative. The ta takes kasra before ال.",
    ),
  },
  {
    id: "l12",
    n: "12",
    title: "“You” feminine, and 11–19 feminine",
    titleAr: "ذَهَبْتِ والعَدَدُ مَعَ المُؤَنَّثِ",
    focus: "11 and 12 agree with a feminine noun. From 13 to 19 the first half drops ة.",
    rules: [
      {
        title: "ذَهَبْتِ",
        body: "The letters ذ ه ب ت can be read in more than one way. Fatḥa on ta is “you” masculine. Kasra on ta is “you” feminine: ذَهَبْتِ. Damma on ta is “I”: ذَهَبْتُ. Sukoon on ta, with fatḥa on the ba, is “she”: ذَهَبَتْ.",
      },
      {
        title: "11 to 19, feminine noun",
        body: "The noun is still singular accusative. 11 and 12 agree in both halves: إِحْدَى عَشْرَةَ طَالِبَةً، اِثْنَتَا عَشْرَةَ طَالِبَةً. From 13 to 19 the first half is opposite, so it has no ة, and the second half agrees, so it is عَشْرَة with sukoon on ش: ثَلَاثَ عَشْرَةَ طَالِبَةً. In ثَمَانِي عَشْرَةَ the yaa is unvowelled. Nominative 12 is اِثْنَتَا عَشْرَةَ. Accusative and genitive 12 is اِثْنَتَيْ عَشْرَةَ.",
      },
      {
        title: "أَيٌّ، أَنَّ، ظَنَّ",
        body: "أَيٌّ takes the case of its job: أَيُّهُمْ فِي الفَصْلِ؟ (mubtada), أَيَّ كِتَابٍ قَرَأْتَ؟ (object), بِأَيِّ قَلَمٍ كَتَبْتَ؟ (after a preposition). After قَالَ the hamza of inna is kasra: قَالَ إِنَّكَ مُجْتَهِدٌ. أَنَّ, with fatḥa, is the sister used after other verbs. ظَنَّ takes two objects, both accusative: ظَنَنْتُ البَيْتَ قَرِيبًا. If لِمَ is said on its own at a pause, a haa is added: لِمَهْ.",
      },
    ],
    examples: [
      { ar: "أَيْنَ ذَهَبْتِ يَا فَاطِمَةُ؟", en: "Where did you go, Fatimah?" },
      { ar: "فِي الحَافِلَةِ إِحْدَى عَشْرَةَ طَالِبَةً.", en: "Eleven female students." },
      { ar: "ظَنَنْتُ الدَّرْسَ سَهْلًا.", en: "I thought the lesson was easy." },
    ],
    traps: [
      "Using عَشَرَ, with fatḥa and no ة, for female students. Feminine nouns take عَشْرَةَ.",
      "Reading every ذَهَبْت as “I”. Look at the vowel on the ta.",
    ],
    checks: [
      ask("Sixteen female students:", ["سِتَّ عَشْرَةَ طَالِبَةً", "سِتَّةَ عَشَرَ طَالِبَةً", "سِتَّ عَشْرَةَ طَالِبَاتٍ", "سِتَّةَ عَشْرَةَ طَالِبَةً"], 0, "First half opposite, so no ة. Second half feminine, sukoon on ش. Noun singular accusative."),
      ask("“You (feminine) wrote” is:", ["كَتَبْتِ", "كَتَبْتَ", "كَتَبْتُ", "كَتَبَتْ"], 0, "Kasra on the subject ta."),
      ask("قَالَ … الطَّالِبَ مَرِيضٌ.", ["إِنَّ", "أَنَّ", "إِنْ", "أَنْ"], 0, "After qala the hamza is kasra."),
    ],
    paper: ask(
      "Nominative “twelve female students”:",
      ["اِثْنَتَا عَشْرَةَ طَالِبَةً", "اِثْنَا عَشَرَ طَالِبَةً", "اِثْنَتَيْ عَشْرَةَ طَالِبَاتٍ", "اِثْنَتَا عَشَرَ طَالِبَةً"],
      0,
      "Both halves agree with the feminine noun. Nominative dual-style first half is اِثْنَتَا. The noun stays singular accusative.",
    ),
  },
  {
    id: "l13",
    n: "13",
    title: "Object pronouns on the past verb",
    titleAr: "ضَمَائِرُ النَّصْبِ مَعَ المَاضِي",
    focus: "The object pronoun attaches to the verb. “You (plural) saw him” inserts a waw.",
    rules: [
      {
        title: "More past endings",
        body: "You masculine plural: ذَهَبْتُمْ، أَكَلْتُمْ. You feminine plural: ذَهَبْتُنَّ، قَرَأْتُنَّ. “I” speaking to someone else is still ـتُ: ذَهَبْتُ. A visible pronoun is one you can see on the verb, like ـتُ or the waw of ـوا. A hidden pronoun is the هُوَ inside ذَهَبَ and the هِيَ inside ذَهَبَتْ.",
      },
      {
        title: "Attached objects",
        body: "رَأَيْتُهُ I saw him. After kasra the haa is كَسْرَة: رَأَيْتِهِ, you feminine saw him. The damma or kasra of that haa is lengthened after a short vowel (رَأَيْتُهُ، بِهِ) and left short after sukoon or a long vowel (مِنْهُ، كَتَبُوهُ، فِيهِ). Before ال, the meem of ـتُمْ takes damma and the feminine ta takes kasra: كَتَبْتُمُ الدَّرْسَ، ذَهَبَتِ البِنْتُ.",
      },
      {
        title: "A waw before the object",
        body: "After the second person masculine plural, a waw stands between the verb and the object pronoun: رَأَيْتُمُوهُ، غَسَلْتُمُوهُ، سَأَلْتُمُوهَا. كَانَ can have a whole clause as its khabar: كَانَ الطَّالِبُ يَكْتُبُ. The case of a single-word khabar is lesson 30. ذُو still means possessor. أَبْشِرْ means “be of good cheer”.",
      },
    ],
    examples: [
      { ar: "رَأَيْتُمُوهُ فِي السُّوقِ.", en: "You (masculine plural) saw him in the market." },
      { ar: "كَانَ الوَلَدُ يَلْعَبُ.", en: "The boy was playing. The khabar is a clause." },
    ],
    traps: ["رَأَيْتُمُهُ without the waw. The plural “you” needs رَأَيْتُمُوهُ."],
    checks: [
      ask("“You (masculine plural) asked her” is:", ["سَأَلْتُمُوهَا", "سَأَلْتُمُهَا", "سَأَلْتُوهَا", "سَأَلْتُنَّهَا"], 0, "Insert waw, and the haa of “her” follows."),
      ask("The pronoun in ذَهَبَ is:", ["hidden", "the last letter, pronounced ta", "a waw", "attached with a noon"], 0, "Third person masculine singular is hidden."),
      ask("كَتَبْتُمُ الدَّرْسَ. The meem has damma because:", ["the next word has ال", "the verb is feminine", "دَرْس is dual", "this is the imperative"], 0, "Before ال the meem of ـتم takes damma."),
    ],
    paper: ask(
      "“I saw him”, with the haa lengthened, is:",
      ["رَأَيْتُهُ", "رَأَيْتِهِ", "مِنْهُ", "رَأَيْتُمُوهُ"],
      0,
      "After the short vowel of ـتُ the haa is lengthened and has damma. Kasra on ta would mean “you” feminine.",
    ),
  },
  {
    id: "l14",
    n: "14",
    title: "Feminine plural, calling, and wonder",
    titleAr: "جَمْعُ المُؤَنَّثِ والنِّدَاءُ والتَّعَجُّبُ",
    focus: "A sound feminine plural takes kasra for both accusative and genitive.",
    rules: [
      {
        title: "Sound feminine plural",
        body: "The usual sign of the accusative is fatḥa. A sound feminine plural, the one in ـات, uses kasra for the accusative and for the genitive: خَلَقَ اللهُ السَّمٰوَاتِ، رَأَيْتُ الطَّالِبَاتِ، مَرَرْتُ بِالطَّالِبَاتِ، إِنَّ الطَّالِبَاتِ مُجْتَهِدَاتٌ. Nominative is still damma: الطَّالِبَاتُ.",
      },
      {
        title: "Noon of protection, and wonder",
        body: "“Me” on a verb is ـنِي, not a bare yaa. The noon keeps the verb’s vowel, so masculine رَأَيْتَنِي stays distinct from feminine رَأَيْتِنِي. It is called noon al-wiqayah. Wonder uses مَا أَفْعَلَهُ: مَا أَجْمَلَ هٰذِهِ السَّيَّارَةَ.",
      },
      {
        title: "Calling, كَمْ after a preposition, relatives",
        body: "يَا plus a single name takes one damma and no tanween: يَا مُحَمَّدُ. If the name is mudaaf, it is accusative: يَا عَبْدَ اللهِ. أَبُو becomes أَبَا: يَا أَبَا بَكْرٍ. After a preposition, the tamyeez of كَمْ may be accusative or genitive: بِكَمْ دِرْهَمًا and بِكَمْ دِرْهَمٍ. Relatives: الَّذِي، الَّتِي، الَّذِينَ، and the feminine plurals اللَّاتِي and اللَّائِي. Interrogative مَا drops its alif after a preposition and joins it: لِمَ، بِمَ، عَمَّ، مِمَّ. 1 and 2 are adjectives, so they are also na't: طَالِبٌ وَاحِدٌ.",
      },
    ],
    examples: [
      { ar: "سَأَلْتُ المُعَلِّمَاتِ.", en: "I asked the female teachers. Accusative, shown by kasra." },
      { ar: "مَا أَسْهَلَ هٰذَا الدَّرْسَ!", en: "How easy this lesson is!" },
      { ar: "يَا أَبَا عَبْدِ اللهِ.", en: "The called name is mudaaf, so it is accusative." },
    ],
    traps: [
      "رَأَيْتُ الطَّالِبَاتَ with fatḥa. The sound feminine plural does not take fatḥa.",
      "يَا أَبُو زَيْدٍ. In the accusative, أَبُو becomes أَبَا.",
    ],
    checks: [
      ask("إِنَّ … فِي الفَصْلِ. “the female students”", ["الطَّالِبَاتِ", "الطَّالِبَاتَ", "الطَّالِبَاتُ", "الطَّالِبَاتٍ"], 0, "Ism of inna is accusative, and this plural shows accusative with kasra."),
      ask("“You (masculine) saw me” is:", ["رَأَيْتَنِي", "رَأَيْتِي", "رَأَيْتُنِي", "رَأَيْتَنِيُّ"], 0, "Noon of protection, and fatḥa on the subject ta."),
      ask("بِكَمْ … اشْتَرَيْتَ القَلَمَ؟ A correct tamyeez is:", ["رِيَالٍ", "رِيَالٌ", "رِيَالَاتٍ", "رِيَالَانِ"], 0, "After a preposition the tamyeez of كم may be genitive. It is still singular."),
    ],
    paper: ask(
      "Choose the vocative.",
      ["يَا عَبْدَ الرَّحْمٰنِ", "يَا عَبْدُ الرَّحْمٰنِ", "يَا عَبْدِ الرَّحْمٰنِ", "يَا عَبْدٌ الرَّحْمٰنُ"],
      0,
      "A mudaaf name after يا is accusative, and it has no tanween because it is mudaaf.",
    ),
  },
  {
    id: "l15",
    n: "15",
    title: "The present tense, and 21–30",
    titleAr: "المُضَارِعُ وَأَلْفَاظُ العُقُودِ",
    focus: "The present begins with أ، ت، ي or ن. Learn each verb’s middle vowel with the verb.",
    rules: [
      {
        title: "Three tenses",
        body: "The past is an action done. The present, المضارع, is an action now or later. The command asks for the action. The present starts with one of أ ت ي ن: أَذْهَبُ، تَذْهَبُ، يَذْهَبُ، نَذْهَبُ.",
      },
      {
        title: "Four patterns",
        body: "The middle vowel is heard, not predicted. Fatḥa in the past and damma in the present: نَصَرَ يَنْصُرُ، كَتَبَ يَكْتُبُ. Fatḥa then kasra: ضَرَبَ يَضْرِبُ، جَلَسَ يَجْلِسُ. Fatḥa then fatḥa: فَتَحَ يَفْتَحُ. Kasra then fatḥa: سَمِعَ يَسْمَعُ. Learn the pair together.",
      },
      {
        title: "21 to 30, masculine, and لَعَلَّ",
        body: "The tens decline like a sound masculine plural: عِشْرُونَ nominative, عِشْرِينَ accusative and genitive. The noun is singular accusative. 21 agrees: وَاحِدٌ وَعِشْرُونَ طَالِبًا. 22 agrees: اِثْنَانِ وَعِشْرُونَ طَالِبًا. 23 to 29 are opposite in the first half: ثَلَاثَةٌ وَعِشْرُونَ طَالِبًا. لَعَلَّ can also mean concern, a fear of what may happen, and it still governs like إِنَّ. إِلَّا makes an exception, and the excepted noun is accusative: السَّاعَةُ الثَّالِثَةُ إِلَّا رُبْعًا.",
      },
    ],
    examples: [
      { ar: "يَكْتُبُ الطَّالِبُ الدَّرْسَ.", en: "The student writes the lesson." },
      { ar: "فِي الفَصْلِ خَمْسَةٌ وَعِشْرُونَ طَالِبًا.", en: "Twenty-five male students." },
    ],
    traps: [
      "Guessing the present vowel from the English. سَمِعَ is يَسْمَعُ, with fatḥa, not kasra.",
      "ثَلَاثٌ وَعِشْرُونَ طَالِبًا. Male students need ة on three: ثَلَاثَةٌ.",
    ],
    checks: [
      ask("The present of كَتَبَ is:", ["يَكْتُبُ", "يَكْتِبُ", "يَكْتَبُ", "كَاتِبٌ"], 0, "This verb is the nasara type: damma in the present."),
      ask("Twenty-one male students, nominative:", ["وَاحِدٌ وَعِشْرُونَ طَالِبًا", "وَاحِدَةٌ وَعِشْرُونَ طَالِبًا", "وَاحِدٌ وَعِشْرُونَ طُلَّابٍ", "إِحْدَى وَعِشْرُونَ طَالِبًا"], 0, "1 agrees, the ten is nominative, the noun is singular accusative."),
      ask("A present verb can begin with:", ["ي", "س only", "the article ال", "a past ending ـتُ"], 0, "The four present letters are أ ت ي ن."),
    ],
    paper: ask(
      "رَأَيْتُ … طَالِبًا. “twenty-three male students”",
      ["ثَلَاثَةً وَعِشْرِينَ", "ثَلَاثًا وَعِشْرِينَ", "ثَلَاثَةً وَعِشْرُونَ", "ثَلَاثَةَ عَشَرَ"],
      0,
      "The first half is opposite, so it has ة, and رَأَيْتُ makes it accusative. The ten is accusative too: عِشْرِينَ. This is not the teen 13.",
    ),
  },
  {
    id: "l16",
    n: "16",
    title: "More of the present, and the masdar",
    titleAr: "تَصْرِيفُ المُضَارِعِ والمَصْدَرُ",
    focus: "س pins the present to the future. لَا negates the present. The masdar names the action without a time or a doer.",
    rules: [
      {
        title: "More subjects",
        body: "يَذْهَبُونَ they (masculine). تَذْهَبُ she, and also you (masculine). يَذْهَبْنَ they (feminine). تَذْهَبُونَ you (masculine plural). أَذْهَبُ I, masculine or feminine. Context decides which تَذْهَبُ you mean.",
      },
      {
        title: "Future and negation",
        body: "يَذْهَبُ can be now or later. س before it means later: سَيَذْهَبُ. Do not put س on a question. مَا negates the past. لَا negates the present, and the verb stays indicative: لَا يَذْهَبُ.",
      },
      {
        title: "The masdar, and أَخٌ لِي",
        body: "دَخَلَ is “he entered”. يَدْخُلُ is “he enters”. دُخُولٌ is the masdar, “entering”, with no tense and no doer. أَخٌ لِي means “a brother of mine”: the noun stays indefinite, and لِي follows. أَمَّا means “as for”.",
      },
    ],
    examples: [
      { ar: "سَيُسَافِرُ أَبِي غَدًا.", en: "My father will travel tomorrow." },
      { ar: "لَا أَفْهَمُ هٰذِهِ الكَلِمَةَ.", en: "I do not understand this word." },
      { ar: "أَخٌ لِي فِي مَكَّةَ.", en: "A brother of mine is in Makkah." },
    ],
    traps: [
      "Using مَا to negate a present verb in this course. Present negation is لَا. Past negation is مَا.",
      "Adding س inside a question: مَتَى سَتَذْهَبُ is not the pattern taught here. The question is مَتَى تَذْهَبُ؟",
    ],
    checks: [
      ask("“They (feminine) go” is:", ["يَذْهَبْنَ", "تَذْهَبُونَ", "يَذْهَبُونَ", "ذَهَبْنَ"], 0, "Feminine plural present ends in ـنَ and begins with ya."),
      ask("“He will return” is:", ["سَيَرْجِعُ", "رَجَعَ", "لَا يَرْجِعُ", "مَا رَجَعَ"], 0, "س marks the future."),
      ask("دُخُولٌ is:", ["a masdar", "a past verb", "a command", "an object pronoun"], 0, "It names the action without time or doer."),
    ],
    paper: ask(
      "Choose the negation.",
      ["لَا يَشْرَبُ القَهْوَةَ.", "مَا يَشْرَبُ القَهْوَةَ.", "سَلَا يَشْرَبُ القَهْوَةَ.", "لَا شَرِبَ القَهْوَةَ."],
      0,
      "Present affirmative is negated with لا, and the verb keeps its indicative damma.",
    ),
  },
  {
    id: "l17",
    n: "17",
    title: "Days, the adverb, إِنَّ and أَنَّ",
    titleAr: "الظَّرْفُ وَكَسْرُ هَمْزَةِ إِنَّ",
    focus: "The time of the action is accusative. After قَالَ use إِنَّ. After other verbs use أَنَّ.",
    rules: [
      {
        title: "Three more present forms",
        body: "تَذْهَبِينَ you feminine singular. تَذْهَبْنَ you feminine plural. نَذْهَبُ we.",
      },
      {
        title: "The adverb of time",
        body: "المفعول فيه is the noun that tells when the action happened. It is accusative: رَجَعَ بِلَالٌ يَوْمَ الأَحَدِ. The days are الأَحَد، الاِثْنَيْن، الثُّلَاثَاء، الأَرْبِعَاء، الخَمِيس، الجُمُعَة، السَّبْت.",
      },
      {
        title: "Kasra or fatḥa",
        body: "After قَالَ the hamza is kasra: قَالَ إِنَّهُ مَرِيضٌ. After other verbs it is fatḥa: عَرَفْتُ أَنَّهُ مَرِيضٌ. أَنَّ is a sister of إِنَّ, so its ism is accusative and its khabar nominative.",
      },
    ],
    examples: [
      { ar: "سَأُسَافِرُ يَوْمَ الخَمِيسِ.", en: "I will travel on Thursday. The day is accusative." },
      { ar: "قَالَتْ إِنَّ الاِمْتِحَانَ غَدًا.", en: "She said that the exam is tomorrow." },
      { ar: "سَمِعْتُ أَنَّ المَدْرَسَةَ بَعِيدَةٌ.", en: "I heard that the school is far." },
    ],
    traps: ["قَالَ أَنَّهُ. After qala the hamza is kasra."],
    checks: [
      ask("“You (feminine singular) go” is:", ["تَذْهَبِينَ", "تَذْهَبْنَ", "يَذْهَبْنَ", "ذَهَبْتِ"], 0, "Present, second person feminine singular, ends in ـين."),
      ask("After عَلِمَ the hamza is:", ["أَنَّ", "إِنَّ", "إِنْ", "أَنْ"], 0, "Kasra is for qala. Other verbs take fatḥa."),
      ask("يَوْمَ in سَافَرَ يَوْمَ الجُمُعَةِ is:", ["an adverb of time, accusative", "the subject", "a diptote genitive", "the masdar"], 0, "It tells when, so it is maf'ool fihi."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["قَالَ المُعَلِّمُ إِنَّ الدَّرْسَ سَهْلٌ.", "قَالَ المُعَلِّمُ أَنَّ الدَّرْسَ سَهْلٌ.", "عَرَفْتُ إِنَّ الدَّرْسَ سَهْلٌ.", "قَالَ إِنَّ الدَّرْسُ سَهْلٌ."],
      0,
      "Qala takes kasra. The ism of inna is accusative, and the khabar is nominative.",
    ),
  },
  {
    id: "l18",
    n: "18",
    title: "The full present, and the indicative",
    titleAr: "رَفْعُ المُضَارِعِ",
    focus: "The indicative present ends in damma, or it keeps the noon. This is the table the later moods will change.",
    rules: [
      {
        title: "The table",
        body: "هُوَ يَذْهَبُ. هِيَ تَذْهَبُ. هُمْ يَذْهَبُونَ. هُنَّ يَذْهَبْنَ. أَنْتَ تَذْهَبُ. أَنْتِ تَذْهَبِينَ. أَنْتُمْ تَذْهَبُونَ. أَنْتُنَّ تَذْهَبْنَ. أَنَا أَذْهَبُ. نَحْنُ نَذْهَبُ. The dual forms are lesson 35.",
      },
      {
        title: "The sign of the indicative",
        body: "On the four singular-style forms يَذْهَبُ، تَذْهَبُ، أَذْهَبُ، نَذْهَبُ the sign is the final damma. On يَذْهَبُونَ، تَذْهَبُونَ and تَذْهَبِينَ the sign is that the noon stays. The feminine plural noon of يَذْهَبْنَ and تَذْهَبْنَ is part of the ending and is not that same sign. The verb is indicative when nothing forces it into the subjunctive or the jussive.",
      },
    ],
    table: {
      headers: ["Person", "Masculine", "Feminine"],
      rows: [
        ["3 singular", "يَذْهَبُ", "تَذْهَبُ"],
        ["3 plural", "يَذْهَبُونَ", "يَذْهَبْنَ"],
        ["2 singular", "تَذْهَبُ", "تَذْهَبِينَ"],
        ["2 plural", "تَذْهَبُونَ", "تَذْهَبْنَ"],
        ["1", "أَذْهَبُ", "نَذْهَبُ (we)"],
      ],
    },
    examples: [
      { ar: "أَنْتِ تَكْتُبِينَ، وَهُمْ يَكْتُبُونَ.", en: "The noon is present. Both are indicative." },
    ],
    traps: ["Putting a damma on يَذْهَبُونَ as well as the noon. The noon is already the sign."],
    checks: [
      ask("“We study” is:", ["نَدْرُسُ", "يَدْرُسُونَ", "تَدْرُسِينَ", "دَرَسْنَا"], 0, "First person plural present begins with noon and ends in damma."),
      ask("The indicative sign of تَذْهَبِينَ is:", ["the noon remaining", "a final fatḥa", "a sukoon", "the dropping of ya"], 0, "On this pattern the noon is the sign of raf'."),
      ask("تَذْهَبُ can mean:", ["she goes, or you (masculine) go", "only she goes", "they go", "I go"], 0, "The same form covers both. The noun or the pronoun decides."),
    ],
    paper: ask(
      "Which verb is indicative?",
      ["يَكْتُبُونَ الوَاجِبَ", "لَنْ يَكْتُبُوا الوَاجِبَ", "لَمْ يَكْتُبُوا الوَاجِبَ", "أَنْ يَكْتُبَ"],
      0,
      "The noon is still there, and no nasb or jazm particle is present. The other three have lost the noon or taken fatḥa.",
    ),
  },
];
