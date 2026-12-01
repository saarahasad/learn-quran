/** Lessons 19–29. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART3 = [
  {
    id: "l19",
    n: "19",
    title: "The command",
    titleAr: "فِعْلُ الأَمْرِ",
    focus: "Build the command from “you” masculine present: drop ت and the final damma, then help the word start.",
    rules: [
      {
        title: "How it is built",
        body: "From تَكْتُبُ drop the ت and the final damma, leaving كْتُبْ. Arabic cannot start on sukoon, so a hamzat al-wasl is added: اُكْتُبْ. If the second letter of the command has damma, the hamza has damma. Otherwise it has kasra: اِذْهَبْ، اِجْلِسْ. Do not write a hamza on that alif. At the start of a sentence the hamza is pronounced. After another word it is written and not pronounced.",
      },
      {
        title: "Three extras",
        body: "تَأْكُلُ and تَأْخُذُ lose the hamza as well: كُلْ، خُذْ. If the next word begins with hamzat al-wasl, the command’s last letter takes kasra: اُكْتُبِ الدَّرْسَ. فَإِنَّ means “for indeed”: اِفْتَحِ النَّافِذَةَ فَإِنَّ الغُرْفَةَ مُظْلِمَةٌ. The mubtada is normally definite. After a question word it may be indefinite: أَفِي البَيْتِ رَجُلٌ؟",
      },
    ],
    examples: [
      { ar: "اُكْتُبْ، وَاقْرَأْ، وَاجْلِسْ.", en: "Damma hamza when the next letter has damma. Kasra otherwise." },
      { ar: "يَا بِلَالُ، اِذْهَبْ إِلَى الفَصْلِ.", en: "After another word the wasl hamza is not pronounced." },
    ],
    traps: [
      "Writing أُكْتُب with a hamza on the alif. The command alif is hamzat al-wasl.",
      "اِكْتُبْ for “write”. The middle damma wants اُكْتُبْ.",
    ],
    checks: [
      ask("The command of تَجْلِسُ is:", ["اِجْلِسْ", "اُجْلِسْ", "جَلَسَ", "تَجْلِسْ"], 0, "Drop ta and damma. Kasra on the second letter, so kasra on the hamza."),
      ask("The command of تَأْخُذُ is:", ["خُذْ", "اُؤْخُذْ", "أَخَذَ", "خَذْ"], 0, "This verb drops the hamza and needs no wasl alif."),
      ask("اِفْتَحِ الكِتَابَ. The kasra at the end is there because:", ["the next word begins with hamzat al-wasl", "the verb is feminine", "this is the past", "the book is genitive"], 0, "Two sukoons would meet."),
    ],
    paper: ask(
      "Command of تَنْصُرُ:",
      ["اُنْصُرْ", "اِنْصُرْ", "نَصَرَ", "تَنْصُرْ"],
      0,
      "The second letter has damma, so hamzat al-wasl has damma.",
    ),
  },
  {
    id: "l20",
    n: "20",
    title: "Do not: prohibition",
    titleAr: "لَا النَّاهِيَةُ",
    focus: "لَا plus a jussive present means “do not”. لَا plus an indicative present means “does not”.",
    rules: [
      {
        title: "Two uses of لَا",
        body: "Prohibition cuts the final vowel: لَا تَكْتُبْ. Negation leaves the damma: لَا أَفْهَمُ الفَرَنْسِيَّةَ. Prohibition addresses the person you are speaking to. The noon drops: لَا تَذْهَبُوا، لَا تَذْهَبِي. The feminine plural noon stays: لَا تَذْهَبْنَ. Before ال the jussive takes kasra: لَا تَعْبُدِ الشَّيْطَانَ.",
      },
      {
        title: "Almost, and only",
        body: "كَادَ means the action nearly happened and did not: كَادَ الطِّفْلُ يَضْحَكُ. إِنَّمَا means “only”: إِنَّمَا أَنْظُرُ إِلَى الصُّوَرِ. Two hamzas join: أَأْخُذُ becomes آخُذُ.",
      },
    ],
    examples: [
      { ar: "لَا تَجْلِسْ هُنَا.", en: "Do not sit here." },
      { ar: "لَا أَجْلِسُ هُنَا.", en: "I do not sit here." },
    ],
    traps: ["Reading every لَا تَكْتُب as prohibition. A remaining damma means ordinary negation."],
    checks: [
      ask("“Do not go”, to a group of men:", ["لَا تَذْهَبُوا", "لَا تَذْهَبُونَ", "مَا ذَهَبْتُمْ", "لَا ذَهَبُوا"], 0, "Prohibition drops the noon."),
      ask("كَادَ الوَلَدُ يَنَامُ means:", ["he almost slept, and did not", "he slept", "he will never sleep", "do not sleep"], 0, "كاد is nearness, not completion."),
      ask("إِنَّمَا means:", ["only", "because", "not yet", "as if"], 0, "It restricts the sentence."),
    ],
    paper: ask(
      "Which is prohibition?",
      ["لَا تَفْتَحْ البَابَ.", "لَا يَفْتَحُ البَابَ.", "مَا فَتَحَ البَابَ.", "لَنْ يَفْتَحَ البَابَ."],
      0,
      "Second person, present, final sukoon.",
    ),
  },
  {
    id: "l21",
    n: "21",
    title: "يُرِيدُ, colours, and the relative مَا",
    titleAr: "يُرِيدُ وَالأَلْوَانُ وَمَا",
    focus: "A four-letter past gives the present prefix a damma. مَا can ask, negate, or mean “that which”.",
    rules: [
      {
        title: "يُرِيدُ",
        body: "Present prefixes usually have fatḥa: يَذْهَبُ. They have damma when the past has four letters. أَرَادَ gives يُرِيدُ. The past is أَرَادَ، أَرَدْتَ، أَرَدْتُ.",
      },
      {
        title: "Three kinds of مَا",
        body: "Question: مَا اسْمُكَ؟ Negation: مَا أَكَلْتُ شَيْئًا. Relative, “that which”: أَشْرَبُ مَا تَشْرَبُ.",
      },
      {
        title: "Colours, ذُو, and two Umars",
        body: "Feminine of أَفْعَل colours is فَعْلَاء: أَبْيَضُ بَيْضَاءُ، أَسْوَدُ سَوْدَاءُ، أَحْمَرُ حَمْرَاءُ، أَصْفَرُ صَفْرَاءُ. They are diptotes. Accusative of ذُو is ذَا: رَأَيْتُ رَجُلًا ذَا عِلْمٍ. آخَرُ is masculine “other”, أُخْرَى is feminine. Names on فُعَل are diptotes: عُمَرُ. عَمْرٌو is a different name. Its waw is written and not pronounced, and it takes tanween. The badl is a following noun for the same person, in the same case: جَاءَ أَخُوكَ مُحَمَّدٌ. المُصْحَف is the written copy. القُرْآن is the revelation.",
      },
    ],
    examples: [
      { ar: "مَاذَا تُرِيدُ يَا بِلَالُ؟", en: "What do you want?" },
      { ar: "هٰذَا عَمْرٌو، وَذٰلِكَ عُمَرُ.", en: "The waw is silent. Umar takes no tanween." },
    ],
    traps: ["Reading every مَا as a question. After a verb it may be negation or “that which”."],
    checks: [
      ask("“I wanted” is:", ["أَرَدْتُ", "رَدَدْتُ", "أُرِيدُ", "يُرِيدُ"], 0, "Past of the four-letter verb, first person."),
      ask("أَشْرَبُ مَا تَشْرَبُ. This مَا is:", ["a relative", "a question", "prohibition", "a colour"], 0, "It means “that which”."),
      ask("Feminine of أَحْمَرُ is:", ["حَمْرَاءُ", "حَمْرَةٌ", "أَحْمَرَةٌ", "حَمْرَى"], 0, "The pattern is فعلاء."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["رَأَيْتُ طَالِبًا ذَا خُلُقٍ.", "رَأَيْتُ طَالِبًا ذُو خُلُقٍ.", "جَاءَ عُمَرٌ.", "السَّيَّارَةُ أَبْيَضُ."],
      0,
      "ذُو becomes ذَا when accusative. Umar takes no tanween. A feminine noun takes the feminine colour.",
    ),
  },
  {
    id: "l22",
    n: "22",
    title: "أَنْ and the lam of purpose",
    titleAr: "نَصْبُ المُضَارِعِ",
    focus: "After أَنْ, and after “in order to”, the present ends in fatḥa.",
    rules: [
      {
        title: "The interpreted masdar",
        body: "أُرِيدُ أَنْ أَذْهَبَ means أُرِيدُ الذَّهَابَ. أَنْ plus the verb stands where a masdar would stand, in the nominative, accusative, or genitive place.",
      },
      {
        title: "In order to",
        body: "أَدْرُسُ العَرَبِيَّةَ لِأَفْهَمَ القُرْآنَ. The lam means “in order to”, and أَنْ is understood after it. يُمْكِنُ needs an object, and the interpreted masdar is its subject: أَيُمْكِنُنِي أَنْ أَجْلِسَ هُنَا؟ أَرْجُو means “I hope”.",
      },
      {
        title: "The verb and a feminine subject",
        body: "A woman or a female animal forces the feminine verb: جَاءَتْ فَاطِمَةُ. A thing, with the verb first, may take the masculine: بَقِيَ ثَلَاثُ دَقَائِقَ، خَرَجَتِ السَّيَّارَةُ or خَرَجَ السَّيَّارَةُ. Seasons: الرَّبِيع، الصَّيْف، الخَرِيف، الشِّتَاء. Present of رَأَى: يَرَى، تَرَى، أَرَى، نَرَى. مُنْذُ is “since”, for time, and it takes the genitive: مَا رَأَيْتُهُ مُنْذُ السَّبْتِ.",
      },
    ],
    examples: [
      { ar: "ذَهَبْتُ لِأَغْسِلَ وَجْهِي.", en: "I went in order to wash my face." },
      { ar: "أَرْجُو أَنْ تَنْجَحَ.", en: "I hope that you succeed." },
    ],
    traps: ["Leaving the damma after أَنْ. The vowel is fatḥa: أَذْهَبَ."],
    checks: [
      ask("أُرِيدُ أَنْ …", ["أَخْرُجَ", "أَخْرُجُ", "خَرَجْتُ", "اُخْرُجْ"], 0, "أن takes the subjunctive."),
      ask("The lam in لِأَفْهَمَ means:", ["in order to", "by the author", "do not", "the"], 0, "Lam of purpose, verb in the subjunctive."),
      ask("Which subject forces a feminine verb?", ["فَاطِمَةُ", "ثَلَاثُ دَقَائِقَ", "الكِتَابُ", "الطُّلَّابُ"], 0, "A real feminine forces it. A plural of things does not."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["جِئْتُ لِأَقْرَأَ.", "جِئْتُ لِأَقْرَأُ.", "جِئْتُ لِقَرَأْتُ.", "أُرِيدُ أَنْ أَقْرَأُ."],
      0,
      "Both the lam of purpose and أن put fatḥa on the present.",
    ),
  },
  {
    id: "l23",
    n: "23",
    title: "The five verbs, كُلّ, and likeness",
    titleAr: "الأَفْعَالُ الخَمْسَةُ",
    focus: "Drop the noon of the five verbs in the subjunctive. Keep the feminine plural noon.",
    rules: [
      {
        title: "The noon",
        body: "يَذْهَبُ، تَذْهَبُ، أَذْهَبُ and نَذْهَبُ take fatḥa: أَنْ يَذْهَبَ. Forms that end in the indicative noon drop it: أَنْ يَذْهَبُوا، أَنْ تَذْهَبُوا، أَنْ تَذْهَبِي. The noon of يَذْهَبْنَ and تَذْهَبْنَ never drops. أَلَّا is أَنْ لَا: أَرْجُو أَلَّا تَأْخُذَ هٰذَا.",
      },
      {
        title: "كُلّ، كَـ, and يَا أَيُّهَا",
        body: "The kaf of likeness is a preposition: هٰذَا البَيْتُ كَالمَسْجِدِ. It takes no pronoun. Say أَنَا مِثْلُهُ. كُلّ agrees with the word it emphasises: حَضَرَ الطُّلَّابُ كُلُّهُمْ، رَأَيْتُ الطُّلَّابَ كُلَّهُمْ. Before a noun with ال, use يَا أَيُّهَا الطَّالِبُ or يَا أَيَّتُهَا الطَّالِبَةُ. آهِ means “I am in pain”, أُفٍّ “I am annoyed”, آمِينَ “answer”.",
      },
    ],
    examples: [
      { ar: "هَلْ تُرِيدِينَ أَنْ تَخْرُجِي؟", en: "The noon drops after أن." },
      { ar: "سَاعَتِي كَسَاعَتِكَ.", en: "My watch is like yours." },
    ],
    traps: ["Dropping the noon of يَذْهَبْنَ. That noon stays in every mood.", "كَهُ. The pronoun needs مِثْل."],
    checks: [
      ask("أُرِيدُ أَنْ … “you (masculine plural) go”", ["تَذْهَبُوا", "تَذْهَبُونَ", "تَذْهَبْنَ", "ذَهَبْتُمْ"], 0, "Subjunctive drops this noon."),
      ask("“I am like him” is:", ["أَنَا مِثْلُهُ", "أَنَا كَهُ", "أَنَا كِهُ", "أَنَا مِثْلِهِ"], 0, "مثل carries the pronoun, and it is the nominative khabar."),
      ask("رَأَيْتُ الطُّلَّابَ …", ["كُلَّهُمْ", "كُلُّهُمْ", "كُلِّهِمْ", "كُلُّهُنَّ"], 0, "كل matches the accusative object."),
    ],
    paper: ask(
      "Which noon stays after لَنْ?",
      ["لَنْ يَذْهَبْنَ", "لَنْ يَذْهَبُونَ", "لَنْ تَذْهَبِينَ", "لَنْ تَذْهَبُونَ"],
      0,
      "Only the feminine plural noon stays. The others drop it.",
    ),
  },
  {
    id: "l24",
    n: "24",
    title: "Negation in three times",
    titleAr: "مَا وَلَا وَلَنْ",
    focus: "مَا the past, لَا the present, لَنْ the future. لَنْ is also subjunctive.",
    rules: [
      {
        title: "Three particles",
        body: "مَا دَرَسْتُ. لَا أَدْرُسُ. لَنْ أَدْرُسَ. After لَنْ the noon drops, as after أَنْ. سَ and لَنْ never combine.",
      },
      {
        title: "Never",
        body: "أَبَدًا strengthens future negation: لَنْ أَشْرَبَ الخَمْرَ أَبَدًا. قَطُّ strengthens past negation and is built on damma: مَا كَتَبْتُ إِلَيْهِ قَطُّ.",
      },
    ],
    examples: [
      { ar: "لَنْ يُسَافِرُوا غَدًا.", en: "They will not travel. The noon is gone." },
      { ar: "مَا رَأَيْتُهُ قَطُّ.", en: "I have never seen him." },
    ],
    traps: ["لَنْ يَذْهَبُونَ. The noon has to go.", "لَنْ سَأَذْهَبُ. س and لن do not combine."],
    checks: [
      ask("“I will not write” is:", ["لَنْ أَكْتُبَ", "لَا أَكْتُبَ", "مَا أَكْتُبُ", "لَنْ كَتَبْتُ"], 0, "Future, subjunctive fatḥa."),
      ask("قَطُّ goes with:", ["the past", "the future", "the command", "كَمْ"], 0, "أبدًا is for the future."),
      ask("Which is impossible?", ["لَنْ سَيَذْهَبُ", "لَنْ يَذْهَبَ", "مَا ذَهَبَ", "لَا يَذْهَبُ"], 0, "س and لن do not combine."),
    ],
    paper: ask(
      "“Will you (feminine) not go?”",
      ["أَلَنْ تَذْهَبِي", "أَلَنْ تَذْهَبِينَ", "هَلْ مَا ذَهَبْتِ", "أَلَا تَذْهَبِينَ، with لن’s noon kept"],
      0,
      "The question hamza joins لن, and the singular feminine noon drops.",
    ),
  },
];