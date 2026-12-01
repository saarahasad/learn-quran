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
        body: "Start from تَكْتُبُ, you write. Drop the ت and drop the final damma, and you are left with كْتُبْ. That cannot be a word, because it starts on a sukoon. So Arabic adds a hamzat al-wasl, a helping alif: اُكْتُبْ. Look at the second letter of what is left. If that letter has a damma, the helping hamza has a damma. Otherwise the hamza has a kasra: اِذْهَبْ and اِجْلِسْ. Do not write a hamza on that alif. It is wasl, not a real hamza. At the start of a sentence you pronounce it. After another word you still write it, but you do not pronounce it.",
      },
      {
        title: "Three extras",
        body: "تَأْكُلُ and تَأْخُذُ lose the hamza as well as the ت. The commands are simply كُلْ and خُذْ. If the next word begins with hamzat al-wasl, the command’s last letter takes a kasra so two sukoons do not meet: اُكْتُبِ الدَّرْسَ. فَإِنَّ means for indeed. You can say اِفْتَحِ النَّافِذَةَ فَإِنَّ الغُرْفَةَ مُظْلِمَةٌ, open the window, for the room is dark. A mubtada is normally definite. After a question it may be indefinite: أَفِي البَيْتِ رَجُلٌ؟, is there a man in the house?",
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
        body: "Prohibition is an order not to do something, and it is said to the person in front of you. It cuts the final vowel: لَا تَكْتُبْ, do not write. Ordinary negation leaves the damma: لَا أَفْهَمُ الفَرَنْسِيَّةَ, I do not understand French. On the verbs that end in noon, prohibition drops that noon: لَا تَذْهَبُوا, do not go, you men, and لَا تَذْهَبِي, do not go, you woman. The feminine plural noon stays: لَا تَذْهَبْنَ. Before a word with ال, the jussive takes a kasra so you can pronounce it: لَا تَعْبُدِ الشَّيْطَانَ.",
      },
      {
        title: "Almost, and only",
        body: "كَادَ means the action nearly happened and did not. كَادَ الطِّفْلُ يَضْحَكُ means the child almost laughed. إِنَّمَا means only. It restricts the sentence: إِنَّمَا أَنْظُرُ إِلَى الصُّوَرِ, I am only looking at the pictures. When two hamzas would sit together, they join into one long alif: أَأْخُذُ becomes آخُذُ.",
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
        body: "A normal present prefix has a fatḥa: يَذْهَبُ. The prefix takes a damma when the past of that verb has four letters. أَرَادَ, he wanted, is four letters, so the present is يُرِيدُ, he wants. The past with you and with I is أَرَدْتَ and أَرَدْتُ. The middle alif drops once an ending with a vowel is added.",
      },
      {
        title: "Three kinds of مَا",
        body: "The same word ما does three jobs, and the sentence tells you which one. It can ask: مَا اسْمُكَ؟, what is your name? It can negate a past verb: مَا أَكَلْتُ شَيْئًا, I did not eat anything. It can mean that which: أَشْرَبُ مَا تَشْرَبُ, I drink that which you drink. If you read every ما as a question, two of these sentences will not make sense.",
      },
      {
        title: "Colours, ذُو, and two Umars",
        body: "The feminine of an أفعل colour is not a ة. It is the pattern فَعْلَاء. White is أَبْيَضُ and بَيْضَاءُ. Black is أَسْوَدُ and سَوْدَاءُ. Red is أَحْمَرُ and حَمْرَاءُ. Yellow is أَصْفَرُ and صَفْرَاءُ. These are diptotes, so they take no tanween. The منصوب of ذو is ذا: رَأَيْتُ رَجُلًا ذَا عِلْمٍ, I saw a man of knowledge. آخر is the masculine other, and أخرى is the feminine. Names on the pattern فُعَل are diptotes: عُمَرُ. عَمْرٌو is a different name. Its waw is written and not pronounced, and this name does take tanween. A badl is a second noun for the same person, and it takes the same case as the first: جَاءَ أَخُوكَ مُحَمَّدٌ, your brother Muhammad came. المصحف is the written copy. القرآن is the revelation itself.",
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
        body: "أُرِيدُ أَنْ أَذْهَبَ means I want to go. You can hear it as أُرِيدُ الذَّهَابَ, I want the going. أن plus the verb is standing where a masdar, the name of the action, would stand. That is why the verb is not in its ordinary damma. The fatḥa is the subjunctive. أن plus the verb can sit where a noun would be مرفوع, where a noun would be منصوب, or where a noun would be مجرور.",
      },
      {
        title: "In order to",
        body: "أَدْرُسُ العَرَبِيَّةَ لِأَفْهَمَ القُرْآنَ means I study Arabic in order to understand the Quran. The lam means in order to, and أن is understood after it even though you do not write أن. The verb still takes the fatḥa. يمكن means it is possible, and it needs an object. The أن phrase is its subject: أَيُمْكِنُنِي أَنْ أَجْلِسَ هُنَا؟, is it possible for me to sit here? أَرْجُو means I hope, and what you hope is usually an أن phrase.",
      },
      {
        title: "The verb and a feminine subject",
        body: "A real feminine, a woman or a female animal, forces the verb to be feminine: جَاءَتْ فَاطِمَةُ. A thing is different. If the verb comes first, you may use the masculine even when the noun is grammatically feminine: بَقِيَ ثَلَاثُ دَقَائِقَ, three minutes remained, and you may say either خَرَجَتِ السَّيَّارَةُ or خَرَجَ السَّيَّارَةُ. The seasons are الرَّبِيع, الصَّيْف, الخَرِيف, and الشِّتَاء. The present of رأى, he saw, drops a letter: يَرَى, تَرَى, أَرَى, نَرَى. منذ means since, and it is only for time. The noun after it is مجرور: مَا رَأَيْتُهُ مُنْذُ السَّبْتِ, I have not seen him since Saturday.",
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
        body: "يَذْهَبُ, تَذْهَبُ, أَذْهَبُ, and نَذْهَبُ show the subjunctive with a fatḥa: أَنْ يَذْهَبَ. The forms that end in the indicative noon show it by losing that noon: أَنْ يَذْهَبُوا, أَنْ تَذْهَبُوا, and أَنْ تَذْهَبِي. The noon of يَذْهَبْنَ and تَذْهَبْنَ, the women, is a different noon. It stays in every mood. أَلَّا is just أن and لا written together: أَرْجُو أَلَّا تَأْخُذَ هٰذَا, I hope that you do not take this.",
      },
      {
        title: "كُلّ، كَـ, and يَا أَيُّهَا",
        body: "The kaf that means like is a preposition: هٰذَا البَيْتُ كَالمَسْجِدِ, this house is like the mosque. A preposition cannot take a pronoun stuck to it in this pattern, so you do not say كه. You say أَنَا مِثْلُهُ, I am like him. كل means all, and it agrees with the word it emphasises. If the students are مرفوع, كل is مرفوع: حَضَرَ الطُّلَّابُ كُلُّهُمْ. If they are منصوب, كل is منصوب: رَأَيْتُ الطُّلَّابَ كُلَّهُمْ. When you call a noun that already has ال, you cannot put يا straight on it. You say يَا أَيُّهَا الطَّالِبُ or, for a woman, يَا أَيَّتُهَا الطَّالِبَةُ. Three little words name a feeling or a response. آهِ means I am in pain. أُفٍّ means I am annoyed. آمِينَ means answer, amen.",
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
        body: "مَا دَرَسْتُ means I did not study. The verb is past. لَا أَدْرُسُ means I do not study. The verb is present and keeps its damma. لَنْ أَدْرُسَ means I will not study. The verb is present in form, but the time is future, and the ending is a fatḥa, the subjunctive. After لن the noon of the five verbs drops, just as it does after أن. You never put س and لن on the same verb. لن already means the future, so س would be saying it twice.",
      },
      {
        title: "Never",
        body: "أَبَدًا strengthens a future negation. It means never, from now on: لَنْ أَشْرَبَ الخَمْرَ أَبَدًا, I will never drink wine. قَطُّ strengthens a past negation. It is built on a damma and does not change: مَا كَتَبْتُ إِلَيْهِ قَطُّ, I have never written to him. Use قط with the past and أبدًا with the future. If you swap them, the sentence sounds wrong.",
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