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
        body: "A command is built from the “you” present. Drop the ت at the front, and drop the final ضَمَّة. If the word would then start with a سُكُون, add a joining هَمْزَة so you can say it.\nتَكْتُبُ, you write, becomes اُكْتُبْ, write. The second letter has a ضَمَّة, so the هَمْزَة takes a ضَمَّة too.\nIf the next letter does not have a ضَمَّة, the هَمْزَة takes a كَسْرَة: اِذْهَبْ, go, and اِجْلِسْ, sit.\nDo not write a hamza mark on that أَلِف. You pronounce it only when you start speaking with that word. In the middle of a sentence it is a bridge.",
      },
      {
        title: "Three extras",
        body: "أَكَلَ, he ate, and أَخَذَ, he took, drop their هَمْزَة in the command. You say كُلْ, eat, and خُذْ, take. There is no joining أَلِف.\nBefore a word that starts with a joining أَلِف, the last letter of the command takes a كَسْرَة: اُكْتُبِ الدَّرْسَ, write the lesson. The كَسْرَة is only so the two words can be said together.\nفَإِنَّ means for indeed. It is فَ plus إِنَّ, so the noun after it is still منصوب.\nAfter a question, the noun the sentence starts with may be indefinite. أَفِي البَيْتِ رَجُلٌ؟ means is there a man in the house?",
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
        body: "لَا in front of a present verb has two meanings, and the ending tells them apart.\nلَا plus a سُكُون means do not. It is a prohibition, a command not to do it. لَا تَكْتُبْ means do not write.\nلَا plus a ضَمَّة means does not. It only says the action is not happening. لَا أَفْهَمُ means I do not understand. The verb stays ordinary present.\nA prohibition drops the نُون of the five verbs: لَا تَذْهَبُوا is أَنْتُمْ, and لَا تَذْهَبِي is أَنْتِ.\nThe نُون of هُنَّ stays: لَا تَذْهَبْنَ is أَنْتُنَّ.\nBefore ال the jussive ending takes a كَسْرَة so you can pronounce it: لَا تَعْبُدِ الشَّيْطَانَ.",
      },
      {
        title: "Almost, and only",
        body: "كَادَ means almost, and the action did not happen. كَادَ الطِّفْلُ يَضْحَكُ means the child almost laughed. He did not laugh.\nإِنَّمَا means only. It limits the sentence to one thing.\nTwo hamzas at the start of a word join into one long أَلِف. أَأْخُذُ is said and written آخُذُ.",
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
        body: "Count the letters of the past. If the past has four letters, the present prefix takes a ضَمَّة instead of a فَتْحَة.\nأَرَادَ, he wanted, has four letters, so the present is يُرِيدُ, he wants. The ي has a ضَمَّة.\nWhen an ending with a vowel is added, the middle أَلِف drops. أَرَدْتَ is you wanted. أَرَدْتُ is I wanted.",
      },
      {
        title: "Three kinds of مَا",
        body: "مَا is one shape with three jobs. You tell them apart from the sentence around it.\nA question: مَا اسْمُكَ؟ means what is your name?\nA past negation: مَا أَكَلْتُ شَيْئًا means I did not eat anything.\nThat which: أَشْرَبُ مَا تَشْرَبُ means I drink what you drink. Here مَا is the thing, not a question and not a negation.",
      },
      {
        title: "Colours, ذُو, and two Umars",
        body: "The feminine of a colour on the pattern أَفْعَلُ is فَعْلَاء, and that feminine is a diptote. It takes no تَنْوِين.\nأَبْيَضُ is white, a man or a masculine thing. بَيْضَاءُ is white, feminine. The same pairs are أَسْوَدُ سَوْدَاءُ, black, أَحْمَرُ حَمْرَاءُ, red, and أَصْفَرُ صَفْرَاءُ, yellow.\nThe منصوب of ذُو, possessor of, is ذَا. رَأَيْتُ رَجُلًا ذَا عِلْمٍ means I saw a man of knowledge. The man is the object, and ذَا matches him, منصوب.\nآخَر is another, masculine. أُخْرَى is another, feminine. Names on the pattern فُعَل are diptotes: عُمَرُ.\nعَمْرٌو has a silent وَاو, and it does take تَنْوِين. Do not treat that وَاو as a letter you pronounce.\nA badl is the same person said again, in the same case. جَاءَ أَخُوكَ مُحَمَّدٌ means your brother Muhammad came. Muhammad is the brother, so he is مرفوع like أَخُوكَ.\nالمصحف is the written copy. القرآن is the revelation.",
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
        body: "أَنْ plus a present verb names the action, the way a masdar does. The verb takes a فَتْحَة. That mood is the subjunctive.\nأُرِيدُ أَنْ أَذْهَبَ means I want to go. You can hear it as أُرِيدُ الذَّهَابَ, I want the going. The verb has become the name of the action.\nThat whole phrase can stand where a noun would be مرفوع, منصوب, or مجرور.",
      },
      {
        title: "In order to",
        body: "The ل of “in order to” also puts a فَتْحَة on the verb. أَنْ is understood even when you do not write it.\nأَدْرُسُ العَرَبِيَّةَ لِأَفْهَمَ القُرْآنَ means I study Arabic in order to understand the Quran. لِأَفْهَمَ has a فَتْحَة because of that purpose.\nيُمْكِنُ means it is possible, and it needs an object. The أَنْ phrase is its subject, the thing that is possible.\nأَرْجُو means I hope, and it is usually followed by أَنْ.",
      },
      {
        title: "The verb and a feminine subject",
        body: "A real feminine, a woman or a girl, forces the verb to be feminine when she is the doer. جَاءَتْ فَاطِمَةُ means Fatimah came. The تْ is required.\nA thing, when the verb comes first, may stay masculine. بَقِيَ ثَلَاثُ دَقَائِقَ means three minutes remained. You may say خَرَجَ السَّيَّارَةُ or خَرَجَتِ السَّيَّارَةُ for the car went out.\nThe seasons are الرَّبِيع spring, الصَّيْف summer, الخَرِيف autumn, and الشِّتَاء winter.\nThe present of رَأَى, he saw, drops the middle letter: يَرَى، تَرَى، أَرَى، نَرَى.\nمُنْذُ is for time only. The noun after it is مجرور.",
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
        body: "The subjunctive, the mood after أَنْ and لَنْ, puts a فَتْحَة on the verbs that normally end in a ضَمَّة. On the five verbs, it drops the نُون instead.\nأَنْ يَذْهَبَ is هُوَ. The ضَمَّة has become a فَتْحَة. أَنْ يَذْهَبُوا is هُمْ. The نُون is gone. أَنْ تَذْهَبِي is أَنْتِ. The نُون is gone there too.\nThe women’s نُون never drops. يَذْهَبْنَ and تَذْهَبْنَ keep it.\nأَلَّا is أَنْ plus لَا, that he not. The verb after it is still subjunctive.",
      },
      {
        title: "كُلّ، كَـ, and يَا أَيُّهَا",
        body: "The ك of “like” cannot take a pronoun. You do not say كَهُ. You say مِثْلُهُ, the like of him.\nكُلّ means all, and it agrees with the word it emphasises. كُلُّهُمْ is مرفوع, all of them as the doer or the starting noun. كُلَّهُمْ is منصوب, all of them as the object.\nA noun that already has ال is called with يَا أَيُّهَا. For a woman it is يَا أَيَّتُهَا. You do not put يَا straight onto a noun with ال.\nآهِ is a sound of pain. أُفٍّ is a sound of annoyance. آمِينَ is amen.",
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
        body: "Three particles negate three times. Learn which time each one owns.\nمَا negates the past. مَا دَرَسْتُ means I did not study. The verb stays past.\nلَا negates the present and leaves the ضَمَّة. لَا أَدْرُسُ means I do not study.\nلَنْ negates the future and puts a فَتْحَة on the verb. لَنْ أَدْرُسَ means I will not study. After لَنْ the نُون of the five verbs drops.\nNever put س and لَنْ on the same verb. لَنْ already means the future.",
      },
      {
        title: "Never",
        body: "أَبَدًا means never, and it belongs with the future. قَطُّ means never, and it belongs with the past.\nلَنْ أَشْرَبَ الخَمْرَ أَبَدًا means I will never drink wine. The future negation is لَنْ, so the “never” is أَبَدًا.\nمَا كَتَبْتُ إِلَيْهِ قَطُّ means I never wrote to him. The past negation is مَا, so the “never” is قَطُّ. قَطُّ is built on a ضَمَّة. It does not decline.",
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