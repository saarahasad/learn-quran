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
        body: "A noun is in one of three states, and the vowel on the end tells you which. مرفوع, marfoo, is the damma. It is the doer of a verb, the noun a sentence starts with, and the khabar that says something about it. منصوب, mansoob, is the fatḥa. It is the object, the word after كم, the ism of إن, and the single-word khabar of كان and ليس. مجرور, majroor, is the kasra. It is the noun after a preposition, and the second noun of an idafa. From 3 to 10 the counted noun is plural and مجرور. When you see a final vowel, name it مرفوع, منصوب, or مجرور.",
      },
      {
        title: "Every rule you will learn",
        body: "Lesson 1: كم takes one noun, and that noun is منصوب. Two is a dual: ان when مرفوع, ين when منصوب or مجرور. Lessons 2 and 3: from 1 to 10, look at the gender first. 1 and 2 agree with the noun. From 3 to 10 the number takes the opposite gender, and the noun is plural مجرور. A masculine noun keeps ة on the number. A feminine noun drops it. Lesson 4 only asks you to read those rules in a paragraph. Lessons 5 and 6: a diptote takes no tanween. When it is مجرور it takes one fatḥa, unless it has ال or is itself the first noun of an idafa. Lesson 7: إن makes its ism منصوب and leaves the khabar مرفوع. Lesson 8: ليس does the opposite on the khabar. The ism stays مرفوع and a single-word khabar is منصوب. Lesson 9 compares two things with أَفْعَلُ مِنْ, and from 11 to 19 the counted noun is one word and منصوب. Lessons 10 and 11: the past ending is the doer. If the noun doer comes after the verb, the verb stays singular, the doer is مرفوع, and the object is منصوب. Lesson 12: the vowel on the ta tells you who went, and 11 to 19 with a feminine noun drop ة on the first half from 13. Lesson 13: object pronouns stick to the verb. Lesson 14: a sound feminine plural uses kasra for both منصوب and مجرور. Calling a joined name makes it منصوب. Lesson 15: the present starts with أ ت ي ن, and 21 to 30 decline like ون and ين. Lesson 16: س is the future, لا negates the present, and the masdar names the action. Lesson 17: the time word is منصوب, قال takes إن, and other verbs take أن. Lesson 18: the ordinary present is مرفوع, shown by a damma or by the noon staying. Lesson 19: the command is built from the present. Lesson 20: لا with a sukoon means do not. لا with a damma means does not. Lesson 21: a four-letter past gives the present prefix a damma. Lesson 22: أن and “in order to” put a fatḥa on the present. Lesson 23: the five verbs drop their noon there. Lesson 24: ما is the past, لا is the present, لن is the future. Lesson 25: the dual again, in all three states. Lesson 26: لم and لما make a past negative and put the verb in the jussive. Lesson 27: every word is a noun, a verb, or a particle. Lesson 28: the sound masculine plural and the tens use ون when مرفوع and ين otherwise. Lesson 29 puts the whole number grid on one page. Lesson 30: كان keeps the ism مرفوع and makes a single-word khabar منصوب. Father and brother use waw, alif, and yaa. Lessons 31 to 34: weak and doubled verbs, and which letter drops. Lesson 35: the dual pronouns, and the noon drops. Lesson 36: the adjective follows the noun and matches it, including whether it is مرفوع, منصوب, or مجرور.",
      },
      {
        title: "How you learn a lesson",
        body: "Read the rule, then read the Arabic out loud and name the ending: مرفوع, منصوب, or مجرور. Then do the checks. A lesson is learned when you can say the rule and pass them. The paper at the end asks one question from every lesson. If you miss one, open that lesson and learn the rule again.",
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
        body: "Arabic does not jump from one to many. It has a form for exactly two. One book is كِتَابٌ. One car is سَيَّارَةٌ. Two books is كِتَابَانِ, and two cars is سَيَّارَتَانِ. Three or more is a plural. The pronouns do the same thing. هُوَ is he and هِيَ is she, but two people, men or women, share one word: هُمَا. If the noun is dual, the adjective has to be dual too, because it is describing that same pair: سَيَّارَتَانِ جَدِيدَتَانِ.",
      },
      {
        title: "كَمْ",
        body: "كَمْ is the question how many. The noun that answers it is called the tamyeez, the word that specifies what you are counting. It has to be singular, indefinite, and منصوب. You say كَمْ كِتَابًا عِنْدَكَ؟ even if the true number is twenty. You do not put a plural there. The منصوب tanween is written with an alif on most nouns, so book becomes كِتَابًا. On a ة there is no alif: سَيَّارَةً. The feminine this, هٰذِهِ, also has a dual. مرفوع is هَاتَانِ. منصوب and مجرور are هَاتَيْنِ.",
      },
      {
        title: "Dual endings",
        body: "When the two things are the subject, or the starting noun of the sentence, the ending is ـَانِ. That is why you say كِتَابَانِ and أَخَوَانِ. When they are the object of a verb, or they come after a preposition, the ending changes to ـَيْنِ: كِتَابَيْنِ and أَخَوَيْنِ. Notice that أَخٌ grows a waw when it becomes two: أَخَوَانِ.",
      },
    ],
    examples: [
      { ar: "كَمْ قَلَمًا فِي الحَقِيبَةِ؟", en: "How many pens are in the bag? قَلَمًا is one pen, منصوب, because كم always counts with a single منصوب noun." },
      { ar: "عِنْدِي أُخْتَانِ.", en: "I have two sisters. The dual is the subject of عندي, so it keeps the مرفوع ending ان." },
      { ar: "رَأَيْتُ سَيَّارَتَيْنِ جَدِيدَتَيْنِ.", en: "I saw two new cars. رأيت makes them the object, so both the noun and the adjective take ين." },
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
        body: "There are two words in a number phrase. The عدد is the number itself. The معدود is the thing you are counting. From 3 to 10, Arabic does something that feels backwards at first. If the thing is masculine, the number looks feminine. It keeps the ة. So male students are counted with ثَلَاثَة, not ثَلَاث.",
      },
      {
        title: "1 and 2",
        body: "One and two are not built like the other numbers. They sit after the noun and describe it, the way an adjective does. They agree with it in gender and in case. You say طَالِبٌ وَاحِدٌ for one male student, and طَالِبَانِ اثْنَانِ for two. The dual already means two, so اثْنَانِ is only there for emphasis. If the noun becomes منصوب or مجرور, one and two follow it.",
      },
      {
        title: "3 to 10",
        body: "From 3 to 10 the number is the first noun of an idafa, and the thing you count is the second noun. A second noun is مجرور, and here it is also plural. So three male students is ثَلَاثَةُ طُلَّابٍ, five books is خَمْسَةُ كُتُبٍ, and ten pens is عَشَرَةُ أَقْلَامٍ. Look at the ش of عَشَرَة. It has a fatḥa. The number’s own ending still does a job in the sentence. If you have the books, the number is مرفوع: عِنْدِي خَمْسَةُ كُتُبٍ. If you saw them, it is منصوب: رَأَيْتُ خَمْسَةَ كُتُبٍ. If you passed by them, it is مجرور: مَرَرْتُ بِخَمْسَةِ كُتُبٍ. The books stay plural مجرور in all three. Eight, with a masculine noun, is ثَمَانِيَة, with the ة.",
      },
    ],
    examples: [
      { ar: "فِي الفَصْلِ طَالِبٌ وَاحِدٌ.", en: "There is one student in the class. واحد comes after the noun and matches it, because 1 is an adjective." },
      { ar: "قَرَأْتُ خَمْسَةَ كُتُبٍ.", en: "I read five books. قرأت makes the number منصوب, and books is a masculine plural, so it stays مجرور after the number." },
      { ar: "بِكَمْ رِيَالًا هٰذَا؟", en: "How many riyals is this? This is كم from lesson 1, so ريال is one word and منصوب. It is not the 3-to-10 pattern." },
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
        body: "One and two still come after the noun and agree with it. The feminine of وَاحِد is وَاحِدَة. The feminine of اثْنَانِ is اثْنَتَانِ when it is مرفوع, and اثْنَتَيْنِ when it is منصوب or مجرور. So one female student is طَالِبَةٌ وَاحِدَةٌ, and two are طَالِبَتَانِ اثْنَتَانِ.",
      },
      {
        title: "3 to 10",
        body: "From 3 to 10 the gender is still opposite. A feminine noun makes the number look masculine, which means you drop the ة. Three female students is ثَلَاثُ طَالِبَاتٍ. Five cars is خَمْسُ سَيَّارَاتٍ. Ten words is عَشْرُ كَلِمَاتٍ. Look at the ش of عَشْر. It has a sukoon. That is the opposite of the fatḥa you heard on عَشَرَة. The noun is still plural and مجرور, just as it was with masculine nouns. Eight drops the ة and leaves the ي with no vowel: ثَمَانِي طَالِبَاتٍ.",
      },
    ],
    examples: [
      { ar: "لِي أُخْتَانِ اثْنَتَانِ.", en: "I have two sisters. The dual already means two, and اثنتان agrees with it and adds the emphasis." },
      { ar: "فِي الفَصْلِ عَشْرُ طَالِبَاتٍ.", en: "There are ten female students in the class. The noun is feminine, so ten has no ة, and its ش is silent." },
      { ar: "كَتَبْتُ ثَلَاثَ كَلِمَاتٍ.", en: "I wrote three words. Words is feminine, so three has no ة, and كتبت makes that number منصوب. The words stay plural مجرور." },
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
        body: "When a number sits inside a paragraph, do not start with the story. Ask three questions. Is the noun masculine or feminine? Is it one, two, or more? And is the number the thing you have, the object of a verb, or after a preposition? The country names are only the setting. The grammar is still the number and the dual.",
      },
    ],
    examples: [
      {
        ar: "فِي الفَصْلِ عَشَرَةُ طُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ. مُحَمَّدٌ مِنَ اليَابَانِ، وَخَالِدٌ مِنَ الصِّينِ. هُمَا طَالِبَانِ جَدِيدَانِ. عِنْدَ مُحَمَّدٍ كِتَابَانِ وَقَلَمَانِ.",
        en: "There are ten male students, so the number keeps ة and the noun is plural مجرور. Two of them are new, so both the noun and the adjective are dual. Muhammad has two books and two pens, both مرفوع duals.",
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
        body: "An ordinary noun takes tanween when it is indefinite: كِتَابٌ. Tanween can also disappear for ordinary reasons. After ال you say الكِتَابُ. In an idafa you say كِتَابُ الطَّالِبِ. After يَا you say يَا مُحَمَّدُ. A diptote, الممنوع من الصرف, is different. It refuses tanween even when none of those reasons is present.",
      },
      {
        title: "The kinds",
        body: "Learn the shapes, not a memorised list of people. A feminine proper name is a diptote: فَاطِمَةُ، مَكَّةُ، زَيْنَبُ. So is a masculine name that ends in ة: حَمْزَةُ، مُعَاوِيَةُ. So is a name on the alif-noon pattern: عُثْمَانُ، رَمَضَانُ. An adjective on فَعْلَان is one: عَطْشَانُ. A name on أَفْعَل is one: أَحْمَدُ. An adjective on أَفْعَل is one too: أَحْمَرُ، أَكْبَرُ. Many foreign names are: إِبْرَاهِيمُ. And some broken plurals are, especially the patterns مَفَاعِل and مَفَاعِيل: مَسَاجِدُ، مَفَاتِيحُ، and also أَطِبَّاءُ.",
      },
      {
        title: "The three-letter exception",
        body: "There is one exception you must keep. A masculine foreign name of three letters, with a sukoon on the middle letter, does take tanween. That is why you say نُوحٌ and لُوطٌ.",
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
        body: "A noun becomes مجرور in two places. One is after a preposition, such as فِي، إِلَى، مِنْ، بِ or لِ. The other is when it is the second noun of an idafa, the thing that is possessed.",
      },
      {
        title: "The sign changes",
        body: "The usual sign of the مجرور is kasra. A diptote cannot take that kasra, and it still cannot take tanween. It takes one fatḥa instead. So you say مَرَرْتُ بِعُثْمَانَ, صَلَّيْتُ فِي مَسَاجِدَ, and ذَهَبْتُ إِلَى مَكَّةَ.",
      },
      {
        title: "When the kasra returns",
        body: "Two things give the kasra back. If the diptote has ال, or if the diptote itself is the first noun of an idafa, the مجرور is kasra again. You say فِي المَسَاجِدِ and فِي مَسَاجِدِ المَدِينَةِ. The tanween still does not come back.",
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
        body: "If the sentence starts with a noun, it is a nominal sentence. That noun is the mubtada, the thing you are talking about, and what you say about it is the khabar. الكِتَابُ سَهْلٌ means the book is easy. If the sentence starts with a verb, it is a verbal sentence: خَرَجَ بِلَالٌ means Bilal went out.",
      },
      {
        title: "إِنَّ",
        body: "إِنَّ comes in front of a nominal sentence when you want to confirm it and remove doubt. The old mubtada becomes its ism, and that ism turns منصوب. The khabar stays مرفوع. You say إِنَّ الكِتَابَ سَهْلٌ, إِنَّ المُعَلِّمَ جَدِيدٌ, and إِنَّ الطَّالِبَ مَرِيضٌ. A tanween damma simply becomes a tanween fatḥa. A pronoun can attach: إِنَّكَ غَنِيٌّ. For “I” you may say إِنِّي or إِنَّنِي. For “we” you may say إِنَّا or إِنَّنَا.",
      },
      {
        title: "لَعَلَّ، ذُو، أَمْ",
        body: "لَعَلَّ is a sister of إِنَّ. It changes the cases in the same way, and in this lesson it means hope: لَعَلَّ الجَوَّ جَمِيلٌ, perhaps the weather is beautiful. ذُو means “possessor of”. It is always joined to the next noun, so that next noun is مجرور. The feminine singular is ذَاتُ, and the plurals are ذَوُو and ذَوَاتُ. أَمْ means “or” inside a question: أَطَبِيبٌ أَنْتَ أَمْ مُهَنْدِسٌ؟ Outside a question, “or” is أَوْ. You will also meet مِئَةٌ, one hundred, and أَلْفٌ, one thousand. Their full rules wait until lesson 29.",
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
        body: "لَيْسَ sits in front of a nominal sentence and negates it. Its ism, the old mubtada, stays مرفوع. Its khabar, if it is one word, becomes منصوب. لَيْسَ الطَّالِبُ مُهَنْدِسًا means the student is not an engineer. You may also put بِ on that khabar and make it مجرور: لَيْسَ الطَّالِبُ بِمُهَنْدِسٍ. Both are correct. If the khabar is already a phrase, do not add another بِ. You say لَسْتُ مِنَ الهِنْدِ.",
      },
      {
        title: "Agreement",
        body: "لَيْسَ by itself is masculine singular. For a woman or a feminine noun you use لَيْسَتْ. The ت has a sukoon, and it takes a kasra before ال so two sukoons do not meet: لَيْسَتِ الطَّالِبَةُ مَرِيضَةً. In أَنَا لَسْتُ مُهَنْدِسًا, أنا is the mubtada of the whole sentence, and the laysa clause is what you say about it. The تُ inside لست is the ism of laysa.",
      },
      {
        title: "إِنَّ with the ism delayed, and ابْن",
        body: "Sometimes the phrase comes first and the ism of إن comes later. The ism is still منصوب. إِنَّ فِي الفَصْلِ طُلَّابًا means there are indeed students in the class. Between two names, the alif of ابْن is dropped in writing and in speech: عُمَرُ بْنُ الخَطَّابِ. The name before it also loses its tanween, because it is now joined to the next word.",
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
