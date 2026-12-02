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
        nameAr: "الإِعْرَاب",
        body: "A noun does a job in the sentence, and the last vowel tells you the job.\nمرفوع uses a ضَمَّة. That is the person who does the action, the noun a sentence starts with, and the khabar, which is the news you give about that noun.\nمنصوب uses a فَتْحَة. That is the thing the action lands on, the word after كَمْ, the noun إِنَّ is talking about, and a one-word khabar of كَانَ or لَيْسَ.\nمجرور uses a كَسْرَة. That is a noun after a small word such as فِي or بِ, and the second noun when one noun belongs to the next.\nFrom 3 to 10 the thing you count is a plural, and that plural is مجرور. The number itself takes whatever job the sentence gives it.",
      },
      {
        title: "Every rule you will learn",
        body: "This is the map. Each later lesson opens one line and teaches it slowly.\n1. كَمْ means how many. The thing you count is one word and منصوب. Exactly two ends in ان when مرفوع, and in ين otherwise.\n2–3. One and two agree with the noun and come after it. From 3 to 10 the number takes the opposite gender: a masculine thing keeps ة on the number. The thing counted is a plural and مجرور.\n4. You practise those same endings inside a short paragraph.\n5–6. Some nouns refuse تَنْوِين. Their مجرور is one فَتْحَة, unless the noun has ال or belongs to another noun.\n7. After إِنَّ the noun it talks about is منصوب, and the news about it is مرفوع.\n8. After لَيْسَ the noun is مرفوع. If the news is one word, that word is منصوب.\n9. أَفْعَلُ مِنْ means more than someone else. From 11 to 19 the thing counted is one word and منصوب.\n10–11. The ending on a past verb tells you who did it. If a noun follows the verb, the verb stays singular. The thing the action lands on is منصوب.\n12. The vowel on ت tells you which “you” or “I”. From 13 to 19 with a feminine noun, the first half drops ة.\n13. A pronoun for the thing seen sticks onto the end of the verb.\n14. A feminine plural in ات uses a كَسْرَة for both منصوب and مجرور.\n15. A present verb starts with أ، ت، ي, or ن. The tens use ون when مرفوع and ين otherwise.\n16. س means it will happen. لَا says a present action is not happening. The masdar is the name of the action, with no time and no doer.\n17. A word that tells you when is منصوب. After قَالَ you use إِنَّ. After other verbs you use أَنَّ.\n18. An ordinary present is مرفوع: a ضَمَّة, or the نُون stays in place.\n19. A command is built from the present by dropping the prefix and the ضَمَّة.\n20. لَا with a سُكُون means do not. لَا with a ضَمَّة means does not.\n21. If the past has four letters, the present prefix takes a ضَمَّة.\n22. أَنْ and “in order to” put a فَتْحَة on the present.\n23. Five present verbs show their mood on the نُون, and that نُون drops for those two meanings.\n24. مَا negates the past. لَا negates the present. لَنْ negates the future.\n25. The dual comes back: ان when مرفوع, ين otherwise.\n26. لَمْ and لَمَّا say it did not happen, and the verb takes a سُكُون.\n27. Every word is a noun, a verb, or a particle.\n28. A sound masculine plural, and 20 to 90, use ون when مرفوع and ين otherwise.\n29. One page puts the whole number system together.\n30. كَانَ keeps the noun مرفوع and makes a one-word khabar منصوب. أَب and أَخ use وَاو, then أَلِف, then يَاء.\n31–34. Weak and doubled verbs: you learn which letter disappears, and which vowel is left behind.\n35. Pronouns for two people. Their نُون drops in two of the moods.\n36. An adjective comes after the noun and matches it.",
      },
      {
        title: "How you learn a lesson",
        body: "Each lesson gives you one line to keep, then shows you why that line is true.\nRead the Arabic out loud. Point at the last vowel and say whether the word is مرفوع, منصوب, or مجرور.\nIf a paper question goes wrong, open that lesson again and say the line before you look at the choices.",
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
        body: "When you mean exactly two, Arabic changes the ending of the noun. You do not add a number yet.\nOne book is كِتَابٌ. Two books are كِتَابَانِ. The ان on the end is the part that means two.\nهُوَ means he, and هِيَ means she. For two people, men or women, you say هُمَا.\nA describing word has to become dual as well. Two new cars are سَيَّارَتَانِ جَدِيدَتَانِ. Both words end the same way.",
      },
      {
        title: "كَمْ",
        nameAr: "كَمْ وَالتَّمْيِيز",
        body: "كَمْ means how many. The noun after it is one single thing, it has no ال, and it is منصوب.\nكَمْ كِتَابًا؟ means how many books. Even if the true answer is twenty, you still say one book. You never put a plural after كَمْ.\nThat منصوب ending is a تَنْوِين with a فَتْحَة, and it usually grows an أَلِف so you can hear it: كِتَابًا. If the word already ends in ة, there is no extra أَلِف: سَيَّارَةً.\n“These two” for feminine things follows the same two-ending rule: هَاتَانِ when the pair is مرفوع, and هَاتَيْنِ when it is منصوب or مجرور.",
      },
      {
        title: "Dual endings",
        nameAr: "إِعْرَابُ المُثَنَّى",
        body: "Exactly two has only two endings. ان means the pair is مرفوع. ين means the pair is منصوب or مجرور.\nUse ان when the two things do the action, or when the sentence starts with them: كِتَابَانِ and أَخَوَانِ.\nUse ين when the two things are what the action lands on, or when they come after a word like بِ or إِلَى: كِتَابَيْنِ and أَخَوَيْنِ.\nأَخٌ means a brother. When it becomes two, a وَاو appears before the ending: أَخَوَانِ.",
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
        nameAr: "العَدَدُ وَالمَعْدُود",
        body: "From 3 to 10 you say the number first, then the thing you are counting.\nThe number is the عَدَد. The thing you count is the مَعْدُود. When that thing is masculine, the number itself grows a ة. The ة is not on the students. It is on the number, and it is there because the students are male.\nThree male students therefore begin ثَلَاثَة, not ثَلَاث.",
      },
      {
        title: "1 and 2",
        nameAr: "مُطَابَقَةُ وَاحِدٍ وَاثْنَيْنِ",
        body: "One and two do not come before the noun. They follow it, and they match its gender and its ending, the way a describing word does.\nOne male student is طَالِبٌ وَاحِدٌ. You name the student first, then say one. Two is طَالِبَانِ اثْنَانِ.\nطَالِبَانِ already means two students. The ان is the dual. اثْنَانِ only repeats “two”, the way you might say both of them.\nIf those students are منصوب or مجرور, one and two copy that ending. They do not keep a vowel of their own.",
      },
      {
        title: "3 to 10",
        nameAr: "المُخَالَفَة",
        body: "From 3 to 10 the number comes first, and the thing you count is a plural in the مجرور.\nثَلَاثَةُ طُلَّابٍ is three male students. خَمْسَةُ كُتُبٍ is five books. عَشَرَةُ أَقْلَامٍ is ten pens. The number is مرفوع here because it is what you have. The plural after it is مجرور.\nThe ش of عَشَرَة has a فَتْحَة. Eight is ثَمَانِيَةُ, and the ة stays, because the thing is masculine.\nThe number takes the job of the sentence. You have them, so the number is مرفوع: عِنْدِي خَمْسَةُ كُتُبٍ. You saw them, so it is منصوب: رَأَيْتُ خَمْسَةَ كُتُبٍ. You passed them, so it is مجرور: مَرَرْتُ بِخَمْسَةِ كُتُبٍ.\nThe books stay a plural مجرور in all three. Only the number changes.",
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
        nameAr: "مُطَابَقَةُ وَاحِدٍ وَاثْنَيْنِ",
        body: "With a feminine noun, one and two still come after the noun and match it.\nOne is وَاحِدَة. Two, when the pair is مرفوع, is اثْنَتَانِ. When the pair is منصوب or مجرور, two is اثْنَتَيْنِ.\nOne female student is طَالِبَةٌ وَاحِدَةٌ. Two, مرفوع, are طَالِبَتَانِ اثْنَتَانِ. The noun is said first. The number agrees with it.",
      },
      {
        title: "3 to 10",
        nameAr: "المُخَالَفَة",
        body: "From 3 to 10, a feminine thing makes the number drop ة. This is the opposite of the masculine. The thing you count is still a plural, and it is still مجرور.\nثَلَاثُ طَالِبَاتٍ is three female students. There is no ة on three. خَمْسُ سَيَّارَاتٍ is five cars. عَشْرُ كَلِمَاتٍ is ten words.\nHear the ten. The ش of عَشْر has a سُكُون. The masculine ten, عَشَرَة, has a فَتْحَة on the ش and keeps the ة.\nEight drops ة and leaves the يَاء with no vowel: ثَمَانِي طَالِبَاتٍ.",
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
        body: "Before you read a number in a paragraph, ask three questions, then read the ending.\nIs the thing masculine or feminine? That chooses whether the number has ة.\nIs it one, two, or more? One and two follow the noun. From 3 the number comes first.\nIs the number مرفوع, منصوب, or مجرور? That is the job of this sentence, and it is the vowel you must say.\nA country name is only the place. It does not decide the gender. The noun next to the number does.",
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
        nameAr: "المَمْنُوعُ مِنَ الصَّرْف",
        body: "Books call a noun that refuses تَنْوِين المَمْنُوعُ مِنَ الصَّرْف. Most indefinite nouns take تَنْوِين, the extra noon you hear at the end. This noun refuses that noon even when it is indefinite and has no ال.\nAn ordinary noun takes it: كِتَابٌ, a book.\nتَنْوِين also drops for ordinary reasons: after ال, when the noun belongs to another noun, and after يَا. That is not what makes a diptote.\nالممنوع من الصرف drops تَنْوِين with none of those reasons. The shape of the word is enough.",
      },
      {
        title: "The kinds",
        nameAr: "عِلَلُ المَنْعِ مِنَ الصَّرْف",
        body: "You recognise a diptote by its shape. The shape, not the meaning, is what refuses the تَنْوِين.\nA feminine name: فَاطِمَةُ، مَكَّةُ، زَيْنَبُ. A masculine name that ends in ة: حَمْزَةُ، مُعَاوِيَةُ.\nA name on أَلِف and نُون: عُثْمَانُ، رَمَضَانُ. An adjective on فَعْلَان: عَطْشَانُ.\nThe pattern أَفْعَلُ, whether a name or an adjective: أَحْمَدُ، أَحْمَرُ، أَكْبَرُ.\nMany foreign names: إِبْرَاهِيمُ.\nBroken plurals on the patterns مَفَاعِل and مَفَاعِيل: مَسَاجِدُ، مَفَاتِيحُ، أَطِبَّاءُ.",
      },
      {
        title: "The three-letter exception",
        body: "There is one small exception. A masculine foreign name of three letters, with a سُكُون in the middle, does take تَنْوِين.\nنُوحٌ and لُوطٌ are the ones to remember. They look short, the middle letter is silent, and the تَنْوِين comes back.",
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
        body: "A noun is مجرور in two places only. Learn the two, and you will know when to expect a كَسْرَة.\nAfter a preposition, a small word like فِي، إِلَى، مِنْ، بِ، or لِ.\nAs the second noun when one noun belongs to the next. That joining is called idafa. The second noun is the one that is مجرور.",
      },
      {
        title: "The sign changes",
        nameAr: "الجَرُّ بِالفَتْحَة",
        body: "A diptote with no ال, and not joined to another noun, does not show مجرور with a كَسْرَة. It shows it with one فَتْحَة, and there is still no تَنْوِين.\nمَرَرْتُ بِعُثْمَانَ means I passed by Uthman. بِ should make the name مجرور, but you see a فَتْحَة, not a كَسْرَة, and no تَنْوِين.\nصَلَّيْتُ فِي مَسَاجِدَ means I prayed in mosques. ذَهَبْتُ إِلَى مَكَّةَ means I went to Makkah. Same sign: one فَتْحَة.",
      },
      {
        title: "When the kasra returns",
        nameAr: "عَوْدَةُ الكَسْرَةِ مَعَ أَلْ وَالإِضَافَة",
        body: "If the diptote takes ال, or if it is itself joined to a following noun, the مجرور كَسْرَة comes back. The تَنْوِين still does not.\nWith ال: فِي المَسَاجِدِ. The mosques are definite, so the كَسْرَة returns.\nAs the first noun of an idafa: فِي مَسَاجِدِ المَدِينَةِ. The mosques belong to the city, so again you hear a كَسْرَة. You still do not hear تَنْوِين.",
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
        nameAr: "الجُمْلَةُ الاِسْمِيَّةُ وَالفِعْلِيَّة",
        body: "If the sentence starts with a noun, it is a nominal sentence. If it starts with a verb, it is a verbal sentence.\nThe noun it starts with is the mubtada, the thing you are going to talk about. What you say about it is the khabar, the news. Both are مرفوع.\nالكِتَابُ سَهْلٌ means the book is easy. The book is the starting noun. Easy is the news.\nخَرَجَ بِلَالٌ means Bilal went out. The verb comes first. بِلَالٌ is the doer, and he is مرفوع.",
      },
      {
        title: "إِنَّ",
        nameAr: "إِنَّ وَأَخَوَاتُهَا",
        body: "Books call إِنَّ، أَنَّ، كَأَنَّ، لٰكِنَّ، and لَعَلَّ one family: إِنَّ وَأَخَوَاتُهَا. Each one makes its noun منصوب and keeps the news مرفوع.\nإِنَّ means indeed, or that. It keeps the news مرفوع, and it makes the noun it talks about منصوب.\nالكِتَابُ سَهْلٌ is the book is easy. After إِنَّ it becomes إِنَّ الكِتَابَ سَهْلٌ. The book has taken a فَتْحَة. Easy is still مرفوع.\nA pronoun can be the noun, stuck to إِنَّ. إِنَّكَ غَنِيٌّ means indeed you are rich. The ك is you, and it is منصوب in meaning. غَنِيٌّ is the news.\nI is إِنِّي or إِنَّنِي. We is إِنَّا or إِنَّنَا.",
      },
      {
        title: "لَعَلَّ، ذُو، أَمْ",
        nameAr: "لَعَلَّ مِنْ إِنَّ وَأَخَوَاتِهَا",
        body: "لَعَلَّ works like إِنَّ. The noun is منصوب and the news is مرفوع. Here it means hope, or sometimes concern.\nلَعَلَّ الجَوَّ جَمِيلٌ means perhaps the weather is beautiful. الجَوَّ is منصوب. جَمِيلٌ is the news, مرفوع.\nذُو means possessor of, someone who has the next thing. The next noun is مجرور. One man is ذُو. One woman is ذَاتُ. Men are ذَوُو. Women are ذَوَاتُ.\nأَمْ is or inside a question. أَوْ is or inside a statement.\nمِئَةٌ is 100 and أَلْفٌ is 1000. Their full rules are in lesson 29.",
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
    titleAr: "لَيْسَ مِنْ كَانَ وَأَخَوَاتِهَا",
    focus: "لَيْسَ means “is not”. It keeps the subject مرفوع and makes a single-word predicate منصوب.",
    rules: [
      {
        title: "لَيْسَ",
        nameAr: "كَانَ وَأَخَوَاتُهَا",
        body: "لَيْسَ belongs to كَانَ وَأَخَوَاتُهَا, together with كَانَ and لَا يَزَالُ. The noun stays مرفوع. A one-word news becomes منصوب.\nلَيْسَ means is not. Its noun, the thing that is not, stays مرفوع. If the news is one word, that word is منصوب.\nلَيْسَ الطَّالِبُ مُهَنْدِسًا means the student is not an engineer. الطَّالِبُ is مرفوع. مُهَنْدِسًا is one word of news, so it is منصوب.\nYou may instead put بِ on that news and make it مجرور: لَيْسَ الطَّالِبُ بِمُهَنْدِسٍ. The meaning is the same.\nIf the news is already a phrase, do not add another بِ. لَسْتُ مِنَ الهِنْدِ means I am not from India. مِنَ الهِنْدِ is the news as it stands.",
      },
      {
        title: "Agreement",
        body: "لَيْسَ by itself is masculine. If the noun is feminine, the verb becomes لَيْسَتْ.\nBefore ال, that ت takes a كَسْرَة so you can pronounce it: لَيْسَتِ الطَّالِبَةُ مَرِيضَةً. The student is feminine, so you need لَيْسَتْ. She is مرفوع. مَرِيضَةً is the one-word news, so it is منصوب.\nIn أَنَا لَسْتُ, the ت with a ضَمَّة is not a feminine mark. It is the pronoun أَنَا, and it is the noun of لَيْسَ.",
      },
      {
        title: "إِنَّ with the ism delayed, and ابْن",
        nameAr: "تَقْدِيمُ خَبَرِ إِنَّ",
        body: "The noun of إِنَّ is منصوب even when it does not sit immediately after إِنَّ.\nإِنَّ فِي الفَصْلِ طُلَّابًا means indeed in the classroom there are students. فِي الفَصْلِ is a phrase that came first. طُلَّابًا is still the noun of إِنَّ, so it is منصوب.\nBetween a man’s name and his father’s name, drop the أَلِف of ابْن and drop the تَنْوِين of the first name. عُمَرُ بْنُ الخَطَّابِ is Umar son of al-Khattab. You write بْنُ, not ابْنُ.",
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
