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
        body: "When two people share a quality and one has more of it, you use the pattern أَفْعَل followed by مِنْ. بِلَالٌ أَطْوَلُ مِنْ آمِنَةَ means Bilal is taller than Aminah. The word after من is مجرور, because من is a preposition. أفعل itself is a diptote, so it takes no tanween. You use this same pattern for a man, a woman, one person, or many. With a pronoun you say أَطْوَلُ مِنِّي or أَطْوَلُ مِنْكَ. If you drop من and join أفعل to an indefinite noun, you are no longer comparing two people. You are saying the most: فَاطِمَةُ أَكْبَرُ طَالِبَةٍ فِي الفَصْلِ means Fatimah is the oldest female student in the class.",
      },
      {
        title: "كَأَنَّ and لٰكِنَّ",
        body: "These two are sisters of إِنَّ, so they do the same thing to the sentence. The ism becomes منصوب and the khabar stays مرفوع. كَأَنَّ means as if: كَأَنَّ الإِمَامَ مَرِيضٌ, as if the imam is ill. لٰكِنَّ means but: بِلَالٌ مُجْتَهِدٌ لٰكِنَّ حَامِدًا كَسْلَانُ, Bilal is hard-working but Hamid is lazy. أَلَيْسَ كَذٰلِكَ؟ asks “is it not so?”. أَيُّهُمَا asks “which of the two?”.",
      },
      {
        title: "11 to 19 with a masculine noun",
        body: "From 11 upward you stop using a plural. The thing you count is one word, and it is منصوب: طَالِبًا. Both halves of the number sit on a fatḥa, so they do not change when the sentence changes, except the first half of 12. Eleven and twelve agree with a masculine noun in both halves: أَحَدَ عَشَرَ طَالِبًا and اِثْنَا عَشَرَ طَالِبًا. From 13 to 19 the first half takes the opposite gender, so it has ة, and the second half agrees, so it is عَشَرَ with a fatḥa on the ش: ثَلَاثَةَ عَشَرَ طَالِبًا. Twelve is special because its first half is still a dual. مرفوع is اِثْنَا عَشَرَ. منصوب and مجرور are اِثْنَيْ عَشَرَ. Ordinals, the first and the second, are ordinary adjectives and simply agree: الطَّالِبُ الأَوَّلُ، الطَّالِبُ الثَّانِي، الطَّالِبَةُ الأُولَى.",
      },
    ],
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
        body: "ذَهَبَ already means he went. The “he” is inside the verb, even though you cannot see a pronoun written on it. ذَهَبَتْ already means she went. The ت there is the feminine marker, not a separate word for she. If a clear noun follows, that noun is the subject and the ت is only telling you the subject is feminine: ذَهَبَتْ فَاطِمَةُ, Fatimah went.",
      },
      {
        title: "Endings you can see",
        body: "Other persons write the subject on the end of the verb. You, masculine, is أَنْتَ ذَهَبْتَ, with a fatḥa on the ta. You, feminine, is أَنْتِ ذَهَبْتِ, with a kasra. You men is ذَهَبْتُمْ. You women is ذَهَبْتُنَّ. I is ذَهَبْتُ, with a damma. We is ذَهَبْنَا. They, masculine, is ذَهَبُوا. The alif written after that waw is silent. Do not pronounce it. They, feminine, is ذَهَبْنَ. Most of these verbs are built on three root letters.",
      },
      {
        title: "مَا, نَعَمْ, بَلَى, لِأَنَّ",
        body: "Put مَا in front of a past verb and the action did not happen: مَا ذَهَبَ, he did not go. A negative question is the tricky part. If someone asks أَلَسْتَ مُسْلِمًا؟, “are you not a Muslim?”, بَلَى overturns the negation. A Muslim answers بَلَى، أَنَا مُسْلِمٌ, yes, I am. نَعَمْ agrees with the negative, so it would mean “yes, I am not”. لِأَنَّ means because, and it governs the next sentence the way إِنَّ does: ذَهَبْتُ لِأَنَّ الجَوَّ جَمِيلٌ, I went because the weather is beautiful. The weather is منصوب.",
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
        body: "Every verbal sentence has a doer, the faa'il. That doer is مرفوع. It can be a noun you can see, or a pronoun hidden in the verb. Here is the part that surprises people. If the noun comes after the verb, the verb does not take a plural ending. You say ذَهَبَ الطُّلَّابُ, the students went, and ذَهَبَتِ الطَّالِبَاتُ, the female students went. ذَهَبُوا الطُّلَّابُ is wrong, because the waw would be one subject and the noun would be a second subject. If you put the noun first, the sentence has changed. The noun is now a mubtada, and the verb may show the plural pronoun: الطُّلَّابُ ذَهَبُوا.",
      },
      {
        title: "The object",
        body: "The maf'ool bihi is the noun that receives the action. It is منصوب. In فَتَحَ الوَلَدُ البَابَ the boy is the doer, so he has a damma, and the door is what was opened, so it has a fatḥa. A pronoun can be that object too: رَأَيْتُهُ, I saw him. Be careful with رَأَيْتُ أُمَّهُ. The object is أُمَّ, his mother. The ه is only “his”. It is not the object.",
      },
      {
        title: "A kasra that helps pronunciation",
        body: "When a tanween is followed by a word with ال, two sukoons would meet, and Arabic will not allow that. So the noon of the tanween takes a kasra to help you pronounce it. شَرِبَ حَامِدٌ المَاءَ is said شَرِبَ حَامِدُنِ المَاءَ.",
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
        body: "The same letters can mean four different people. You tell them apart by the vowel. Fatḥa on the ta is you, a man: ذَهَبْتَ. Kasra on the ta is you, a woman: ذَهَبْتِ. Damma on the ta is I: ذَهَبْتُ. If the ta has a sukoon and the letter before it has a fatḥa, it is she: ذَهَبَتْ. So do not read every ذهبت as “I”. Look at the vowel.",
      },
      {
        title: "11 to 19, feminine noun",
        body: "The thing you count is still one word in the منصوب, just as it was with masculine nouns. Eleven and twelve agree with a feminine noun in both halves: إِحْدَى عَشْرَةَ طَالِبَةً and اِثْنَتَا عَشْرَةَ طَالِبَةً. From 13 to 19 the first half takes the opposite gender, so the ة comes off, and the second half agrees, so it is عَشْرَة with a sukoon on the ش: ثَلَاثَ عَشْرَةَ طَالِبَةً. In eighteen, ثَمَانِي عَشْرَةَ, the yaa has no vowel. Twelve still declines in the first half. مرفوع is اِثْنَتَا عَشْرَةَ. منصوب and مجرور are اِثْنَتَيْ عَشْرَةَ.",
      },
      {
        title: "أَيٌّ، أَنَّ، ظَنَّ",
        body: "أَيٌّ means which, and it takes whatever case its job needs. As the starting noun it is مرفوع: أَيُّهُمْ فِي الفَصْلِ؟ As an object it is منصوب: أَيَّ كِتَابٍ قَرَأْتَ؟ After a preposition it is مجرور: بِأَيِّ قَلَمٍ كَتَبْتَ؟ After the verb قَالَ, “he said”, the hamza of inna is kasra: قَالَ إِنَّكَ مُجْتَهِدٌ. After other verbs you use أَنَّ, with a fatḥa. ظَنَّ means “he thought”, and it takes two objects, both منصوب, because you think something to be something: ظَنَنْتُ البَيْتَ قَرِيبًا, I thought the house was near. If you say لِمَ on its own and then pause, a haa is added so the word can be pronounced: لِمَهْ.",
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
        body: "You, a group of men, is ذَهَبْتُمْ or أَكَلْتُمْ. You, a group of women, is ذَهَبْتُنَّ or قَرَأْتُنَّ. “I” is still the damma on ta: ذَهَبْتُ. A pronoun you can see written on the verb is called visible, like ـتُ or the waw of ـوا. A pronoun you cannot see is hidden. That is the “he” inside ذَهَبَ and the “she” inside ذَهَبَتْ.",
      },
      {
        title: "Attached objects",
        body: "رَأَيْتُهُ means I saw him. The ه is him, stuck to the verb. If the letter before that haa has a kasra, the haa takes a kasra too: رَأَيْتِهِ, you, a woman, saw him. The vowel of the haa is lengthened when it comes after a short vowel, as in رَأَيْتُهُ and بِهِ. It stays short after a sukoon or a long vowel, as in مِنْهُ, كَتَبُوهُ, and فِيهِ. Before a word with ال, the meem of ـتُمْ takes a damma, and a feminine ta takes a kasra, so you can pronounce the next word: كَتَبْتُمُ الدَّرْسَ and ذَهَبَتِ البِنْتُ.",
      },
      {
        title: "A waw before the object",
        body: "When the subject is “you” masculine plural, Arabic puts a waw between the verb and the object pronoun. You do not say رأيتمُه. You say رَأَيْتُمُوهُ, you saw him, and سَأَلْتُمُوهَا, you asked her. كَانَ can have a whole clause as what it says about its subject: كَانَ الطَّالِبُ يَكْتُبُ, the student was writing. A single-word khabar and its case wait until lesson 30. ذُو still means possessor. أَبْشِرْ means be of good cheer.",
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
        body: "You already know that an ordinary object ends in fatḥa. A sound feminine plural breaks that habit. The plural that ends in ـات uses kasra when it is منصوب and kasra again when it is مجرور. So you say رَأَيْتُ الطَّالِبَاتِ, I saw the female students, and مَرَرْتُ بِالطَّالِبَاتِ, I passed by the female students, and إِنَّ الطَّالِبَاتِ مُجْتَهِدَاتٌ, indeed the female students are hard-working. When that same plural is مرفوع, it goes back to a damma: الطَّالِبَاتُ.",
      },
      {
        title: "Noon of protection, and wonder",
        body: "“Me” on a verb is not a bare yaa. It is ـنِي. The noon protects the vowel of the verb, so you can still hear the difference between a man and a woman. رَأَيْتَنِي is you, a man, saw me. رَأَيْتِنِي is you, a woman, saw me. That noon is called the noon of protection. Wonder is a small pattern that means how very. You say مَا أَفْعَلَهُ. مَا أَجْمَلَ هٰذِهِ السَّيَّارَةَ means how beautiful this car is.",
      },
      {
        title: "Calling, كَمْ after a preposition, relatives",
        body: "When you call one name by itself, يا gives it a single damma and no tanween: يَا مُحَمَّدُ. If the name is joined to another noun, it becomes منصوب: يَا عَبْدَ اللهِ. أبو changes to أبا in that منصوب: يَا أَبَا بَكْرٍ. After a preposition, the noun of كم may be منصوب or مجرور. Both بِكَمْ دِرْهَمًا and بِكَمْ دِرْهَمٍ are accepted, and it is still one noun. The relatives are الَّذِي for a man, الَّتِي for a woman, الَّذِينَ for men, and اللَّاتِي or اللَّائِي for women. The question word ما drops its alif after a preposition and joins to it: لِمَ means why, بِمَ means with what, عَمَّ means about what, and مِمَّ means from what. One and two are adjectives, so they are also a describing word: طَالِبٌ وَاحِدٌ.",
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
        body: "The past is an action that is finished. The present, المضارع, is an action happening now or still ahead of you. The command asks someone to do it. You recognise the present because it starts with أ, ت, ي, or ن. I go is أَذْهَبُ. You or she goes is تَذْهَبُ. He goes is يَذْهَبُ. We go is نَذْهَبُ.",
      },
      {
        title: "Four patterns",
        body: "You cannot guess the middle vowel from the English meaning. You hear it, and you learn the past and the present together. Some verbs have fatḥa in the past and damma in the present: نَصَرَ يَنْصُرُ and كَتَبَ يَكْتُبُ. Some have fatḥa then kasra: ضَرَبَ يَضْرِبُ and جَلَسَ يَجْلِسُ. Some have fatḥa then fatḥa: فَتَحَ يَفْتَحُ. Some have kasra then fatḥa: سَمِعَ يَسْمَعُ. If you only memorise the past, the present vowel will surprise you.",
      },
      {
        title: "21 to 30, masculine, and لَعَلَّ",
        body: "The tens, twenty and thirty and so on, decline like a sound masculine plural. مرفوع is عِشْرُونَ, with ون. منصوب and مجرور are عِشْرِينَ, with ين. The thing you count is one word in the منصوب. Twenty-one agrees, because 1 agrees: وَاحِدٌ وَعِشْرُونَ طَالِبًا. Twenty-two agrees too: اِثْنَانِ وَعِشْرُونَ طَالِبًا. From 23 to 29 the first half takes the opposite look of the noun. Male students are masculine, so three takes ة: ثَلَاثَةٌ وَعِشْرُونَ طَالِبًا. لَعَلَّ can mean hope, and it can also mean concern, a fear of what may happen. Either way it still governs like إِنَّ. إِلَّا makes an exception, and the thing you except is منصوب: السَّاعَةُ الثَّالِثَةُ إِلَّا رُبْعًا, three o’clock except a quarter.",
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
        body: "يَذْهَبُونَ is they, a group of men, go. تَذْهَبُ is two people at once: she goes, and also you, a man, go. The sentence around it tells you which one is meant. يَذْهَبْنَ is they, a group of women, go. تَذْهَبُونَ is you, a group of men, go. أَذْهَبُ is I go, whether the speaker is a man or a woman.",
      },
      {
        title: "Future and negation",
        body: "يَذْهَبُ by itself can be now or later. Put س in front of it and you are talking about later: سَيَذْهَبُ, he will go. Do not put س on a question. The question is مَتَى تَذْهَبُ؟, when do you go? مَا is for the past. لَا is for the present, and the verb keeps its ordinary ending: لَا يَذْهَبُ, he does not go.",
      },
      {
        title: "The masdar, and أَخٌ لِي",
        body: "دَخَلَ means he entered. يَدْخُلُ means he enters. دُخُولٌ is the masdar, the noun “entering”. It has no tense and no doer. It is just the name of the action. أَخٌ لِي means a brother of mine. The noun stays indefinite, and لِي comes after it. You do not say أخي لي for this meaning. أَمَّا means as for.",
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
        body: "Three forms were still missing. تَذْهَبِينَ is you, one woman, go. تَذْهَبْنَ is you, a group of women, go. نَذْهَبُ is we go. With these, you can recognise almost every present verb. The dual forms come in lesson 35.",
      },
      {
        title: "The adverb of time",
        body: "المفعول فيه is the noun that tells you when the action happened. It is منصوب, because it is filling in the time of the verb. رَجَعَ بِلَالٌ يَوْمَ الأَحَدِ means Bilal returned on Sunday, and يوم is منصوب. The days, in order, are الأَحَد, الاِثْنَيْن, الثُّلَاثَاء, الأَرْبِعَاء, الخَمِيس, الجُمُعَة, and السَّبْت.",
      },
      {
        title: "Kasra or fatḥa",
        body: "إن and أن mean the same kind of “that”, but the hamza changes with the verb in front of it. After قَالَ the hamza is kasra: قَالَ إِنَّهُ مَرِيضٌ, he said that he is ill. After other verbs the hamza is fatḥa: عَرَفْتُ أَنَّهُ مَرِيضٌ, I knew that he is ill. أن is still a sister of إن, so its ism is منصوب and its khabar is مرفوع.",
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
        body: "Read them as people, not as a chart you have to stare at. He goes: يَذْهَبُ. She goes: تَذْهَبُ. They, men, go: يَذْهَبُونَ. They, women, go: يَذْهَبْنَ. You, a man, go: تَذْهَبُ. You, a woman, go: تَذْهَبِينَ. You, men, go: تَذْهَبُونَ. You, women, go: تَذْهَبْنَ. I go: أَذْهَبُ. We go: نَذْهَبُ. The two-person forms wait until lesson 35.",
      },
      {
        title: "The sign of the indicative",
        body: "Indicative means nothing special is pushing the verb. It is just a normal present. On يَذْهَبُ, تَذْهَبُ, أَذْهَبُ, and نَذْهَبُ the sign of that ordinary mood is the final damma. On يَذْهَبُونَ, تَذْهَبُونَ, and تَذْهَبِينَ the sign is that the noon stays. Do not go looking for a damma on those. The noon is the sign. The noon on the feminine plurals يَذْهَبْنَ and تَذْهَبْنَ is different. It is part of the ending, and later lessons will not drop it.",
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
