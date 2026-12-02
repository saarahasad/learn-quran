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
        nameAr: "اسْمُ التَّفْضِيل",
        body: "أَفْعَلُ مِنْ means more than someone else. The person you compare with comes after مِنْ, and that word is مجرور.\nThe word on the pattern أَفْعَلُ refuses تَنْوِين. You use the same shape for a man, a woman, one person, or many.\nبِلَالٌ أَطْوَلُ مِنْ آمِنَةَ. Bilal is taller than Aminah. بِلَالٌ is مرفوع because the sentence starts with him. أَطْوَلُ is the news, and it has a ضَمَّة with no تَنْوِين. آمِنَةَ is after مِنْ, so it is مجرور, and because it is a name it shows that with one فَتْحَة.\nWith a pronoun you say أَطْوَلُ مِنِّي, taller than me, or أَطْوَلُ مِنْكَ, taller than you.\nDrop مِنْ and join أَفْعَلُ to an indefinite noun, and the meaning becomes the most. فَاطِمَةُ أَكْبَرُ طَالِبَةٍ فِي الفَصْلِ means Fatimah is the oldest student in the class. طَالِبَةٍ is مجرور because it belongs to أَكْبَرُ.",
      },
      {
        title: "كَأَنَّ and لٰكِنَّ",
        nameAr: "إِنَّ وَأَخَوَاتُهَا",
        body: "كَأَنَّ and لٰكِنَّ belong to إِنَّ وَأَخَوَاتُهَا, with إِنَّ، أَنَّ، and لَعَلَّ. The noun they talk about is منصوب. The news about that noun is مرفوع.\nكَأَنَّ means as if. كَأَنَّ الإِمَامَ مَرِيضٌ means it is as if the imam is ill. الإِمَامَ is the noun, so it takes a فَتْحَة. مَرِيضٌ is the news, so it stays مرفوع.\nلٰكِنَّ means but. لٰكِنَّ حَامِدًا كَسْلَانُ means but Hamid is lazy. حَامِدًا is منصوب. كَسْلَانُ is مرفوع, and it has no تَنْوِين because that pattern refuses it.\nأَلَيْسَ كَذٰلِكَ؟ means is it not so? أَيُّهُمَا means which of the two?",
      },
      {
        title: "11 to 19 with a masculine noun",
        nameAr: "العَدَدُ المُرَكَّب",
        body: "From 11 to 19 with a masculine noun, you count one single thing, and that thing is منصوب.\n11 and 12 agree with the noun in both halves. From 13 to 19 the first half takes ة, because the thing is masculine, and the second half is عَشَرَ.\nBoth halves sit on a فَتْحَة. They do not change for the job of the sentence. The only exception is the first half of 12.\nأَحَدَ عَشَرَ طَالِبًا is eleven male students. Both halves agree, and طَالِبًا is one student, منصوب. ثَلَاثَةَ عَشَرَ طَالِبًا is thirteen. Three has taken ة.\n12 when the whole number is مرفوع is اِثْنَا عَشَرَ. When the number is منصوب or مجرور it is اِثْنَيْ عَشَرَ. عَشَرَ never leaves the فَتْحَة.\nFirst and second, as ordinary describing words, are الطَّالِبُ الأَوَّلُ and الطَّالِبَةُ الأُولَى.",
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
        nameAr: "الفِعْلُ المَاضِي",
        body: "On a past verb, the ending is the person who did the action. You do not need a separate word for he or she.\nذَهَبَ already means هُوَ went. The هُوَ is hidden inside the verb. There is no extra letter.\nذَهَبَتْ already means هِيَ went. The تْ at the end is what makes it feminine.\nIf a noun comes after the verb, that noun is the one who did it, and the verb has already agreed with it. ذَهَبَتْ فَاطِمَةُ means Fatimah went. The تْ matches Fatimah, and فَاطِمَةُ is مرفوع.",
      },
      {
        title: "Endings you can see",
        nameAr: "الضَّمَائِرُ المُتَّصِلَة",
        body: "When the ending is ت, the little vowel on that ت tells you which person. The letters look alike. The vowel is the difference.\nذَهَبْتَ, with a فَتْحَة, is أَنْتَ. ذَهَبْتِ, with a كَسْرَة, is أَنْتِ. ذَهَبْتُ, with a ضَمَّة, is أَنَا.\nA group adds more letters after that. ذَهَبْتُمْ is أَنْتُمْ. ذَهَبْتُنَّ is أَنْتُنَّ. ذَهَبْنَا is نَحْنُ.\nذَهَبُوا is هُمْ. The أَلِف written after the وَاو is silent. You do not pronounce it. ذَهَبْنَ is هُنَّ.",
      },
      {
        title: "مَا, نَعَمْ, بَلَى, لِأَنَّ",
        nameAr: "مَا النَّافِيَة",
        body: "مَا in front of a past verb means it did not happen. مَا ذَهَبَ means he did not go. The verb stays past. Nothing about its ending changes.\nبَلَى and نَعَمْ are both yes, and they do different jobs. نَعَمْ agrees with what was said. بَلَى overturns a negative question.\nIf someone asks أَلَسْتَ مُسْلِمًا؟, are you not a Muslim?, a Muslim answers بَلَى. That yes cancels the “not”.\nلِأَنَّ means because. It governs like إِنَّ, so the noun after it is منصوب. In the course sentence, الجَوَّ is that منصوب noun.",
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
        nameAr: "الفَاعِل",
        body: "The doer, the person who does the action, is مرفوع. If that person is named after the verb, the verb stays singular even when the doer is plural.\nذَهَبَ الطُّلَّابُ means the students went. The verb is still the “he” form, because the noun comes after it. الطُّلَّابُ is مرفوع. ذَهَبَتِ الطَّالِبَاتُ is the same for female students. The كَسْرَة on the ت is only so the word can be pronounced before ال.\nذَهَبُوا الطُّلَّابُ is wrong. The و and the noun would both be claiming to be the doer.\nIf the noun comes first, the verb may show the plural. الطُّلَّابُ ذَهَبُوا means the students, they went.",
      },
      {
        title: "The object",
        nameAr: "المَفْعُولُ بِهِ",
        body: "The object is the thing the action lands on, and it is منصوب.\nفَتَحَ الوَلَدُ البَابَ means the boy opened the door. الوَلَدُ did it, so he is مرفوع. البَابَ is what was opened, so it is منصوب. You can see the فَتْحَة on the door.\nA pronoun can be the object, and it sticks to the verb. رَأَيْتُهُ means I saw him. The ه is him.\nIn رَأَيْتُ أُمَّهُ the object is أُمَّ, his mother, and that word is منصوب. The ه only means his. It is not a second object.",
      },
      {
        title: "A kasra that helps pronunciation",
        nameAr: "اِلْتِقَاءُ السَّاكِنَيْن",
        body: "Arabic does not like two سُكُون letters in a row. تَنْوِين is a noon you hear, and it has no vowel. If the next word starts with ال, that noon is given a كَسْرَة so you can pronounce it.\nYou see شَرِبَ حَامِدٌ المَاءَ written with a ضَمَّة and تَنْوِين on Hamid. You say it حَامِدُنِ المَاءَ. The نِ is only for the mouth. Hamid is still مرفوع.\nThe meaning is Hamid drank the water. المَاءَ is what he drank, so it is منصوب.",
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
    title: "أَنْتِ, and 11–19 feminine",
    titleAr: "ذَهَبْتِ والعَدَدُ مَعَ المُؤَنَّثِ",
    focus: "Look at the vowel on the ta before you decide who went. Then, for 11 to 19 with a feminine noun, 11 and 12 agree, and from 13 the first half drops ة.",
    rules: [
      {
        title: "ذَهَبْتِ",
        nameAr: "تَاءُ الفَاعِل",
        body: "Four people share the letter ت. Only the vowel, or the missing vowel, tells them apart.\nذَهَبْتَ with a فَتْحَة is أَنْتَ. ذَهَبْتِ with a كَسْرَة is أَنْتِ.\nذَهَبْتُ with a ضَمَّة is أَنَا. ذَهَبَتْ with no vowel on the ت is هِيَ.\nSay the vowel out loud before you choose. The letters alone are not enough.",
      },
      {
        title: "11 to 19, feminine noun",
        nameAr: "العَدَدُ المُرَكَّب",
        body: "From 11 to 19 with a feminine noun, you still count one thing, and that thing is منصوب. 11 and 12 agree with her. From 13 the first half drops ة, the opposite of the masculine teen.\nإِحْدَى عَشْرَةَ طَالِبَةً is eleven female students. Both halves agree, and طَالِبَةً is one student, منصوب. ثَلَاثَ عَشْرَةَ طَالِبَةً is thirteen. Three has no ة.\nThe second half is عَشْرَة, and the ش has a سُكُون. The masculine ten, عَشَرَ, has a فَتْحَة on the ش. That is how you hear which one you are saying.\nEighteen keeps the يَاء with no vowel: ثَمَانِي عَشْرَةَ.\n12 when مرفوع is اِثْنَتَا عَشْرَةَ. When منصوب or مجرور it is اِثْنَتَيْ عَشْرَةَ.",
      },
      {
        title: "أَيٌّ، أَنَّ، ظَنَّ",
        nameAr: "أَنَّ مِنْ إِنَّ وَأَخَوَاتِهَا",
        body: "أَيٌّ means which, and it takes the ending of whatever job it is doing. It is not stuck on one vowel.\nAs the noun a sentence starts with, it is مرفوع: أَيُّهُمْ, which of them. As the object, it is منصوب: أَيَّ كِتَابٍ, which book. After a preposition it is مجرور: بِأَيِّ قَلَمٍ, with which pen.\nAfter قَالَ, he said, the word “that” has a كَسْرَة: إِنَّ. After other verbs it has a فَتْحَة: أَنَّ.\nظَنَّ means he thought, and it takes two objects. Both are منصوب. ظَنَنْتُ البَيْتَ قَرِيبًا means I thought the house was near.\nلِمَ paused on its own, with nothing after it, is said لِمَهْ.",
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
        body: "Some pronouns are written on the verb. Those are visible. Some are only understood. Those are hidden.\nYou can see the ending in ذَهَبْتُمْ, that is أَنْتُمْ, in ذَهَبْتُنَّ, that is أَنْتُنَّ, and in ذَهَبْتُ, that is أَنَا.\nYou cannot see a separate letter for هُوَ in ذَهَبَ. هُوَ is hidden inside the verb. هِيَ in ذَهَبَتْ is the same kind of hidden pronoun. The تْ only shows that it is هِيَ.",
      },
      {
        title: "Attached objects",
        nameAr: "ضَمِيرُ النَّصْبِ المُتَّصِل",
        body: "The object pronoun is not a separate word. It sticks to the end of the verb. رَأَيْتُهُ means أَنَا saw هُوَ. تُ is أَنَا, and ه is هُوَ.\nIf the letter before the ه has a كَسْرَة, the ه takes a كَسْرَة too. رَأَيْتِهِ means أَنْتِ saw هُوَ.\nAfter a short vowel the ه is long: رَأَيْتُهُ and بِهِ. After a سُكُون or a long vowel it is short: مِنْهُ and فِيهِ.\nBefore ال, the م of تُمْ takes a ضَمَّة so two silent letters do not meet: كَتَبْتُمُ الدَّرْسَ. A feminine ت takes a كَسْرَة for the same reason: ذَهَبَتِ البِنْتُ.",
      },
      {
        title: "A waw before the object",
        body: "When أَنْتُمْ takes an object pronoun, a وَاو is inserted before that pronoun. رَأَيْتُمُوهُ means أَنْتُمْ saw هُوَ. سَأَلْتُمُوهَا means أَنْتُمْ asked هِيَ. رَأَيْتُمُهُ, with no وَاو, is not the form.\nكَانَ can take a whole clause as its news. كَانَ الطَّالِبُ يَكْتُبُ means the student was writing. The news is the clause يَكْتُبُ, so you do not put a فَتْحَة on it.\nA one-word news of كَانَ is different, and that rule waits until lesson 30.",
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
        nameAr: "جَمْعُ المُؤَنَّثِ السَّالِم",
        body: "A feminine plural that ends in ات does not use a فَتْحَة for منصوب. It uses a كَسْرَة for منصوب, and the same كَسْرَة for مجرور.\nمرفوع is still a ضَمَّة. الطَّالِبَاتُ means the female students, as the doer or the starting noun.\nرَأَيْتُ الطَّالِبَاتِ means I saw the female students. They are the object, but the ending is a كَسْرَة, not a فَتْحَة. مَرَرْتُ بِالطَّالِبَاتِ is after a preposition, and the ending looks the same. إِنَّ الطَّالِبَاتِ is the same كَسْرَة, because the noun of إِنَّ is منصوب.",
      },
      {
        title: "Noon of protection, and wonder",
        nameAr: "نُونُ الوِقَايَة",
        body: "“Me” as the object of a verb is ـنِي. The ن is called the noon of protection. It sits between the verb and the ي so the verb’s ending is not swallowed.\nرَأَيْتَنِي means أَنْتَ saw me. رَأَيْتِنِي means أَنْتِ saw me. The vowel on the ت is still the person. The نِي is me.\nWonder has its own pattern, مَا أَفْعَلَهُ. مَا أَجْمَلَ هٰذِهِ السَّيَّارَةَ means how beautiful this car is. The verb after مَا sits on a فَتْحَة.",
      },
      {
        title: "Calling, كَمْ after a preposition, relatives",
        nameAr: "النِّدَاء",
        body: "When you call one single name, you put يَا in front and give the name one ضَمَّة, with no تَنْوِين. يَا مُحَمَّدُ means O Muhammad.\nIf the name is two words joined together, the one you call is منصوب. يَا عَبْدَ اللهِ means O Abdullah. يَا أَبَا بَكْرٍ means O Abu Bakr. عَبْدَ and أَبَا are منصوب because they are joined to the next noun.\nAfter a preposition, كَمْ may be منصوب or مجرور. The thing you count is still one word.\nThe relatives are الَّذِي for a man, الَّتِي for a woman, الَّذِينَ for men, and اللَّاتِي or اللَّائِي for women.\nمَا drops its أَلِف after a preposition. You write لِمَ، بِمَ، عَمَّ، مِمَّ.",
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
        nameAr: "الفِعْلُ المُضَارِع",
        body: "Every present verb starts with one of four letters.\nأ is أَنَا. The verb is أَذْهَبُ.\nت is أَنْتَ or هِيَ. The verb is تَذْهَبُ. ت with ينَ is أَنْتِ.\nي is هُوَ. The verb is يَذْهَبُ. ي with ونَ is هُمْ. ي with نَ is هُنَّ.\nن is نَحْنُ. The verb is نَذْهَبُ.\nThe past says the action is finished. The present says it is happening now, or it is still ahead. The command asks someone to do it.",
      },
      {
        title: "Four patterns",
        nameAr: "أَبْوَابُ الثُّلَاثِيّ",
        body: "You learn a verb as a pair: the past, then the present. The vowel in the middle of the present is part of that pair. You cannot guess it from the English.\nنَصَرَ يَنْصُرُ and كَتَبَ يَكْتُبُ have a ضَمَّة in the present. ضَرَبَ يَضْرِبُ and جَلَسَ يَجْلِسُ have a كَسْرَة. فَتَحَ يَفْتَحُ and سَمِعَ يَسْمَعُ have a فَتْحَة.\nسَمِعَ is heard as يَسْمَعُ, with a فَتْحَة, not a كَسْرَة. The pair is the rule.",
      },
      {
        title: "21 to 30, masculine, and لَعَلَّ",
        nameAr: "أَلْفَاظُ العُقُود",
        body: "Twenty, thirty, and the rest of the tens behave like a masculine plural. ون means the ten is مرفوع. ين means it is منصوب or مجرور. The thing you count is one word, and that word is منصوب.\nمرفوع is عِشْرُونَ. منصوب and مجرور are عِشْرِينَ.\n21 and 22 agree with the noun. وَاحِدٌ وَعِشْرُونَ طَالِبًا is twenty-one male students. وَاحِدٌ matches طَالِبًا, the ten is مرفوع, and the student is one word, منصوب.\nFrom 23 to 29, masculine, the first half takes ة. ثَلَاثَةٌ وَعِشْرُونَ طَالِبًا is twenty-three. Three has ة because the student is male.\nلَعَلَّ is hope or concern, and either way it governs like إِنَّ: the noun is منصوب and the news is مرفوع.\nإِلَّا picks out an exception, and the word it picks out is منصوب.",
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
        body: "Read the beginning and the end together. That pair tells you who is doing the present action.\nيَذْهَبُونَ is هُمْ. It starts with ي and ends with ونَ. يَذْهَبْنَ is هُنَّ. It starts with ي and ends with نَ, and that نَ never drops.\nتَذْهَبُ is هِيَ or أَنْتَ. تَذْهَبُونَ is أَنْتُمْ: ت for أَنْتَ, and ونَ for the group.\nأَذْهَبُ is أَنَا, a man or a woman. The أ is the mark of the speaker.",
      },
      {
        title: "Future and negation",
        nameAr: "لَا النَّافِيَة",
        body: "سَ stuck to the front of a present verb pins it to the future. سَيَذْهَبُ means he will go. Do not put س inside a question in this course.\nThe question is مَتَى تَذْهَبُ؟, when do you go? Not مَتَى سَتَذْهَبُ.\nمَا in front of a past verb means did not. لَا in front of a present verb means does not, and the ضَمَّة stays. لَا يَذْهَبُ means he does not go. The verb is still ordinary present, مرفوع.",
      },
      {
        title: "The masdar, and أَخٌ لِي",
        nameAr: "المَصْدَر",
        body: "A verb tells you the time and who did it. A masdar is the noun that names the action itself. It has no time, and it does not say who did it.\nدَخَلَ means he entered. The action is finished, and “he” is inside the verb. يَدْخُلُ means he enters, now or later.\nدُخُولٌ means entering. That is the masdar. It can sit where a noun sits, and it takes مرفوع, منصوب, or مجرور like any noun.\nأَخٌ لِي means a brother of mine, some brother, not a named one. The noun stays indefinite, so the تَنْوِين stays on أَخٌ. لِي means of mine.",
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
        title: "أَنْتِ، أَنْتُنَّ، نَحْنُ",
        nameAr: "الأَفْعَالُ الخَمْسَة",
        body: "تَذْهَبِينَ is أَنْتِ. تَذْهَبْنَ is أَنْتُنَّ. نَذْهَبُ is نَحْنُ.\nتَذْهَبِينَ ends with ينَ. That person is أَنْتِ.\nتَذْهَبُ keeps تَ and has no ينَ. That person is أَنْتَ.\nتَذْهَبْنَ ends with نَ. That person is أَنْتُنَّ.\nيَذْهَبْنَ ends with the same نَ, and it starts with يَ. That person is هُنَّ.\nنَذْهَبُ starts with نَ and ends with a ضَمَّة. That person is نَحْنُ.\nأَنْتُمَا and هُمَا are the two-person pronouns. Their ending is in lesson 35.",
      },
      {
        title: "The adverb of time",
        nameAr: "المَفْعُولُ فِيهِ",
        body: "A word that answers “when?” is منصوب. It is an adverb of time.\nرَجَعَ بِلَالٌ يَوْمَ الأَحَدِ means Bilal returned on Sunday. رَجَعَ is he returned. بِلَالٌ is the one who returned, so he is مرفوع. يَوْمَ answers when, so it is منصوب. You can see the فَتْحَة on يَوْمَ.\nThe name of the day is joined to يَوْمَ, so الأَحَدِ is مجرور. The منصوب ending belongs to يَوْمَ, not to Sunday.\nThe seven days are الأَحَد، الاِثْنَيْن، الثُّلَاثَاء، الأَرْبِعَاء، الخَمِيس، الجُمُعَة، السَّبْت.",
      },
      {
        title: "Kasra or fatḥa",
        nameAr: "كَسْرُ هَمْزَةِ إِنَّ وَفَتْحُهَا",
        body: "After قَالَ, he said, the word “that” is إِنَّ. The هَمْزَة has a كَسْرَة. After any other verb it is أَنَّ, and the هَمْزَة has a فَتْحَة.\nقَالَ إِنَّهُ مَرِيضٌ means he said that he is ill. Saying is قَالَ, so the hamza is broken.\nعَرَفْتُ أَنَّهُ مَرِيضٌ means I knew that he is ill. Knowing is not saying, so the hamza is open.\nEither way, the noun being talked about is منصوب and the news is مرفوع. Here the noun is the attached ه, and مَرِيضٌ is the news, so it stays مرفوع.",
      },
    ],
    examples: [
      { ar: "سَأُسَافِرُ يَوْمَ الخَمِيسِ.", en: "I will travel on Thursday. The day is منصوب." },
      { ar: "قَالَتْ إِنَّ الاِمْتِحَانَ غَدًا.", en: "She said that the exam is tomorrow." },
      { ar: "سَمِعْتُ أَنَّ المَدْرَسَةَ بَعِيدَةٌ.", en: "I heard that the school is far." },
    ],
    traps: ["قَالَ أَنَّهُ. After qala the hamza is kasra."],
    checks: [
      ask("أَنْتِ, present, is:", ["تَذْهَبِينَ", "تَذْهَبْنَ", "يَذْهَبْنَ", "ذَهَبْتِ"], 0, "أَنْتِ in the present ends in ينَ."),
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
    title: "The full present, when it is مرفوع",
    titleAr: "رَفْعُ المُضَارِعِ",
    focus: "This is the present when nothing stands in front of the verb. The verb is then مرفوع. A verb with no extra ending shows a ضَمَّة. A verb of the five shows a نُون that stays. Later a word will stand in front, and that ending will change.",
    rules: [
      {
        title: "The table",
        body: "Say who it is, then say the verb. The first letter and the ending must both match that person.\nهُوَ is يَذْهَبُ. هِيَ is تَذْهَبُ. هُمْ are يَذْهَبُونَ. هُنَّ are يَذْهَبْنَ.\nأَنْتَ is تَذْهَبُ. أَنْتِ is تَذْهَبِينَ. أَنْتُمْ are تَذْهَبُونَ. أَنْتُنَّ are تَذْهَبْنَ.\nأَنَا is أَذْهَبُ. نَحْنُ is نَذْهَبُ.\nThe two-person forms wait until lesson 35.",
      },
      {
        title: "The sign of رَفْع",
        nameAr: "الأَفْعَالُ الخَمْسَة",
        body: "Nothing stands in front of the verb, so the verb is مرفوع. The sign is a ضَمَّة, or a نُون that stays.\nيَذْهَبُ is هُوَ. Nothing stands in front of it. The last letter has a ضَمَّة. That ضَمَّة is the sign of رَفْع.\nA word of نَصْب, such as أَنْ, changes this sign later. A word of جَزْم, such as لَمْ, changes it too. Neither word is in this table, so the verb stays مرفوع.\nتَذْهَبُ is هِيَ or أَنْتَ. أَذْهَبُ is أَنَا. نَذْهَبُ is نَحْنُ. Each of these has the same ضَمَّة, so each one is مرفوع.\nيَذْهَبُونَ is هُمْ. The ending is ونَ. There is no ضَمَّة on it. The نُون that stays is the sign of رَفْع.\nتَذْهَبُونَ is أَنْتُمْ. The sign is that same نُون.\nتَذْهَبِينَ is أَنْتِ. The ending is ينَ. The sign is that the نُون stays.\nArabic books call يَذْهَبُونَ, تَذْهَبُونَ, and تَذْهَبِينَ three of the five verbs, الأَفْعَالُ الخَمْسَة. The other two are the two-person verbs, in lesson 35. On all five, the sign of رَفْع is the نُون staying.\nيَذْهَبْنَ is هُنَّ. تَذْهَبْنَ is أَنْتُنَّ. This نُون is the women themselves. It is not the sign of رَفْع. The letter before it has a سُكُون. When the نُون of the five verbs drops, this one stays.",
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
      { ar: "أَنْتِ تَكْتُبِينَ، وَهُمْ يَكْتُبُونَ.", en: "The نُون is there. Both verbs are مرفوع." },
    ],
    traps: ["Putting a ضَمَّة on يَذْهَبُونَ as well as the نُون. The نُون is already the sign of رَفْع."],
    checks: [
      ask("“We study” is:", ["نَدْرُسُ", "يَدْرُسُونَ", "تَدْرُسِينَ", "دَرَسْنَا"], 0, "First person plural present begins with noon and ends in damma."),
      ask("The sign of رَفْع on تَذْهَبِينَ is:", ["the نُون remaining", "a final فَتْحَة", "a سُكُون", "the dropping of the يَاء"], 0, "On تَذْهَبِينَ the نُون is the sign of رَفْع. There is no ضَمَّة as well."),
      ask("تَذْهَبُ can mean:", ["هِيَ, or أَنْتَ", "only هِيَ", "هُمْ", "أَنَا"], 0, "The same form covers هِيَ and أَنْتَ. The noun or the pronoun decides."),
    ],
    paper: ask(
      "Which verb is مرفوع?",
      ["يَكْتُبُونَ الوَاجِبَ", "لَنْ يَكْتُبُوا الوَاجِبَ", "لَمْ يَكْتُبُوا الوَاجِبَ", "أَنْ يَكْتُبَ"],
      0,
      "The نُون is still there, and no word of نَصْب or جَزْم stands in front. لَنْ and أَنْ are نَصْب, so the نُون drops or the ending becomes a فَتْحَة. لَمْ is جَزْم, so the نُون drops.",
    ),
  },
];
