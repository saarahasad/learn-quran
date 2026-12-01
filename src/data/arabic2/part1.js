/** Lessons: how to learn this, and lessons 1–8. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART1 = [
  {
    id: "start",
    n: "★",
    title: "How to learn this",
    titleAr: "طَرِيقَةُ التَّعَلُّمِ",
    focus:
      "Before any lesson, learn three words. Every ending in this course is مرفوع, منصوب, or مجرور. Then go through the rules below in order. Each later lesson is one of them, explained.",
    rules: [
      {
        title: "مرفوع، منصوب، مجرور",
        body: "Every ending is مرفوع, منصوب, or مجرور.\nمرفوع is the damma: the doer, the noun a sentence starts with, the khabar.\nمنصوب is the fatḥa: the object, the word after كم, the ism of إن, a single-word khabar of كان or ليس.\nمجرور is the kasra: after a preposition, and the second noun of an idafa.\nFrom 3 to 10 the counted noun is plural and مجرور.",
      },
      {
        title: "Every rule you will learn",
        body: "Learn one line for each lesson, then open that lesson and say it again.\n1. كم: one noun, منصوب. Dual: ان مرفوع, ين otherwise.\n2–3. 1 and 2 agree. 3–10 take the opposite gender. Masculine keeps ة. Noun is plural مجرور.\n4. Read those rules inside a paragraph.\n5–6. A diptote takes no tanween. مجرور is one fatḥa, unless it has ال or is mudaaf.\n7. إن: ism منصوب, khabar مرفوع.\n8. ليس: ism مرفوع, single-word khabar منصوب.\n9. أَفْعَلُ مِنْ compares two things. 11–19: one noun, منصوب.\n10–11. The past ending is the doer. If the noun follows, the verb stays singular. Object منصوب.\n12. The vowel on ت tells who went. Feminine 13–19 drops ة on the first half.\n13. Object pronouns stick to the verb.\n14. Sound feminine plural: kasra for منصوب and for مجرور.\n15. Present starts with أ ت ي ن. Tens use ون and ين.\n16. س is the future. لا negates the present. The masdar names the action.\n17. A time word is منصوب. قال takes إن. Other verbs take أن.\n18. Ordinary present is مرفوع: a damma, or the noon stays.\n19. The command is built from the present.\n20. لا with sukoon means do not. لا with damma means does not.\n21. A four-letter past gives the present prefix a damma.\n22. أن and “in order to” put a fatḥa on the present.\n23. The five verbs drop their noon there.\n24. ما is the past. لا is the present. لن is the future.\n25. Dual again: ان مرفوع, ين otherwise.\n26. لم and لما: a past negative, and the verb is jussive.\n27. Every word is a noun, a verb, or a particle.\n28. Sound masculine plural and the tens: ون مرفوع, ين otherwise.\n29. The whole number grid is on one page.\n30. كان: ism مرفوع, single-word khabar منصوب. أب and أخ: waw, alif, yaa.\n31–34. Weak and doubled verbs: learn which letter drops.\n35. Dual pronouns. The noon drops.\n36. The adjective follows the noun and matches it.",
      },
      {
        title: "How you learn a lesson",
        body: "Say the line, name the ending, then pass the checks.\nRead the Arabic out loud and call the ending مرفوع, منصوب, or مجرور.\nA miss on the paper means open that lesson and say the line again.",
      },
    ],
    examples: [
      { ar: "الطَّالِبُ فِي الفَصْلِ.", en: "الطالب is مرفوع. It is the noun the sentence starts with, so it has a damma." },
      { ar: "رَأَيْتُ الطَّالِبَ.", en: "الطالب is منصوب. It is the object of رأيت, so it has a fatḥa." },
      { ar: "مَرَرْتُ بِالطَّالِبِ.", en: "الطالب is مجرور. It comes after ب, so it has a kasra." },
    ],
    traps: ["Skipping the final vowel. On this paper the vowel is the answer, so read it."],
    checks: [
      ask(
        "Which lessons are one system?",
        ["The number lessons, from 1–10 through 1000", "The vocabulary lists only", "The reading passages only", "The preface"],
        0,
        "The number is one system. You meet it in lessons 2, 3, 9, 12, 28 and 29, and lesson 29 puts the whole grid on one page.",
      ),
      ask(
        "A lesson is done when:",
        ["You can say the rule and pass its checks", "You recognise the Arabic title", "You have skimmed the English", "You copied the examples"],
        0,
        "Saying the rule and passing the checks is how you know you learned it. The checks are the exam in a small form.",
      ),
    ],
    paper: ask(
      "The first decision on a number question is:",
      [
        "The gender of the counted noun, and which range the number is in",
        "Whether the sentence is about a school",
        "How many letters the number has",
        "Whether the speaker is first person",
      ],
      0,
      "Ask two questions first. Is the thing you are counting masculine or feminine? Then which range is the number in: 1–2, 3–10, 11–12, 13–19, the tens, or 100 and 1000? Those two answers fix the form and the case.",
    ),
  },
  {
    id: "l01",
    n: "1",
    title: "How many, and the dual",
    titleAr: "كَمْ والمُثَنَّى",
    focus: "كَمْ means how many. The word after it stays one word, and it takes the منصوب ending. When you mean exactly two, you change the noun’s ending instead of adding a number.",
    rules: [
      {
        title: "One, two, and more",
        body: "Arabic has its own form for exactly two.\nOne book كِتَابٌ. Two books كِتَابَانِ.\nHe is هُوَ. She is هِيَ. Two people, men or women, are هُمَا.\nA dual noun takes a dual adjective: سَيَّارَتَانِ جَدِيدَتَانِ.",
      },
      {
        title: "كَمْ",
        body: "After كَمْ the noun is one word, indefinite, and منصوب.\nكَمْ كِتَابًا؟ even when the true number is twenty. Never a plural.\nTanween fatḥa takes an alif: كِتَابًا. On ة there is no alif: سَيَّارَةً.\nFeminine “this”: هَاتَانِ when مرفوع, هَاتَيْنِ when منصوب or مجرور.",
      },
      {
        title: "Dual endings",
        body: "A dual ends in ان when مرفوع, and in ين when منصوب or مجرور.\nSubject or starting noun: كِتَابَانِ، أَخَوَانِ.\nObject, or after a preposition: كِتَابَيْنِ، أَخَوَيْنِ.\nأَخٌ grows a waw when it becomes two: أَخَوَانِ.",
      },
    ],
    examples: [
      { ar: "كَمْ قَلَمًا فِي الحَقِيبَةِ؟", en: "How many pens are in the bag? The pen is one word, and it is منصوب." },
      { ar: "عِنْدِي أُخْتَانِ.", en: "I have two sisters. The dual is مرفوع." },
      { ar: "رَأَيْتُ سَيَّارَتَيْنِ جَدِيدَتَيْنِ.", en: "I saw two new cars. Both words are the object, so they take ين." },
    ],
    traps: [
      "People put a plural after كَمْ. The specifying noun is one thing: كِتَابًا, not كُتُبًا.",
      "People leave the مرفوع dual on an object or after a preposition. There the ending has to be ـَيْن.",
    ],
    checks: [
      ask("Choose the tamyeez of كَمْ.", ["كَمْ طَالِبًا؟", "كَمْ طُلَّابٍ؟", "كَمْ طَالِبٌ؟", "كَمْ طَالِبَانِ؟"], 0, "كم wants one student, not a plural, and the ending is منصوب tanween. طَالِبًا is that form."),
      ask("“Two new books”, as the object of “I bought”, is:", ["كِتَابَيْنِ جَدِيدَيْنِ", "كِتَابَانِ جَدِيدَانِ", "كُتُبٍ جَدِيدَةٍ", "كِتَابًا جَدِيدًا"], 0, "An object is منصوب, so the dual ending is ين, and the adjective copies that same ending."),
      ask("The dual of هٰذِهِ, مرفوع, is:", ["هَاتَانِ", "هٰذَانِ", "هٰؤُلَاءِ", "هُمَا"], 0, "هٰذَانِ is the dual of the masculine هٰذَا. The feminine هٰذِهِ becomes هَاتَانِ when it is مرفوع."),
    ],
    paper: ask(
      "كَمْ … فِي الفَصْلِ؟ Fill the blank for “female students”.",
      ["طَالِبَةً", "طَالِبَاتٍ", "طَالِبَةٌ", "طَالِبَتَانِ"],
      0,
      "كم is still asking how many, so you give it one female student in the منصوب: طَالِبَةً. The plural and the dual are the wrong number.",
    ),
  },
  {
    id: "l02",
    n: "2",
    title: "Numbers 1–10, masculine noun",
    titleAr: "العَدَدُ مَعَ المَعْدُودِ المُذَكَّرِ",
    focus: "When you count a masculine noun, 1 and 2 follow the noun like adjectives. From 3 to 10 the number takes the opposite gender, and the noun becomes a plural in the مجرور.",
    rules: [
      {
        title: "The two words",
        body: "From 3 to 10, a masculine thing puts ة on the number.\nعدد is the number. معدود is the thing you count.\nMale students: ثَلَاثَة, not ثَلَاث.",
      },
      {
        title: "1 and 2",
        body: "1 and 2 come after the noun and agree with it, like an adjective.\nOne male student: طَالِبٌ وَاحِدٌ. Two: طَالِبَانِ اثْنَانِ.\nThe dual already means two. اثْنَانِ only emphasises it.\nIf the noun is منصوب or مجرور, 1 and 2 follow it.",
      },
      {
        title: "3 to 10",
        body: "From 3 to 10 the number comes first, and the noun is plural مجرور.\nثَلَاثَةُ طُلَّابٍ. خَمْسَةُ كُتُبٍ. عَشَرَةُ أَقْلَامٍ.\nThe ش of عَشَرَة has a fatḥa. Eight is ثَمَانِيَة, with ة.\nYou have them, number مرفوع: عِنْدِي خَمْسَةُ كُتُبٍ.\nYou saw them, number منصوب: رَأَيْتُ خَمْسَةَ كُتُبٍ.\nYou passed them, number مجرور: مَرَرْتُ بِخَمْسَةِ كُتُبٍ.\nThe books stay plural مجرور in all three.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "Male students. The number is مرفوع. 1 and 2 follow the noun. From 3 the number comes first.",
          rows: [
            { n: "1", ar: "طَالِبٌ وَاحِدٌ", en: "one male student" },
            { n: "2", ar: "طَالِبَانِ اثْنَانِ", en: "two male students" },
            { n: "3", ar: "ثَلَاثَةُ طُلَّابٍ", en: "three. The number has ة." },
            { n: "4", ar: "أَرْبَعَةُ طُلَّابٍ", en: "four" },
            { n: "5", ar: "خَمْسَةُ طُلَّابٍ", en: "five" },
            { n: "6", ar: "سِتَّةُ طُلَّابٍ", en: "six" },
            { n: "7", ar: "سَبْعَةُ طُلَّابٍ", en: "seven" },
            { n: "8", ar: "ثَمَانِيَةُ طُلَّابٍ", en: "eight. The ة stays." },
            { n: "9", ar: "تِسْعَةُ طُلَّابٍ", en: "nine" },
            { n: "10", ar: "عَشَرَةُ طُلَّابٍ", en: "ten. The ش has a fatḥa." },
          ],
        },
      ],
    },
    examples: [
      { ar: "فِي الفَصْلِ طَالِبٌ وَاحِدٌ.", en: "There is one student in the class. واحد comes after the noun and matches it, because 1 is an adjective." },
      { ar: "قَرَأْتُ خَمْسَةَ كُتُبٍ.", en: "I read five books. The number is منصوب, and the books stay مجرور." },
      { ar: "بِكَمْ رِيَالًا هٰذَا؟", en: "How many riyals is this? This is كم, so ريال is one word and منصوب." },
    ],
    traps: [
      "People write ثَلَاثُ طُلَّابٍ for three male students. طُلَّاب means male students, so it is masculine. From 3 to 10 the number takes the opposite look of the thing you count. The opposite of masculine is the form with ة, the round taa marbuta on the end of the number. Three male students is ثَلَاثَةُ طُلَّابٍ. ثَلَاثُ, with no ة, is the form you save for feminine things, such as female students.",
      "Leaving the counted noun singular after 5. From 3 to 10 that noun is plural and مجرور.",
    ],
    checks: [
      ask("“Seven male students”, مرفوع:", ["سَبْعَةُ طُلَّابٍ", "سَبْعُ طُلَّابٍ", "سَبْعَةُ طَالِبًا", "سَبْعَةَ طَالِبٍ"], 0, "طُلَّاب means male students, so it is masculine. From 3 to 10 the number takes the opposite look, which means it ends in ة: سَبْعَةُ. The students themselves are plural and مجرور. Nothing in the sentence has made the number منصوب, so seven stays مرفوع."),
      ask("“One book”, as an object:", ["كِتَابًا وَاحِدًا", "كِتَابٌ وَاحِدٌ", "كِتَابٍ وَاحِدٍ", "كُتُبًا وَاحِدًا"], 0, "One is an adjective. The book is the object, so both words take the منصوب. It is still one book, not a plural."),
      ask("The ش in عَشَرَةُ كُتُبٍ has:", ["a fatḥa", "a sukoon", "a kasra", "no vowel, because it is a diptote"], 0, "عَشَرَة is the ten that has ة, the one you use with a masculine noun. Its ش has a fatḥa. The ten without ة, عَشْر, has a sukoon, and that one is for feminine nouns."),
    ],
    paper: ask(
      "قَرَأْتُ … كُتُبٍ. Choose “four”.",
      ["أَرْبَعَةَ", "أَرْبَعَ", "أَرْبَعُ", "أَرْبَعَةُ"],
      0,
      "كتب is a masculine plural, so four takes ة. قرأت is a verb with an object, so the number is منصوب: أَرْبَعَةَ.",
    ),
  },
  {
    id: "l03",
    n: "3",
    title: "Numbers 1–10, feminine noun",
    titleAr: "العَدَدُ مَعَ المَعْدُودِ المُؤَنَّثِ",
    focus: "Flip lesson 2. If the thing you count is feminine, 1 and 2 take feminine forms, and from 3 to 10 the ة comes off the number.",
    rules: [
      {
        title: "1 and 2",
        body: "With a feminine noun, 1 and 2 still follow the noun and agree.\nوَاحِدَة. اثْنَتَانِ when مرفوع. اثْنَتَيْنِ when منصوب or مجرور.\nطَالِبَةٌ وَاحِدَةٌ. طَالِبَتَانِ اثْنَتَانِ.",
      },
      {
        title: "3 to 10",
        body: "Feminine, 3 to 10: drop ة from the number. The noun stays plural مجرور.\nثَلَاثُ طَالِبَاتٍ. خَمْسُ سَيَّارَاتٍ. عَشْرُ كَلِمَاتٍ.\nThe ش of عَشْر has a sukoon. عَشَرَة, the masculine ten, has a fatḥa.\nEight drops ة and leaves the yaa unvowelled: ثَمَانِي طَالِبَاتٍ.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "Female students. The number is مرفوع. From 3 the ة comes off the number.",
          rows: [
            { n: "1", ar: "طَالِبَةٌ وَاحِدَةٌ", en: "one female student" },
            { n: "2", ar: "طَالِبَتَانِ اثْنَتَانِ", en: "two female students" },
            { n: "3", ar: "ثَلَاثُ طَالِبَاتٍ", en: "three. No ة." },
            { n: "4", ar: "أَرْبَعُ طَالِبَاتٍ", en: "four" },
            { n: "5", ar: "خَمْسُ طَالِبَاتٍ", en: "five" },
            { n: "6", ar: "سِتُّ طَالِبَاتٍ", en: "six" },
            { n: "7", ar: "سَبْعُ طَالِبَاتٍ", en: "seven" },
            { n: "8", ar: "ثَمَانِي طَالِبَاتٍ", en: "eight. The yaa has no vowel." },
            { n: "9", ar: "تِسْعُ طَالِبَاتٍ", en: "nine" },
            { n: "10", ar: "عَشْرُ طَالِبَاتٍ", en: "ten. The ش has a sukoon." },
          ],
        },
      ],
    },
    examples: [
      { ar: "لِي أُخْتَانِ اثْنَتَانِ.", en: "I have two sisters. The dual already means two, and اثنتان agrees with it and adds the emphasis." },
      { ar: "فِي الفَصْلِ عَشْرُ طَالِبَاتٍ.", en: "There are ten female students in the class. The noun is feminine, so ten has no ة, and its ش is silent." },
      { ar: "كَتَبْتُ ثَلَاثَ كَلِمَاتٍ.", en: "I wrote three words. Words are feminine, so three has no ة. The number is منصوب, and the words stay مجرور." },
    ],
    traps: [
      "Copying the masculine pattern and writing خَمْسَةُ طَالِبَاتٍ. Female students take خَمْسُ.",
      "Pronouncing the ش of عَشْرُ طَالِبَاتٍ with a fatḥa. That fatḥa belongs to عَشَرَة, the masculine ten.",
    ],
    checks: [
      ask("“Six female students”, مرفوع:", ["سِتُّ طَالِبَاتٍ", "سِتَّةُ طَالِبَاتٍ", "سِتُّ طَالِبَةً", "سِتَّةُ طُلَّابٍ"], 0, "Female students are feminine, so six drops ة. The noun is plural مجرور, and the number itself is مرفوع."),
      ask("Feminine of اثْنَانِ, after رَأَيْتُ, is:", ["اثْنَتَيْنِ", "اثْنَتَانِ", "اثْنَيْنِ", "اثْنَتَانٌ"], 0, "رأيت makes it an object, so you need the feminine منصوب dual: ـتَيْن."),
      ask("ثَمَانِي مَجَلَّاتٍ — the ي is:", ["unvowelled", "followed by ة", "a dual ending", "the sign of the مجرور"], 0, "Magazines are feminine, so eight drops ة, and the yaa is left with no vowel on it."),
    ],
    paper: ask(
      "عِنْدِي … سَيَّارَاتٍ. Choose “nine”.",
      ["تِسْعُ", "تِسْعَةُ", "تِسْعَ", "تِسْعَةَ"],
      0,
      "Cars are feminine, so nine has no ة. عندي leaves the number as the thing you have, so it is مرفوع: تِسْعُ.",
    ),
  },
  {
    id: "l04",
    n: "4",
    title: "Reading: number and dual together",
    titleAr: "قِرَاءَةُ العَدَدِ والمُثَنَّى",
    focus: "This lesson does not teach a new ending. You are going to read a short paragraph and use lessons 1 to 3 on real sentences.",
    rules: [
      {
        title: "Read for the ending",
        body: "Ask three questions, then read the ending.\nMasculine or feminine?\nOne, two, or more?\nIs the number مرفوع, منصوب, or مجرور?\nA country name is only the setting. The noun next to the number decides the gender.",
      },
    ],
    examples: [
      {
        ar: "فِي الفَصْلِ عَشَرَةُ طُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ. مُحَمَّدٌ مِنَ اليَابَانِ، وَخَالِدٌ مِنَ الصِّينِ. هُمَا طَالِبَانِ جَدِيدَانِ. عِنْدَ مُحَمَّدٍ كِتَابَانِ وَقَلَمَانِ.",
        en: "There are ten male students. The number keeps ة, and the noun is a مجرور plural. Two of them are new, so both words are dual. Muhammad has two books and two pens, both مرفوع.",
      },
      {
        ar: "وَفِي الفَصْلِ أَيْضًا سَبْعُ طَالِبَاتٍ. لِفَاطِمَةَ أُخْتَانِ.",
        en: "There are also seven female students, so the ة comes off seven. Fatimah has two sisters, a مرفوع dual.",
      },
    ],
    traps: ["Letting a country name distract you. The counted noun next to the number is what decides the gender."],
    checks: [
      ask("In the paragraph, عَشَرَةُ طُلَّابٍ is right because:", ["the counted noun is masculine", "Japan is masculine", "عشرة is always the right ten", "the students are dual"], 0, "طلاب means male students, a masculine plural, so ten keeps ة."),
      ask("هُمَا طَالِبَانِ جَدِيدَانِ shows that:", ["a dual noun takes a dual adjective", "هُمَا is only feminine", "the adjective stays singular", "جديد is a diptote here"], 0, "The adjective is describing the same two students, so it takes the dual ending too."),
      ask("Which sentence matches the paragraph?", ["لِفَاطِمَةَ أُخْتَانِ.", "لِفَاطِمَةَ أُخْتٌ وَاحِدَةٌ.", "لِفَاطِمَةَ خَمْسُ أَخَوَاتٍ.", "لِفَاطِمَةَ أَخَوَانِ."], 0, "The paragraph says she has two sisters, أختان, not one sister and not brothers."),
    ],
    paper: ask(
      "The paragraph says Muhammad has:",
      ["two books and two pens", "ten books", "one new car", "seven sisters"],
      0,
      "كِتَابَانِ وَقَلَمَانِ is a مرفوع dual twice: two books and two pens.",
    ),
  },
  {
    id: "l05",
    n: "5",
    title: "The diptote",
    titleAr: "المَمْنُوعُ مِنَ الصَّرْفِ",
    focus: "Some nouns never take tanween, even when they are indefinite. You recognise them by their pattern.",
    rules: [
      {
        title: "What “no tanween” means",
        body: "A diptote refuses tanween even when it is indefinite.\nAn ordinary noun takes tanween: كِتَابٌ.\nTanween also drops after ال, in idafa, and after يَا. That is ordinary.\nالممنوع من الصرف drops tanween with none of those reasons.",
      },
      {
        title: "The kinds",
        body: "Learn the shape. The shape is what makes it a diptote.\nFeminine names: فَاطِمَةُ، مَكَّةُ، زَيْنَبُ.\nMasculine names ending in ة: حَمْزَةُ، مُعَاوِيَةُ.\nAlif-noon names: عُثْمَانُ، رَمَضَانُ. فَعْلَان adjectives: عَطْشَانُ.\nأَفْعَل names and adjectives: أَحْمَدُ، أَحْمَرُ، أَكْبَرُ.\nMany foreign names: إِبْرَاهِيمُ.\nBroken plurals مَفَاعِل and مَفَاعِيل: مَسَاجِدُ، مَفَاتِيحُ، أَطِبَّاءُ.",
      },
      {
        title: "The three-letter exception",
        body: "A masculine foreign name of three letters, middle letter sukoon, does take tanween.\nنُوحٌ. لُوطٌ.",
      },
    ],
    examples: [
      { ar: "جَاءَ عُثْمَانُ.", en: "Uthman came. The name is indefinite in the sense that it has no ال, but it still has no tanween, because the alif-noon pattern is a diptote." },
      { ar: "هٰذَا مَسْجِدٌ كَبِيرٌ.", en: "This is a big mosque. مسجد is an ordinary noun, so it takes tanween. Do not treat every Arabic noun as a diptote." },
      { ar: "فِي المَدِينَةِ مَسَاجِدُ كَثِيرَةٌ.", en: "There are many mosques in the city. The plural مساجد is the مفاعل pattern, so it refuses tanween." },
    ],
    traps: [
      "Treating every name as a diptote. نُوحٌ takes tanween.",
      "Treating every plural as a diptote. كُتُبٌ takes tanween. مَسَاجِدُ does not.",
    ],
    checks: [
      ask("Which noun takes tanween?", ["نُوحٌ", "عُثْمَانُ", "مَسَاجِدُ", "أَحْمَدُ"], 0, "Noah is a masculine foreign name of three letters with a sukoon in the middle. That is the exception that takes tanween."),
      ask("أَكْبَرُ is a diptote because it is:", ["an adjective of the أَفْعَل pattern", "a feminine name", "a broken plural of books", "preceded by ال"], 0, "The pattern is enough. أكبر does not have to be a person’s name."),
      ask("مَفَاتِيحُ refuses tanween because it is:", ["a broken plural of the مَفَاعِيل pattern", "a verb", "a particle", "the dual of مِفْتَاح"], 0, "Plurals on مفاعل and مفاعيل are diptotes."),
    ],
    paper: ask(
      "Which sentence is vowelled correctly?",
      ["سَافَرَ إِبْرَاهِيمُ.", "سَافَرَ إِبْرَاهِيمٌ.", "سَافَرَ نُوحُ.", "رَأَيْتُ مَسَاجِدٌ."],
      0,
      "Ibrahim is a foreign name and takes no tanween. Noah does take tanween, so نوح without it is wrong. A diptote object would end in a single fatḥa, not a مرفوع tanween.",
    ),
  },
  {
    id: "l06",
    n: "6",
    title: "The diptote in the مجرور",
    titleAr: "جَرُّ المَمْنُوعِ مِنَ الصَّرْفِ",
    focus: "A normal noun takes kasra in the مجرور. A diptote takes a single fatḥa there, unless ال or an idafa gives the kasra back.",
    rules: [
      {
        title: "Where the مجرور comes from",
        body: "A noun is مجرور in two places.\nAfter a preposition: فِي، إِلَى، مِنْ، بِ، لِ.\nAs the second noun of an idafa.",
      },
      {
        title: "The sign changes",
        body: "A bare diptote shows مجرور with one fatḥa, and still no tanween.\nمَرَرْتُ بِعُثْمَانَ.\nصَلَّيْتُ فِي مَسَاجِدَ.\nذَهَبْتُ إِلَى مَكَّةَ.",
      },
      {
        title: "When the kasra returns",
        body: "ال or idafa gives the kasra back. Tanween still does not return.\nWith ال: فِي المَسَاجِدِ.\nAs the first noun of idafa: فِي مَسَاجِدِ المَدِينَةِ.",
      },
    ],
    examples: [
      { ar: "سَافَرْتُ إِلَى أَحْمَدَ.", en: "I travelled to Ahmad. إلى puts the name in the مجرور, and a diptote shows that with a single fatḥa." },
      { ar: "جَلَسْتُ فِي مَسَاجِدِ مَكَّةَ.", en: "I sat in the mosques of Makkah. مساجد is the first noun of an idafa, so it takes kasra. مكة is still a bare diptote, so it keeps fatḥa." },
    ],
    traps: [
      "Writing إِلَى عُثْمَانٍ with tanween kasra. A diptote’s مجرور is a single fatḥa.",
      "Keeping the fatḥa after ال. Once the article is there, you say فِي المَسَاجِدِ, with kasra.",
    ],
    checks: [
      ask("Go to Uthman:", ["إِلَى عُثْمَانَ", "إِلَى عُثْمَانِ", "إِلَى عُثْمَانٍ", "إِلَى عُثْمَانُ"], 0, "A preposition wants the مجرور, and a bare diptote shows the مجرور with one fatḥa."),
      ask("In the mosques:", ["فِي المَسَاجِدِ", "فِي المَسَاجِدَ", "فِي مَسَاجِدِ", "فِي مَسَاجِدٌ"], 0, "The article ال returns the normal مجرور kasra."),
      ask("“Mosques of the city”, after فِي:", ["فِي مَسَاجِدِ المَدِينَةِ", "فِي مَسَاجِدَ المَدِينَةِ", "فِي مَسَاجِدٍ المَدِينَةِ", "فِي المَسَاجِدَ"], 0, "مساجد is itself the first noun of an idafa, so it takes kasra, and it still has no tanween."),
    ],
    paper: ask(
      "Which sentence is vowelled correctly?",
      ["دَخَلْتُ مَسَاجِدَ كَثِيرَةً.", "دَخَلْتُ مَسَاجِدٍ كَثِيرَةً.", "مَرَرْتُ بِأَحْمَدِ.", "سَافَرْتُ إِلَى مَكَّةِ."],
      0,
      "دخلت makes مساجد the object, so the diptote takes a single fatḥa and no tanween. The two sentences with a preposition also need that fatḥa: بأحمدَ and إلى مكةَ.",
    ),
  },
  {
    id: "l07",
    n: "7",
    title: "The two sentences, and إِنَّ",
    titleAr: "الجُمْلَةُ وَإِنَّ وَأَخَوَاتُهَا",
    focus: "Some sentences start with a noun, and some start with a verb. إِنَّ stands in front of a noun sentence, makes that noun منصوب, and means “indeed”.",
    rules: [
      {
        title: "Two sentences",
        body: "A noun first: nominal sentence. A verb first: verbal sentence.\nThe starting noun is the mubtada. What you say about it is the khabar.\nالكِتَابُ سَهْلٌ.\nخَرَجَ بِلَالٌ.",
      },
      {
        title: "إِنَّ",
        body: "إِنَّ: ism منصوب, khabar مرفوع.\nإِنَّ الكِتَابَ سَهْلٌ.\nA pronoun can attach: إِنَّكَ غَنِيٌّ.\nI: إِنِّي or إِنَّنِي. We: إِنَّا or إِنَّنَا.",
      },
      {
        title: "لَعَلَّ، ذُو، أَمْ",
        body: "لَعَلَّ works like إِنَّ. Here it means hope: لَعَلَّ الجَوَّ جَمِيلٌ.\nذُو means possessor of. The next noun is مجرور.\nOne man ذُو. One woman ذَاتُ. Men ذَوُو. Women ذَوَاتُ.\nأَم is “or” in a question. أَوْ is “or” in a statement.\nمِئَةٌ is 100. أَلْفٌ is 1000. Their full rules are in lesson 29.",
      },
    ],
    examples: [
      { ar: "إِنَّ المُعَلِّمَ جَدِيدٌ.", en: "Indeed the teacher is new. The teacher is the ism, so it is منصوب. New is the khabar, so it stays مرفوع." },
      { ar: "بِلَالٌ ذُو عِلْمٍ.", en: "Bilal is a man of knowledge. ذو is joined to علم, so علم is مجرور." },
      { ar: "لَعَلَّ المَرِيضَ يَخْرُجُ اليَوْمَ.", en: "Perhaps the patient will leave today. لعل works like إن, so the patient is منصوب." },
    ],
    traps: [
      "Making both words منصوب after إِنَّ. Only the ism changes. The khabar stays مرفوع.",
      "Using أَمْ in a statement. أم belongs to the question. A statement uses أَوْ.",
    ],
    checks: [
      ask("إِنَّ الطَّالِبَ مُجْتَهِدٌ. The khabar is:", ["مُجْتَهِدٌ", "الطَّالِبَ", "إِنَّ", "both words after إِنَّ"], 0, "The student is the ism, and it is منصوب. The khabar is the word that stays on the damma: مجتهد."),
      ask("“Are you a doctor or an engineer?” uses:", ["أَمْ", "أَوْ", "إِنَّ", "ذُو"], 0, "This is a question, so the word for or is أم."),
      ask("فَاطِمَةُ ذَاتُ خُلُقٍ. ذَات is used because:", ["the possessor is feminine singular", "خُلُق is feminine", "the sentence is verbal", "ذُو cannot take idafa"], 0, "Fatimah is one woman, so the possessor word is ذات. ذو would be for one man."),
    ],
    paper: ask(
      "Choose the vowelling.",
      ["إِنَّ الجَوَّ جَمِيلٌ.", "إِنَّ الجَوُّ جَمِيلٌ.", "إِنَّ الجَوَّ جَمِيلًا.", "إِنَّ الجَوُّ جَمِيلًا."],
      0,
      "The ism of إن is منصوب, and the khabar stays مرفوع. Only the first sentence does both.",
    ),
  },
  {
    id: "l08",
    n: "8",
    title: "لَيْسَ, and the alif of ابْن",
    titleAr: "لَيْسَ وَأَلِفُ ابْن",
    focus: "لَيْسَ means “is not”. It keeps the subject مرفوع and makes a single-word predicate منصوب.",
    rules: [
      {
        title: "لَيْسَ",
        body: "لَيْسَ: ism مرفوع. A single-word khabar is منصوب.\nلَيْسَ الطَّالِبُ مُهَنْدِسًا.\nOr put بِ on that khabar and make it مجرور: لَيْسَ الطَّالِبُ بِمُهَنْدِسٍ.\nA phrase khabar takes no extra بِ: لَسْتُ مِنَ الهِنْدِ.",
      },
      {
        title: "Agreement",
        body: "لَيْسَ is masculine. A feminine noun takes لَيْسَتْ.\nBefore ال the ta takes kasra: لَيْسَتِ الطَّالِبَةُ مَرِيضَةً.\nIn أَنَا لَسْتُ the ta with damma is the ism of ليس.",
      },
      {
        title: "إِنَّ with the ism delayed, and ابْن",
        body: "If the ism of إِنَّ comes late, it is still منصوب.\nإِنَّ فِي الفَصْلِ طُلَّابًا.\nBetween two names, drop the alif of ابْن and the tanween of the first name.\nعُمَرُ بْنُ الخَطَّابِ.",
      },
    ],
    examples: [
      { ar: "لَيْسَ الجَوُّ بَارِدًا.", en: "The weather is not cold. Weather stays مرفوع. Cold, a single word, becomes منصوب." },
      { ar: "لَسْتُ مِنْ مِصْرَ.", en: "I am not from Egypt. The khabar is already a phrase, so you do not add an extra ب." },
      { ar: "هٰذَا خَالِدُ بْنُ الوَلِيدِ.", en: "This is Khalid ibn al-Walid. Between the two names the alif of ibn is gone, and Khalid has no tanween." },
    ],
    traps: [
      "Saying لَسْتُ بِمِنَ الهِنْدِ. A phrase used as the khabar does not take the extra بِ.",
      "Writing عُمَرٌ ابْنُ الخَطَّابِ between two names. Drop the alif, and drop the tanween on the first name.",
    ],
    checks: [
      ask("لَيْسَ المُعَلِّمُ …", ["حَاضِرًا", "حَاضِرٌ", "حَاضِرٍ", "حَاضِرُ"], 0, "حاضر is one word saying what the teacher is not, so it is the منصوب khabar of ليس."),
      ask("Which is correct?", ["لَسْتُ مِنَ اليَمَنِ.", "لَسْتُ بِمِنَ اليَمَنِ.", "لَيْسَتْ أَنَا طَبِيبٌ.", "لَيْسَ الطَّالِبَةُ مَرِيضَةً."], 0, "A phrase khabar stands by itself. You also would not use ليست with أنا, and a female student needs ليست, not ليس."),
      ask("Between two names, ابْن is written:", ["بْن", "ابْن", "ابنٌ", "ابنة"], 0, "The alif is omitted between two names, and the first name has no tanween."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["إِنَّ فِي الحَقِيبَةِ كِتَابًا.", "إِنَّ فِي الحَقِيبَةِ كِتَابٌ.", "لَيْسَتِ الطَّالِبُ مَرِيضًا.", "لَسْتُ بِمِنْ مَكَّةَ."],
      0,
      "The phrase comes first, but the delayed ism of إن is still منصوب: كتابًا.",
    ),
  },
];
