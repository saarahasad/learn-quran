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
    focus: "The command is built from “you”, a man, in the present. You drop the ت and the final damma, then you help the word start, because Arabic does not like to begin on a sukoon.",
    rules: [
      {
        title: "How it is built",
        body: "Command: drop the present ت and the final damma, then add hamzat al-wasl if the word would start on sukoon.\nتَكْتُبُ becomes اُكْتُبْ. Second letter has damma, so the hamza has damma.\nOtherwise the hamza has kasra: اِذْهَبْ، اِجْلِسْ.\nDo not write a hamza on that alif. Pronounce it only at the start of speech.",
      },
      {
        title: "Three extras",
        body: "أَكَلَ and أَخَذَ drop the hamza in the command: كُلْ، خُذْ.\nBefore hamzat al-wasl, the last letter takes kasra: اُكْتُبِ الدَّرْسَ.\nفَإِنَّ means for indeed.\nAfter a question, the starting noun may be indefinite: أَفِي البَيْتِ رَجُلٌ؟",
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
      ask("اِفْتَحِ الكِتَابَ. The kasra at the end is there because:", ["the next word begins with hamzat al-wasl", "the verb is feminine", "this is the past", "the book is مجرور"], 0, "Two sukoons would meet."),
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
    focus: "لَا in front of a present verb can mean two different things. If the verb loses its damma, you are saying do not. If the damma stays, you are saying does not.",
    rules: [
      {
        title: "Two uses of لَا",
        body: "لَا plus sukoon means do not. لَا plus damma means does not.\nلَا تَكْتُبْ do not write. لَا أَفْهَمُ I do not understand.\nProhibition drops the noon: لَا تَذْهَبُوا، لَا تَذْهَبِي.\nThe feminine plural noon stays: لَا تَذْهَبْنَ.\nBefore ال the jussive takes kasra: لَا تَعْبُدِ الشَّيْطَانَ.",
      },
      {
        title: "Almost, and only",
        body: "كَادَ means almost, and it did not happen: كَادَ الطِّفْلُ يَضْحَكُ.\nإِنَّمَا means only.\nTwo hamzas join into one long alif: أَأْخُذُ becomes آخُذُ.",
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
    focus: "Most present verbs start with a fatḥa. يُرِيدُ starts with a damma, because its past has four letters. مَا is one spelling with three different jobs.",
    rules: [
      {
        title: "يُرِيدُ",
        body: "A four-letter past gives the present prefix a damma.\nأَرَادَ is four letters, so the present is يُرِيدُ.\nWith a vowelled ending the middle alif drops: أَرَدْتَ، أَرَدْتُ.",
      },
      {
        title: "Three kinds of مَا",
        body: "مَا has three jobs. The sentence tells you which.\nQuestion: مَا اسْمُكَ؟\nPast negation: مَا أَكَلْتُ شَيْئًا.\nThat which: أَشْرَبُ مَا تَشْرَبُ.",
      },
      {
        title: "Colours, ذُو, and two Umars",
        body: "A colour’s feminine is فَعْلَاء, and it is a diptote.\nأَبْيَضُ بَيْضَاءُ. أَسْوَدُ سَوْدَاءُ. أَحْمَرُ حَمْرَاءُ. أَصْفَرُ صَفْرَاءُ.\nمنصوب of ذُو is ذَا: رَأَيْتُ رَجُلًا ذَا عِلْمٍ.\nآخَر masculine, أُخْرَى feminine. فُعَل names are diptotes: عُمَرُ.\nعَمْرٌو has a silent waw and does take tanween.\nA badl is the same person, same case: جَاءَ أَخُوكَ مُحَمَّدٌ.\nالمصحف is the written copy. القرآن is the revelation.",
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
      "ذُو becomes ذَا when منصوب. Umar takes no tanween. A feminine noun takes the feminine colour.",
    ),
  },
  {
    id: "l22",
    n: "22",
    title: "أَنْ and the lam of purpose",
    titleAr: "نَصْبُ المُضَارِعِ",
    focus: "أَنْ means “that” in front of a present verb, and it changes the verb’s ending to a fatḥa. The lam that means “in order to” does the same thing.",
    rules: [
      {
        title: "The interpreted masdar",
        body: "أَنْ plus a present verb means the action, and the verb takes fatḥa.\nأُرِيدُ أَنْ أَذْهَبَ is heard as أُرِيدُ الذَّهَابَ.\nThat phrase can stand where a noun would be مرفوع, منصوب, or مجرور.",
      },
      {
        title: "In order to",
        body: "The lam of “in order to” also puts fatḥa on the verb. أَنْ is understood.\nأَدْرُسُ العَرَبِيَّةَ لِأَفْهَمَ القُرْآنَ.\nيُمْكِنُ needs an object. The أَنْ phrase is its subject.\nأَرْجُو I hope, usually followed by أَنْ.",
      },
      {
        title: "The verb and a feminine subject",
        body: "A real feminine forces a feminine verb: جَاءَتْ فَاطِمَةُ.\nA thing, verb first, may stay masculine: بَقِيَ ثَلَاثُ دَقَائِقَ. خَرَجَ السَّيَّارَةُ or خَرَجَتِ.\nSeasons: الرَّبِيع، الصَّيْف، الخَرِيف، الشِّتَاء.\nPresent of رَأَى: يَرَى، تَرَى، أَرَى، نَرَى.\nمُنْذُ is for time only. The noun after it is مجرور.",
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
    focus: "Five present verbs show their ordinary mood by keeping a noon. In the subjunctive that noon drops. The noon of the feminine plural is not one of those five, and it never drops.",
    rules: [
      {
        title: "The noon",
        body: "Subjunctive: fatḥa on the damma-verbs, and the noon drops on the five verbs.\nأَنْ يَذْهَبَ. أَنْ يَذْهَبُوا. أَنْ تَذْهَبِي.\nThe women’s noon never drops: يَذْهَبْنَ، تَذْهَبْنَ.\nأَلَّا is أَنْ plus لَا.",
      },
      {
        title: "كُلّ، كَـ, and يَا أَيُّهَا",
        body: "The kaf of “like” cannot take a pronoun. Say مِثْلُهُ, not كَهُ.\nكُلُّ agrees with the word it emphasises: كُلُّهُمْ مرفوع, كُلَّهُمْ منصوب.\nA noun with ال is called with يَا أَيُّهَا, or يَا أَيَّتُهَا for a woman.\nآهِ pain. أُفٍّ annoyance. آمِينَ amen.",
      },
    ],
    examples: [
      { ar: "هَلْ تُرِيدِينَ أَنْ تَخْرُجِي؟", en: "The noon drops after أن." },
      { ar: "سَاعَتِي كَسَاعَتِكَ.", en: "My watch is like yours." },
    ],
    traps: ["Dropping the noon of يَذْهَبْنَ. That noon stays in every mood.", "كَهُ. The pronoun needs مِثْل."],
    checks: [
      ask("أُرِيدُ أَنْ … “you (masculine plural) go”", ["تَذْهَبُوا", "تَذْهَبُونَ", "تَذْهَبْنَ", "ذَهَبْتُمْ"], 0, "Subjunctive drops this noon."),
      ask("“I am like him” is:", ["أَنَا مِثْلُهُ", "أَنَا كَهُ", "أَنَا كِهُ", "أَنَا مِثْلِهِ"], 0, "مثل carries the pronoun, and it is the مرفوع khabar."),
      ask("رَأَيْتُ الطُّلَّابَ …", ["كُلَّهُمْ", "كُلُّهُمْ", "كُلِّهِمْ", "كُلُّهُنَّ"], 0, "كل matches the منصوب object."),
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
    focus: "Arabic splits “not” by time. مَا is for the past, لَا is for the present, and لَنْ is for the future. لن also changes the verb’s ending.",
    rules: [
      {
        title: "Three particles",
        body: "مَا negates the past. لَا negates the present. لَنْ negates the future and puts fatḥa on the verb.\nمَا دَرَسْتُ. لَا أَدْرُسُ. لَنْ أَدْرُسَ.\nAfter لَنْ the noon of the five verbs drops.\nNever put س and لَنْ on the same verb.",
      },
      {
        title: "Never",
        body: "أَبَدًا is never, for the future. قَطُّ is never, for the past.\nلَنْ أَشْرَبَ الخَمْرَ أَبَدًا.\nمَا كَتَبْتُ إِلَيْهِ قَطُّ. قَطُّ is built on damma.",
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