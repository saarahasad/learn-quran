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
    focus: "أَفْعَلُ مِنْ is how you say that one thing has more of a quality than another. Then the numbers jump to 11–19, and the thing you count becomes one word in the منصوب.",
    rules: [
      {
        title: "Comparative and superlative",
        body: "More than someone else: أَفْعَلُ مِنْ. The word after مِنْ is مجرور.\nأَفْعَلُ is a diptote: no tanween. Same form for man, woman, one, or many.\nبِلَالٌ أَطْوَلُ مِنْ آمِنَةَ. With a pronoun: أَطْوَلُ مِنِّي، أَطْوَلُ مِنْكَ.\nDrop مِنْ and join it to an indefinite noun, and it means the most.\nفَاطِمَةُ أَكْبَرُ طَالِبَةٍ فِي الفَصْلِ.",
      },
      {
        title: "كَأَنَّ and لٰكِنَّ",
        body: "كَأَنَّ and لٰكِنَّ work like إِنَّ: ism منصوب, khabar مرفوع.\nكَأَنَّ means as if: كَأَنَّ الإِمَامَ مَرِيضٌ.\nلٰكِنَّ means but: لٰكِنَّ حَامِدًا كَسْلَانُ.\nأَلَيْسَ كَذٰلِكَ؟ is it not so? أَيُّهُمَا which of the two?",
      },
      {
        title: "11 to 19 with a masculine noun",
        body: "11 to 19, masculine: one noun, and that noun is منصوب.\n11 and 12 agree in both halves. 13 to 19: first half has ة, second is عَشَرَ.\nBoth halves sit on fatḥa, except the first half of 12.\nأَحَدَ عَشَرَ طَالِبًا. ثَلَاثَةَ عَشَرَ طَالِبًا.\n12 مرفوع: اِثْنَا عَشَرَ. 12 منصوب or مجرور: اِثْنَيْ عَشَرَ.\nFirst and second are ordinary adjectives: الطَّالِبُ الأَوَّلُ، الطَّالِبَةُ الأُولَى.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "Male students. One word, منصوب. 12 is shown مرفوع. The others stay on fatḥa.",
          rows: [
            { n: "11", ar: "أَحَدَ عَشَرَ طَالِبًا", en: "eleven. Both halves agree." },
            { n: "12", ar: "اِثْنَا عَشَرَ طَالِبًا", en: "twelve, مرفوع." },
            { n: "13", ar: "ثَلَاثَةَ عَشَرَ طَالِبًا", en: "thirteen. The first half has ة." },
            { n: "14", ar: "أَرْبَعَةَ عَشَرَ طَالِبًا", en: "fourteen" },
            { n: "15", ar: "خَمْسَةَ عَشَرَ طَالِبًا", en: "fifteen" },
            { n: "16", ar: "سِتَّةَ عَشَرَ طَالِبًا", en: "sixteen" },
            { n: "17", ar: "سَبْعَةَ عَشَرَ طَالِبًا", en: "seventeen" },
            { n: "18", ar: "ثَمَانِيَةَ عَشَرَ طَالِبًا", en: "eighteen" },
            { n: "19", ar: "تِسْعَةَ عَشَرَ طَالِبًا", en: "nineteen" },
          ],
        },
      ],
    },
    examples: [
      { ar: "هٰذَا الدَّرْسُ أَسْهَلُ مِنْ ذٰلِكَ.", en: "This lesson is easier than that one." },
      { ar: "فِي الفَصْلِ أَحَدَ عَشَرَ طَالِبًا.", en: "Eleven male students." },
      { ar: "رَأَيْتُ خَمْسَةَ عَشَرَ كِتَابًا.", en: "I saw fifteen books." },
    ],
    traps: [
      "Putting a plural after 15. From 11 up, the noun is singular منصوب.",
      "People write ثَلَاثَ عَشَرَ طَالِبًا for thirteen male students. طَالِبًا is masculine. From 13 to 19 the first half of the number takes the opposite look, so it needs ة, the round taa. The right form is ثَلَاثَةَ عَشَرَ طَالِبًا.",
    ],
    checks: [
      ask("“Bilal is taller than Hamid.”", ["بِلَالٌ أَطْوَلُ مِنْ حَامِدٍ.", "بِلَالٌ أَطْوَلٌ مِنْ حَامِدٍ.", "بِلَالٌ طَوِيلٌ مِنْ حَامِدٍ.", "بِلَالٌ أَطْوَلُ عَنْ حَامِدٍ."], 0, "أَفْعَل is a diptote, and the comparison uses مِنْ."),
      ask("Fourteen male students:", ["أَرْبَعَةَ عَشَرَ طَالِبًا", "أَرْبَعَ عَشَرَ طَالِبًا", "أَرْبَعَةَ عَشَرَ طُلَّابٍ", "أَرْبَعَةٌ عَشَرٌ طَالِبًا"], 0, "First half opposite, so it has ة. Second half agrees. Noun singular منصوب. Both halves on fatḥa."),
      ask("كَأَنَّ البَيْتَ مَسْجِدٌ. The ism of كَأَنَّ is:", ["البَيْتَ", "مَسْجِدٌ", "كَأَنَّ", "both"], 0, "Sisters of inna: ism منصوب, khabar مرفوع."),
    ],
    paper: ask(
      "Choose “twelve male students”, مرفوع.",
      ["اِثْنَا عَشَرَ طَالِبًا", "اِثْنَيْ عَشَرَ طَالِبًا", "اِثْنَتَا عَشْرَةَ طَالِبًا", "اِثْنَا عَشَرَ طُلَّابٍ"],
      0,
      "12 agrees in both halves. مرفوع first half is اِثْنَا. The noun is singular منصوب.",
    ),
  },
  {
    id: "l10",
    n: "10",
    title: "The past tense",
    titleAr: "الفِعْلُ المَاضِي",
    focus: "In the past tense, the ending on the verb is the person who did it. You do not need a separate pronoun. مَا turns that past into a negative.",
    rules: [
      {
        title: "The hidden subject",
        body: "The past ending is the person who did it.\nذَهَبَ already means he went. The “he” is hidden inside it.\nذَهَبَتْ already means she went. The ت marks feminine.\nIf a noun follows, that noun is the subject: ذَهَبَتْ فَاطِمَةُ.",
      },
      {
        title: "Endings you can see",
        body: "Read the vowel on the ending. That vowel is the person.\nYou, man: ذَهَبْتَ. You, woman: ذَهَبْتِ. I: ذَهَبْتُ.\nYou men: ذَهَبْتُمْ. You women: ذَهَبْتُنَّ. We: ذَهَبْنَا.\nThey, men: ذَهَبُوا. The alif after the waw is silent.\nThey, women: ذَهَبْنَ.",
      },
      {
        title: "مَا, نَعَمْ, بَلَى, لِأَنَّ",
        body: "مَا in front of a past verb means it did not happen: مَا ذَهَبَ.\nبَلَى overturns a negative question. نَعَمْ agrees with the negation.\nA Muslim answers أَلَسْتَ مُسْلِمًا؟ with بَلَى.\nلِأَنَّ means because, and it governs like إِنَّ: الجَوَّ is منصوب.",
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
    focus: "The person who does the action, when the noun comes after the verb, is مرفوع. The thing the action lands on is منصوب. The verb stays singular if that noun is already there.",
    rules: [
      {
        title: "The subject",
        body: "The doer is مرفوع. If the noun follows the verb, the verb stays singular.\nذَهَبَ الطُّلَّابُ. ذَهَبَتِ الطَّالِبَاتُ.\nذَهَبُوا الطُّلَّابُ is wrong: the waw and the noun would both be the doer.\nNoun first, and the verb may show the plural: الطُّلَّابُ ذَهَبُوا.",
      },
      {
        title: "The object",
        body: "The object, the thing the action lands on, is منصوب.\nفَتَحَ الوَلَدُ البَابَ. Boy مرفوع. Door منصوب.\nA pronoun can be the object: رَأَيْتُهُ.\nIn رَأَيْتُ أُمَّهُ the object is أُمَّ. The ه only means “his”.",
      },
      {
        title: "A kasra that helps pronunciation",
        body: "Tanween before ال: the noon takes a kasra, so two sukoons do not meet.\nشَرِبَ حَامِدٌ المَاءَ is said حَامِدُنِ المَاءَ.",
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
      ask("Which is correct?", ["قَرَأَ الطُّلَّابُ الكِتَابَ.", "قَرَؤُوا الطُّلَّابُ الكِتَابَ.", "قَرَأَ الطُّلَّابَ الكِتَابُ.", "قَرَأَ الطُّلَّابِ الكِتَابَ."], 0, "Verb singular, subject مرفوع, object منصوب."),
      ask("In فَتَحَتِ البِنْتُ النَّافِذَةَ the object is:", ["النَّافِذَةَ", "البِنْتُ", "فَتَحَتِ", "the hidden pronoun"], 0, "The window receives the action, so it is منصوب."),
      ask("حَامِدٌ المَاءَ is pronounced with a kasra on the noon because:", ["tanween meets ال", "حَامِد is feminine", "the object is dual", "المَاء is a diptote"], 0, "Two sukoons cannot sit together, so the noon takes kasra."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["ذَهَبَتِ الطَّالِبَاتُ إِلَى الفَصْلِ.", "ذَهَبْنَ الطَّالِبَاتُ إِلَى الفَصْلِ.", "ذَهَبَ الطَّالِبَاتُ إِلَى الفَصْلِ.", "ذَهَبَتْ الطَّالِبَاتَ إِلَى الفَصْلِ."],
      0,
      "A feminine subject after the verb needs the feminine marker, not the feminine plural ending. The subject stays مرفوع. The ta takes kasra before ال.",
    ),
  },
  {
    id: "l12",
    n: "12",
    title: "“You” feminine, and 11–19 feminine",
    titleAr: "ذَهَبْتِ والعَدَدُ مَعَ المُؤَنَّثِ",
    focus: "Look at the vowel on the ta before you decide who went. Then, for 11 to 19 with a feminine noun, 11 and 12 agree, and from 13 the first half drops ة.",
    rules: [
      {
        title: "ذَهَبْتِ",
        body: "The same letters, four people. The vowel decides.\nذَهَبْتَ you, a man. ذَهَبْتِ you, a woman.\nذَهَبْتُ I. ذَهَبَتْ she.",
      },
      {
        title: "11 to 19, feminine noun",
        body: "11 to 19, feminine: one noun, منصوب. 11 and 12 agree. From 13 the first half drops ة.\nإِحْدَى عَشْرَةَ طَالِبَةً. ثَلَاثَ عَشْرَةَ طَالِبَةً.\nThe second half is عَشْرَة, sukoon on ش.\nEighteen: ثَمَانِي عَشْرَةَ, yaa unvowelled.\n12 مرفوع: اِثْنَتَا عَشْرَةَ. 12 منصوب or مجرور: اِثْنَتَيْ عَشْرَةَ.",
      },
      {
        title: "أَيٌّ، أَنَّ، ظَنَّ",
        body: "أَيٌّ takes the case of its job.\nStarting noun, مرفوع: أَيُّهُمْ. Object, منصوب: أَيَّ كِتَابٍ. After a preposition, مجرور: بِأَيِّ قَلَمٍ.\nAfter قَالَ the hamza is kasra: إِنَّ. After other verbs it is fatḥa: أَنَّ.\nظَنَّ takes two objects, both منصوب: ظَنَنْتُ البَيْتَ قَرِيبًا.\nلِمَ paused on its own is لِمَهْ.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "Female students. One word, منصوب. 12 is shown مرفوع. From 13 the first half has no ة.",
          rows: [
            { n: "11", ar: "إِحْدَى عَشْرَةَ طَالِبَةً", en: "eleven" },
            { n: "12", ar: "اِثْنَتَا عَشْرَةَ طَالِبَةً", en: "twelve, مرفوع." },
            { n: "13", ar: "ثَلَاثَ عَشْرَةَ طَالِبَةً", en: "thirteen. No ة on three." },
            { n: "14", ar: "أَرْبَعَ عَشْرَةَ طَالِبَةً", en: "fourteen" },
            { n: "15", ar: "خَمْسَ عَشْرَةَ طَالِبَةً", en: "fifteen" },
            { n: "16", ar: "سِتَّ عَشْرَةَ طَالِبَةً", en: "sixteen" },
            { n: "17", ar: "سَبْعَ عَشْرَةَ طَالِبَةً", en: "seventeen" },
            { n: "18", ar: "ثَمَانِي عَشْرَةَ طَالِبَةً", en: "eighteen. The yaa has no vowel." },
            { n: "19", ar: "تِسْعَ عَشْرَةَ طَالِبَةً", en: "nineteen" },
          ],
        },
      ],
    },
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
      ask("Sixteen female students:", ["سِتَّ عَشْرَةَ طَالِبَةً", "سِتَّةَ عَشَرَ طَالِبَةً", "سِتَّ عَشْرَةَ طَالِبَاتٍ", "سِتَّةَ عَشْرَةَ طَالِبَةً"], 0, "First half opposite, so no ة. Second half feminine, sukoon on ش. Noun singular منصوب."),
      ask("“You (feminine) wrote” is:", ["كَتَبْتِ", "كَتَبْتَ", "كَتَبْتُ", "كَتَبَتْ"], 0, "Kasra on the subject ta."),
      ask("قَالَ … الطَّالِبَ مَرِيضٌ.", ["إِنَّ", "أَنَّ", "إِنْ", "أَنْ"], 0, "After qala the hamza is kasra."),
    ],
    paper: ask(
      "مرفوع “twelve female students”:",
      ["اِثْنَتَا عَشْرَةَ طَالِبَةً", "اِثْنَا عَشَرَ طَالِبَةً", "اِثْنَتَيْ عَشْرَةَ طَالِبَاتٍ", "اِثْنَتَا عَشَرَ طَالِبَةً"],
      0,
      "Both halves agree with the feminine noun. مرفوع dual-style first half is اِثْنَتَا. The noun stays singular منصوب.",
    ),
  },
  {
    id: "l13",
    n: "13",
    title: "Object pronouns on the past verb",
    titleAr: "ضَمَائِرُ النَّصْبِ مَعَ المَاضِي",
    focus: "The person who receives the action can be a pronoun stuck to the end of the verb. When “you” is a group of men, a waw stands between the verb and that pronoun.",
    rules: [
      {
        title: "More past endings",
        body: "A pronoun you can see is visible. A pronoun you cannot see is hidden.\nYou men: ذَهَبْتُمْ. You women: ذَهَبْتُنَّ. I: ذَهَبْتُ.\nHidden: the “he” inside ذَهَبَ, and the “she” inside ذَهَبَتْ.",
      },
      {
        title: "Attached objects",
        body: "The object pronoun sticks to the verb: رَأَيْتُهُ I saw him.\nKasra before the haa gives the haa a kasra: رَأَيْتِهِ.\nLengthened after a short vowel: رَأَيْتُهُ، بِهِ. Short after sukoon or a long vowel: مِنْهُ، فِيهِ.\nBefore ال, the meem of تُمْ takes damma: كَتَبْتُمُ الدَّرْسَ. Feminine ta takes kasra: ذَهَبَتِ البِنْتُ.",
      },
      {
        title: "A waw before the object",
        body: "“You” masculine plural inserts a waw before the object pronoun.\nرَأَيْتُمُوهُ. سَأَلْتُمُوهَا. Not رَأَيْتُمُهُ.\nكَانَ can take a whole clause as its khabar: كَانَ الطَّالِبُ يَكْتُبُ.\nA single-word khabar of كان waits until lesson 30.",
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
    focus: "A sound feminine plural, the one that ends in ـات, does not take fatḥa when it is the object. It takes kasra for the منصوب and kasra again for the مجرور.",
    rules: [
      {
        title: "Sound feminine plural",
        body: "A plural in ـات uses kasra for منصوب and kasra again for مجرور.\nمرفوع still has damma: الطَّالِبَاتُ.\nرَأَيتُ الطَّالِبَاتِ. مَرَرْتُ بِالطَّالِبَاتِ. إِنَّ الطَّالِبَاتِ.",
      },
      {
        title: "Noon of protection, and wonder",
        body: "“Me” on a verb is ـنِي, the noon of protection.\nرَأَيْتَني you, a man. رَأَيْتِنِي you, a woman.\nWonder is مَا أَفْعَلَهُ: مَا أَجْمَلَ هٰذِهِ السَّيَّارَةَ.",
      },
      {
        title: "Calling, كَمْ after a preposition, relatives",
        body: "يَا plus one name: one damma, no tanween. يَا مُحَمَّدُ.\nA joined name is منصوب: يَا عَبْدَ اللهِ. يَا أَبَا بَكْرٍ.\nAfter a preposition, كم may take منصوب or مجرور. Still one noun.\nRelatives: الَّذِي، الَّتِي، الَّذِينَ، اللَّاتِي or اللَّائِي.\nمَا drops its alif after a preposition: لِمَ، بِمَ، عَمَّ، مِمَّ.",
      },
    ],
    examples: [
      { ar: "سَأَلْتُ المُعَلِّمَاتِ.", en: "I asked the female teachers. They are the object, but this plural shows the منصوب with kasra, not fatḥa." },
      { ar: "مَا أَسْهَلَ هٰذَا الدَّرْسَ!", en: "How easy this lesson is!" },
      { ar: "يَا أَبَا عَبْدِ اللهِ.", en: "The called name is mudaaf, so it is منصوب." },
    ],
    traps: [
      "رَأَيْتُ الطَّالِبَاتَ with fatḥa. The sound feminine plural does not take fatḥa.",
      "يَا أَبُو زَيْدٍ. In the منصوب, أَبُو becomes أَبَا.",
    ],
    checks: [
      ask("إِنَّ … فِي الفَصْلِ. “the female students”", ["الطَّالِبَاتِ", "الطَّالِبَاتَ", "الطَّالِبَاتُ", "الطَّالِبَاتٍ"], 0, "Ism of inna is منصوب, and this plural shows منصوب with kasra."),
      ask("“You (masculine) saw me” is:", ["رَأَيْتَنِي", "رَأَيْتِي", "رَأَيْتُنِي", "رَأَيْتَنِيُّ"], 0, "Noon of protection, and fatḥa on the subject ta."),
      ask("بِكَمْ … اشْتَرَيْتَ القَلَمَ؟ A correct tamyeez is:", ["رِيَالٍ", "رِيَالٌ", "رِيَالَاتٍ", "رِيَالَانِ"], 0, "After a preposition the tamyeez of كم may be مجرور. It is still singular."),
    ],
    paper: ask(
      "Choose the vocative.",
      ["يَا عَبْدَ الرَّحْمٰنِ", "يَا عَبْدُ الرَّحْمٰنِ", "يَا عَبْدِ الرَّحْمٰنِ", "يَا عَبْدٌ الرَّحْمٰنُ"],
      0,
      "A mudaaf name after يا is منصوب, and it has no tanween because it is mudaaf.",
    ),
  },
  {
    id: "l15",
    n: "15",
    title: "The present tense, and 21–30",
    titleAr: "المُضَارِعُ وَأَلْفَاظُ العُقُودِ",
    focus: "A present verb starts with one of four letters: أ، ت، ي or ن. The vowel in the middle is part of the verb, so you learn the past and the present as a pair.",
    rules: [
      {
        title: "Three tenses",
        body: "A present verb starts with أ، ت، ي, or ن.\nأَذْهَبُ I. تَذْهَبُ you or she. يَذْهَبُ he. نَذْهَبُ we.\nPast is finished. Present is now or still ahead. Command asks someone to do it.",
      },
      {
        title: "Four patterns",
        body: "Learn the past and the present as a pair. The middle vowel is part of the pair.\nنَصَرَ يَنْصُرُ. كَتَبَ يَكْتُبُ.\nضَرَبَ يَضْرِبُ. جَلَسَ يَجْلِسُ.\nفَتَحَ يَفْتَحُ.\nسَمِعَ يَسْمَعُ.",
      },
      {
        title: "21 to 30, masculine, and لَعَلَّ",
        body: "The tens decline like ون and ين. The noun is one word, منصوب.\nمرفوع عِشْرُونَ. منصوب and مجرور عِشْرِينَ.\n21 and 22 agree: وَاحِدٌ وَعِشْرُونَ طَالِبًا.\n23 to 29, masculine: the first half takes ة. ثَلَاثَةٌ وَعِشْرُونَ طَالِبًا.\nلَعَلَّ is hope or concern. Either way it governs like إِنَّ.\nإِلَّا excepts a word, and that word is منصوب.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "Male students. The ten is مرفوع, with ون. The student is one word, منصوب.",
          rows: [
            { n: "21", ar: "وَاحِدٌ وَعِشْرُونَ طَالِبًا", en: "twenty-one. One agrees." },
            { n: "22", ar: "اِثْنَانِ وَعِشْرُونَ طَالِبًا", en: "twenty-two" },
            { n: "23", ar: "ثَلَاثَةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-three. Three has ة." },
            { n: "24", ar: "أَرْبَعَةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-four" },
            { n: "25", ar: "خَمْسَةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-five" },
            { n: "26", ar: "سِتَّةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-six" },
            { n: "27", ar: "سَبْعَةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-seven" },
            { n: "28", ar: "ثَمَانِيَةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-eight" },
            { n: "29", ar: "تِسْعَةٌ وَعِشْرُونَ طَالِبًا", en: "twenty-nine" },
            { n: "30", ar: "ثَلَاثُونَ طَالِبًا", en: "thirty" },
          ],
        },
      ],
    },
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
      ask("Twenty-one male students, مرفوع:", ["وَاحِدٌ وَعِشْرُونَ طَالِبًا", "وَاحِدَةٌ وَعِشْرُونَ طَالِبًا", "وَاحِدٌ وَعِشْرُونَ طُلَّابٍ", "إِحْدَى وَعِشْرُونَ طَالِبًا"], 0, "1 agrees, the ten is مرفوع, the noun is singular منصوب."),
      ask("A present verb can begin with:", ["ي", "س only", "the article ال", "a past ending ـتُ"], 0, "The four present letters are أ ت ي ن."),
    ],
    paper: ask(
      "رَأَيْتُ … طَالِبًا. “twenty-three male students”",
      ["ثَلَاثَةً وَعِشْرِينَ", "ثَلَاثًا وَعِشْرِينَ", "ثَلَاثَةً وَعِشْرُونَ", "ثَلَاثَةَ عَشَرَ"],
      0,
      "The first half is opposite, so it has ة, and رَأَيْتُ makes it منصوب. The ten is منصوب too: عِشْرِينَ. This is not the teen 13.",
    ),
  },
  {
    id: "l16",
    n: "16",
    title: "More of the present, and the masdar",
    titleAr: "تَصْرِيفُ المُضَارِعِ والمَصْدَرُ",
    focus: "A present verb can mean now or later. س pins it to the future. لَا says it is not happening. The masdar is the name of the action, with no time and no doer.",
    rules: [
      {
        title: "More subjects",
        body: "Learn who the prefix and the ending belong to.\nيَذْهَبُونَ they, men. يَذْهَبْنَ they, women.\nتَذْهَبُ she, or you, a man. تَذْهَبُونَ you, men.\nأَذْهَبُ I, man or woman.",
      },
      {
        title: "Future and negation",
        body: "سَ marks the future: سَيَذْهَبُ. Do not put س on a question.\nThe question is مَتَى تَذْهَبُ؟\nمَا negates the past. لَا negates the present, and the damma stays: لَا يَذْهَبُ.",
      },
      {
        title: "The masdar, and أَخٌ لِي",
        body: "The masdar names the action. No time, and no doer.\nدَخَلَ he entered. يَدْخُلُ he enters. دُخُولٌ entering.\nأَخٌ لِي is a brother of mine. The noun stays indefinite.",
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
    focus: "The word that tells you when something happened is منصوب. After قَالَ, “he said”, you use إِنَّ. After other verbs you use أَنَّ.",
    rules: [
      {
        title: "Three more present forms",
        body: "Three forms complete the present, apart from the dual.\nتَذْهَبِينَ you, one woman. تَذْهَبْنَ you, women. نَذْهَبُ we.\nThe dual forms come in lesson 35.",
      },
      {
        title: "The adverb of time",
        body: "The word that tells when is منصوب.\nرَجَعَ بِلَالٌ يَوْمَ الأَحَدِ.\nالأَحَد، الاِثْنَيْن، الثُّلَاثَاء، الأَرْبِعَاء، الخَمِيس، الجُمُعَة، السَّبْت.",
      },
      {
        title: "Kasra or fatḥa",
        body: "After قَالَ the hamza is kasra. After other verbs it is fatḥa.\nقَالَ إِنَّهُ مَرِيضٌ.\nعَرَفْتُ أَنَّهُ مَرِيضٌ.\nEither way: ism منصوب, khabar مرفوع.",
      },
    ],
    examples: [
      { ar: "سَأُسَافِرُ يَوْمَ الخَمِيسِ.", en: "I will travel on Thursday. The day is منصوب." },
      { ar: "قَالَتْ إِنَّ الاِمْتِحَانَ غَدًا.", en: "She said that the exam is tomorrow." },
      { ar: "سَمِعْتُ أَنَّ المَدْرَسَةَ بَعِيدَةٌ.", en: "I heard that the school is far." },
    ],
    traps: ["قَالَ أَنَّهُ. After qala the hamza is kasra."],
    checks: [
      ask("“You (feminine singular) go” is:", ["تَذْهَبِينَ", "تَذْهَبْنَ", "يَذْهَبْنَ", "ذَهَبْتِ"], 0, "Present, second person feminine singular, ends in ـين."),
      ask("After عَلِمَ the hamza is:", ["أَنَّ", "إِنَّ", "إِنْ", "أَنْ"], 0, "Kasra is for qala. Other verbs take fatḥa."),
      ask("يَوْمَ in سَافَرَ يَوْمَ الجُمُعَةِ is:", ["an adverb of time, منصوب", "the subject", "a diptote مجرور", "the masdar"], 0, "It tells when, so it is maf'ool fihi."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["قَالَ المُعَلِّمُ إِنَّ الدَّرْسَ سَهْلٌ.", "قَالَ المُعَلِّمُ أَنَّ الدَّرْسَ سَهْلٌ.", "عَرَفْتُ إِنَّ الدَّرْسَ سَهْلٌ.", "قَالَ إِنَّ الدَّرْسُ سَهْلٌ."],
      0,
      "Qala takes kasra. The ism of inna is منصوب, and the khabar is مرفوع.",
    ),
  },
  {
    id: "l18",
    n: "18",
    title: "The full present, and the indicative",
    titleAr: "رَفْعُ المُضَارِعِ",
    focus: "This is the full present, in its ordinary mood. It ends in a damma, or it keeps its noon. Later lessons will change that ending. Learn this table first, because the other moods are this table with one change.",
    rules: [
      {
        title: "The table",
        body: "Say the person, then the verb.\nHe يَذْهَبُ. She تَذْهَبُ. They, men يَذْهَبُونَ. They, women يَذْهَبْنَ.\nYou, man تَذْهَبُ. You, woman تَذْهَبِينَ. You, men تَذْهَبُونَ. You, women تَذْهَبْنَ.\nI أَذْهَبُ. We نَذْهَبُ.\nThe two-person forms wait until lesson 35.",
      },
      {
        title: "The sign of the indicative",
        body: "An ordinary present is مرفوع: a final damma, or the noon staying.\nDamma: يَذْهَبُ، تَذْهَبُ، أَذْهَبُ، نَذْهَبُ.\nNoon stays: يَذْهَبُونَ، تَذْهَبُونَ، تَذْهَبِينَ.\nThe noon of يَذْهَبْنَ and تَذْهَبْنَ never drops.",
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
