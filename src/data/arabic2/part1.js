/** Lessons: how to revise, and lessons 1–8. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART1 = [
  {
    id: "start",
    n: "★",
    title: "How to revise this book",
    titleAr: "طريقة المذاكرة",
    focus:
      "Thirty-six lessons. Two systems carry most of the marks: the number, and the verb. Learn those as blocks, then sit the paper.",
    rules: [
      {
        title: "What you are revising",
        body: "Semester 2 Arabic for non-native speakers: كم and the dual, numbers from 1 to 1000, diptotes, إن and كان and their sisters, the past, present and command, the three moods, weak and doubled verbs, and the adjective. Each lesson gives the rule, examples to read aloud, the mistake the paper likes, and three checks. The paper at the end takes one question from every lesson.",
      },
      {
        title: "If the exam is close",
        body: "Do lessons 2, 3, 9, 12, 28 and 29 as one sitting. That is the number. Then 10, 11, 15, 18, 19, 20, 22, 23, 24, 26, 32, 33, 34 and 35. That is the verb. Then 5, 6, 7, 8, 30 and 36. Mark a lesson done only after its checks.",
      },
      {
        title: "How answers are decided",
        body: "Most items are a final vowel, the gender on a number, or a choice between two particles that look alike. Say the rule in one sentence, then choose. After the paper, reopen every missed lesson.",
      },
    ],
    examples: [
      { ar: "خَمْسَةُ كُتُبٍ", en: "Counting a masculine noun, the number takes ة." },
      { ar: "لَنْ يَذْهَبَ", en: "Future negation. The verb is subjunctive." },
    ],
    traps: ["Skipping the final vowel. On this paper the vowel is the answer."],
    checks: [
      ask(
        "Which lessons are one system?",
        ["The number lessons, from 1–10 through 1000", "The vocabulary lists only", "The reading passages only", "The preface"],
        0,
        "Lessons 2, 3, 9, 12, 28 and 29 are one grid. Revise them together.",
      ),
      ask(
        "A lesson is done when:",
        ["You can say the rule and pass its checks", "You recognise the Arabic title", "You have skimmed the English", "You copied the examples"],
        0,
        "The checks are the exam in miniature.",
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
      "Gender, then the range (1–2, 3–10, 11–12, 13–19, the tens, 100 and 1000), fixes the form and the case.",
    ),
  },
  {
    id: "l01",
    n: "1",
    title: "How many, and the dual",
    titleAr: "كَمْ والمُثَنَّى",
    focus: "The noun after كَمْ is singular and accusative. Two is a dual, with its own ending.",
    rules: [
      {
        title: "One, two, and more",
        body: "Arabic has a singular for one (كِتَابٌ، سَيَّارَةٌ), a dual for two (كِتَابَانِ، سَيَّارَتَانِ), and a plural for three or more. هُوَ and هِيَ share the dual هُمَا. If the noun is dual, its adjective is dual: سَيَّارَتَانِ جَدِيدَتَانِ.",
      },
      {
        title: "كَمْ",
        body: "كَمْ asks how many. The noun after it is the tamyeez. It is singular, indefinite, and accusative: كَمْ كِتَابًا عِنْدَكَ؟ Accusative tanween is written with alif, except on ة: كِتَابًا، سَيَّارَةً. The feminine demonstrative هٰذِهِ has the dual هَاتَانِ (nominative) and هَاتَيْنِ (accusative and genitive).",
      },
      {
        title: "Dual endings",
        body: "Nominative: ـَانِ (كِتَابَانِ، أَخَوَانِ). Accusative and genitive: ـَيْنِ (كِتَابَيْنِ، أَخَوَيْنِ). أَخٌ becomes أَخَوَانِ.",
      },
    ],
    examples: [
      { ar: "كَمْ قَلَمًا فِي الحَقِيبَةِ؟", en: "How many pens are in the bag?" },
      { ar: "عِنْدِي أُخْتَانِ.", en: "I have two sisters." },
      { ar: "رَأَيْتُ سَيَّارَتَيْنِ جَدِيدَتَيْنِ.", en: "I saw two new cars." },
    ],
    traps: [
      "Putting a plural after كَمْ. The tamyeez is one noun: كِتَابًا, not كُتُبًا.",
      "Using the nominative dual after a verb or a preposition. There the ending is ـَيْنِ.",
    ],
    checks: [
      ask("Choose the tamyeez of كَمْ.", ["كَمْ طَالِبًا؟", "كَمْ طُلَّابٍ؟", "كَمْ طَالِبٌ؟", "كَمْ طَالِبَانِ؟"], 0, "Singular, indefinite, accusative."),
      ask("“Two new books”, as the object of “I bought”, is:", ["كِتَابَيْنِ جَدِيدَيْنِ", "كِتَابَانِ جَدِيدَانِ", "كُتُبٍ جَدِيدَةٍ", "كِتَابًا جَدِيدًا"], 0, "Object is accusative, so the dual is ـَيْنِ, and the adjective matches."),
      ask("The dual of هٰذِهِ, nominative, is:", ["هَاتَانِ", "هٰذَانِ", "هٰؤُلَاءِ", "هُمَا"], 0, "هٰذَانِ is the dual of the masculine هٰذَا. هٰذِهِ becomes هَاتَانِ."),
    ],
    paper: ask(
      "كَمْ … فِي الفَصْلِ؟ Fill the blank for “female students”.",
      ["طَالِبَةً", "طَالِبَاتٍ", "طَالِبَةٌ", "طَالِبَتَانِ"],
      0,
      "كَمْ takes a singular accusative tamyeez. The plural and the dual are the wrong number.",
    ),
  },
  {
    id: "l02",
    n: "2",
    title: "Numbers 1–10, masculine noun",
    titleAr: "العَدَدُ مَعَ المَعْدُودِ المُذَكَّرِ",
    focus: "1 and 2 agree and describe the noun. 3–10 take the opposite gender, and the noun is plural genitive.",
    rules: [
      {
        title: "The two words",
        body: "The عدد is the number. The معدود is the noun you are counting. With a masculine noun, from 3 to 10, the number itself looks feminine: it keeps ة.",
      },
      {
        title: "1 and 2",
        body: "They are adjectives, and they agree: طَالِبٌ وَاحِدٌ، طَالِبَانِ اثْنَانِ. The dual already means two, so اثْنَانِ is only for emphasis. Their case follows the noun.",
      },
      {
        title: "3 to 10",
        body: "The number is the first noun of an idafa. The counted noun is plural and genitive: ثَلَاثَةُ طُلَّابٍ، خَمْسَةُ كُتُبٍ، عَشَرَةُ أَقْلَامٍ. The ش of عَشَرَة has a fatḥa. The number’s own case follows its job in the sentence: عِنْدِي خَمْسَةُ كُتُبٍ، رَأَيْتُ خَمْسَةَ كُتُبٍ، مَرَرْتُ بِخَمْسَةِ كُتُبٍ. In ثَمَانِيَة the count is “eight” with ة for a masculine noun.",
      },
    ],
    examples: [
      { ar: "فِي الفَصْلِ طَالِبٌ وَاحِدٌ.", en: "One student. The number is an adjective." },
      { ar: "قَرَأْتُ خَمْسَةَ كُتُبٍ.", en: "I read five books. Number accusative, noun plural genitive." },
      { ar: "بِكَمْ رِيَالًا هٰذَا؟", en: "How many riyals is this? The currency word is the tamyeez of كَمْ." },
    ],
    traps: [
      "Saying ثَلَاثُ طُلَّابٍ for male students. A masculine noun wants the number with ة: ثَلَاثَةُ.",
      "Leaving the counted noun singular after 5. From 3 to 10 it is plural genitive.",
    ],
    checks: [
      ask("“Seven male students”, nominative:", ["سَبْعَةُ طُلَّابٍ", "سَبْعُ طُلَّابٍ", "سَبْعَةُ طَالِبًا", "سَبْعَةَ طَالِبٍ"], 0, "Masculine noun, so the number has ة. The noun is plural genitive. The number is nominative."),
      ask("“One book”, as an object:", ["كِتَابًا وَاحِدًا", "كِتَابٌ وَاحِدٌ", "كِتَابٍ وَاحِدٍ", "كُتُبًا وَاحِدًا"], 0, "1 is an adjective and follows the noun into the accusative."),
      ask("The ش in عَشَرَةُ كُتُبٍ has:", ["a fatḥa", "a sukoon", "a kasra", "no vowel, because it is a diptote"], 0, "عَشَرَة, the form with ة, has fatḥa on ش. عَشْر, without ة, has sukoon."),
    ],
    paper: ask(
      "قَرَأْتُ … كُتُبٍ. Choose “four”.",
      ["أَرْبَعَةَ", "أَرْبَعَ", "أَرْبَعُ", "أَرْبَعَةُ"],
      0,
      "كُتُب is a masculine plural, so the number takes ة. قَرَأْتُ makes the number accusative: أَرْبَعَةَ.",
    ),
  },
  {
    id: "l03",
    n: "3",
    title: "Numbers 1–10, feminine noun",
    titleAr: "العَدَدُ مَعَ المَعْدُودِ المُؤَنَّثِ",
    focus: "1 and 2 have feminine forms. From 3 to 10 the ة comes off the number.",
    rules: [
      {
        title: "1 and 2",
        body: "Feminine of وَاحِد is وَاحِدَة. Feminine of اثْنَانِ is اثْنَتَانِ (nominative) and اثْنَتَيْنِ (accusative and genitive). They still describe the noun: طَالِبَةٌ وَاحِدَةٌ، طَالِبَتَانِ اثْنَتَانِ.",
      },
      {
        title: "3 to 10",
        body: "A feminine counted noun takes the number without ة: ثَلَاثُ طَالِبَاتٍ، خَمْسُ سَيَّارَاتٍ، عَشْرُ كَلِمَاتٍ. The ش of عَشْر has a sukoon. The noun is still plural genitive. The ي of ثَمَانِي is unvowelled: ثَمَانِي طَالِبَاتٍ.",
      },
    ],
    examples: [
      { ar: "لِي أُخْتَانِ اثْنَتَانِ.", en: "I have two sisters." },
      { ar: "فِي الفَصْلِ عَشْرُ طَالِبَاتٍ.", en: "Ten female students. No ة on the number." },
      { ar: "كَتَبْتُ ثَلَاثَ كَلِمَاتٍ.", en: "I wrote three words. Number accusative, noun plural genitive." },
    ],
    traps: [
      "Copying the masculine pattern and writing خَمْسَةُ طَالِبَاتٍ. Female students take خَمْسُ.",
      "Pronouncing the ش of عَشْرُ طَالِبَاتٍ with a fatḥa. That fatḥa belongs to عَشَرَة.",
    ],
    checks: [
      ask("“Six female students”, nominative:", ["سِتُّ طَالِبَاتٍ", "سِتَّةُ طَالِبَاتٍ", "سِتُّ طَالِبَةً", "سِتَّةُ طُلَّابٍ"], 0, "Feminine noun, so no ة. Plural genitive noun. Nominative number."),
      ask("Feminine of اثْنَانِ, after رَأَيْتُ, is:", ["اثْنَتَيْنِ", "اثْنَتَانِ", "اثْنَيْنِ", "اثْنَتَانٌ"], 0, "Feminine, and accusative, so ـتَيْنِ."),
      ask("ثَمَانِي مَجَلَّاتٍ — the ي is:", ["unvowelled", "followed by ة", "a dual ending", "the sign of the genitive"], 0, "With a feminine noun, eight drops ة and the yaa has no vowel."),
    ],
    paper: ask(
      "عِنْدِي … سَيَّارَاتٍ. Choose “nine”.",
      ["تِسْعُ", "تِسْعَةُ", "تِسْعَ", "تِسْعَةَ"],
      0,
      "سَيَّارَات is feminine, so the number has no ة. عِنْدِي leaves the number nominative: تِسْعُ.",
    ),
  },
  {
    id: "l04",
    n: "4",
    title: "Reading: number and dual together",
    titleAr: "مُرَاجَعَةُ العَدَدِ والمُثَنَّى",
    focus: "A short reading that uses lessons 1–3. No new ending. Apply the ones you have.",
    rules: [
      {
        title: "Read for the ending",
        body: "In a paragraph, mark three things before you answer: is the noun masculine or feminine, is it one or two or more, and is the number the subject, the object, or after a preposition. Countries in this lesson are only the setting. The grammar is still number and dual.",
      },
    ],
    examples: [
      {
        ar: "فِي الفَصْلِ عَشَرَةُ طُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ. مُحَمَّدٌ مِنَ اليَابَانِ، وَخَالِدٌ مِنَ الصِّينِ. هُمَا طَالِبَانِ جَدِيدَانِ. عِنْدَ مُحَمَّدٍ كِتَابَانِ وَقَلَمَانِ.",
        en: "Ten male students. Two of them are new. Muhammad has two books and two pens.",
      },
      {
        ar: "وَفِي الفَصْلِ أَيْضًا سَبْعُ طَالِبَاتٍ. لِفَاطِمَةَ أُخْتَانِ.",
        en: "Seven female students, so the number has no ة. Two sisters.",
      },
    ],
    traps: ["Letting a country name distract you from the counted noun next to the number."],
    checks: [
      ask("In the paragraph, عَشَرَةُ طُلَّابٍ is right because:", ["the counted noun is masculine", "Japan is masculine", "عشرة is always the right ten", "the students are dual"], 0, "Male students take the number with ة."),
      ask("هُمَا طَالِبَانِ جَدِيدَانِ shows that:", ["a dual noun takes a dual adjective", "هُمَا is only feminine", "the adjective stays singular", "جديد is a diptote here"], 0, "The adjective matches the dual."),
      ask("Which sentence matches the paragraph?", ["لِفَاطِمَةَ أُخْتَانِ.", "لِفَاطِمَةَ أُخْتٌ وَاحِدَةٌ.", "لِفَاطِمَةَ خَمْسُ أَخَوَاتٍ.", "لِفَاطِمَةَ أَخَوَانِ."], 0, "The text says two sisters."),
    ],
    paper: ask(
      "The paragraph says Muhammad has:",
      ["two books and two pens", "ten books", "one new car", "seven sisters"],
      0,
      "كِتَابَانِ وَقَلَمَانِ is a nominative dual, meaning two and two.",
    ),
  },
  {
    id: "l05",
    n: "5",
    title: "The diptote",
    titleAr: "المَمْنُوعُ مِنَ الصَّرْفِ",
    focus: "A diptote takes no tanween. Learn the eight kinds by pattern, not by a list of names.",
    rules: [
      {
        title: "What “no tanween” means",
        body: "Most nouns take tanween: كِتَابٌ. Tanween is also dropped for ordinary reasons: after ال (الكِتَابُ), in idafa (كِتَابُ الطَّالِبِ), and after يَا (يَا مُحَمَّدُ). A diptote, الممنوع من الصرف, never takes tanween even when it is indefinite.",
      },
      {
        title: "The kinds",
        body: "Feminine proper names: فَاطِمَةُ، مَكَّةُ، زَيْنَبُ. Masculine names ending in ة: حَمْزَةُ، مُعَاوِيَةُ. Names ending in the alif-noon pattern: عُثْمَانُ، رَمَضَانُ. Adjectives of the فَعْلَان pattern: عَطْشَانُ. Names of the أَفْعَل pattern: أَحْمَدُ. Adjectives of the أَفْعَل pattern: أَحْمَرُ، أَكْبَرُ. Many foreign names: إِبْرَاهِيمُ. Some broken plurals, especially مَفَاعِل and مَفَاعِيل: مَسَاجِدُ، مَفَاتِيحُ، and أَطِبَّاءُ.",
      },
      {
        title: "The three-letter exception",
        body: "A masculine foreign name of three letters whose middle letter has sukoon does take tanween: نُوحٌ، لُوطٌ.",
      },
    ],
    examples: [
      { ar: "جَاءَ عُثْمَانُ.", en: "No tanween on this name." },
      { ar: "هٰذَا مَسْجِدٌ كَبِيرٌ.", en: "مَسْجِد is an ordinary noun. It takes tanween." },
      { ar: "فِي المَدِينَةِ مَسَاجِدُ كَثِيرَةٌ.", en: "The plural مَسَاجِد is a diptote." },
    ],
    traps: [
      "Treating every name as a diptote. نُوحٌ takes tanween.",
      "Treating every plural as a diptote. كُتُبٌ takes tanween. مَسَاجِدُ does not.",
    ],
    checks: [
      ask("Which noun takes tanween?", ["نُوحٌ", "عُثْمَانُ", "مَسَاجِدُ", "أَحْمَدُ"], 0, "Three letters, masculine foreign name, middle sukoon."),
      ask("أَكْبَرُ is a diptote because it is:", ["an adjective of the أَفْعَل pattern", "a feminine name", "a broken plural of books", "preceded by ال"], 0, "The pattern is enough. It does not need to be a name."),
      ask("مَفَاتِيحُ refuses tanween because it is:", ["a broken plural of the مَفَاعِيل pattern", "a verb", "a particle", "the dual of مِفْتَاح"], 0, "مَفَاعِل and مَفَاعِيل plurals are diptotes."),
    ],
    paper: ask(
      "Which sentence is vowelled correctly?",
      ["سَافَرَ إِبْرَاهِيمُ.", "سَافَرَ إِبْرَاهِيمٌ.", "سَافَرَ نُوحُ.", "رَأَيْتُ مَسَاجِدٌ."],
      0,
      "Ibrahim takes no tanween. Noah does. A diptote object would end in fatḥa, not tanween damma.",
    ),
  },
  {
    id: "l06",
    n: "6",
    title: "The diptote in the genitive",
    titleAr: "جَرُّ المَمْنُوعِ مِنَ الصَّرْفِ",
    focus: "After a preposition, or as the second noun of idafa, a diptote takes fatḥa, not kasra.",
    rules: [
      {
        title: "Where the genitive comes from",
        body: "A noun is genitive in two places: after a preposition (فِي، إِلَى، مِنْ، بِ، لِ), and as the mudaaf ilayh, the second noun of idafa.",
      },
      {
        title: "The sign changes",
        body: "The usual sign of the genitive is kasra. A diptote cannot take kasra or tanween there. It takes a single fatḥa: مَرَرْتُ بِعُثْمَانَ، صَلَّيْتُ فِي مَسَاجِدَ، ذَهَبْتُ إِلَى مَكَّةَ.",
      },
      {
        title: "When the kasra returns",
        body: "If the diptote has ال, or is itself the first noun of an idafa, the genitive is kasra again: فِي المَسَاجِدِ، فِي مَسَاجِدِ المَدِينَةِ. It still has no tanween.",
      },
    ],
    examples: [
      { ar: "سَافَرْتُ إِلَى أَحْمَدَ.", en: "Genitive diptote: fatḥa." },
      { ar: "جَلَسْتُ فِي مَسَاجِدِ مَكَّةَ.", en: "مَسَاجِد is mudaaf, so kasra. مَكَّة stays a diptote with fatḥa." },
    ],
    traps: [
      "Writing إِلَى عُثْمَانٍ with tanween kasra. A diptote’s genitive is a single fatḥa.",
      "Keeping the fatḥa after ال. فِي المَسَاجِدِ has kasra.",
    ],
    checks: [
      ask("Go to Uthman:", ["إِلَى عُثْمَانَ", "إِلَى عُثْمَانِ", "إِلَى عُثْمَانٍ", "إِلَى عُثْمَانُ"], 0, "Preposition, diptote, single fatḥa."),
      ask("In the mosques:", ["فِي المَسَاجِدِ", "فِي المَسَاجِدَ", "فِي مَسَاجِدِ", "فِي مَسَاجِدٌ"], 0, "ال returns the kasra."),
      ask("“Mosques of the city”, after فِي:", ["فِي مَسَاجِدِ المَدِينَةِ", "فِي مَسَاجِدَ المَدِينَةِ", "فِي مَسَاجِدٍ المَدِينَةِ", "فِي المَسَاجِدَ"], 0, "The diptote is mudaaf, so it takes kasra, and still no tanween."),
    ],
    paper: ask(
      "Which sentence is vowelled correctly?",
      ["دَخَلْتُ مَسَاجِدَ كَثِيرَةً.", "دَخَلْتُ مَسَاجِدٍ كَثِيرَةً.", "مَرَرْتُ بِأَحْمَدِ.", "سَافَرْتُ إِلَى مَكَّةِ."],
      0,
      "Here مَسَاجِد is an object, so the diptote’s accusative is fatḥa, with no tanween. The two preposition sentences need fatḥa as well: بِأَحْمَدَ، إِلَى مَكَّةَ.",
    ),
  },
  {
    id: "l07",
    n: "7",
    title: "The two sentences, and إِنَّ",
    titleAr: "الجُمْلَةُ وَإِنَّ وَأَخَوَاتُهَا",
    focus: "A nominal sentence starts with a noun. إِنَّ makes that noun accusative and confirms the sentence.",
    rules: [
      {
        title: "Two sentences",
        body: "A nominal sentence starts with a noun. The noun is the mubtada, and what is said about it is the khabar: الكِتَابُ سَهْلٌ. A verbal sentence starts with a verb: خَرَجَ بِلَالٌ.",
      },
      {
        title: "إِنَّ",
        body: "إِنَّ comes in front of a nominal sentence to confirm it and remove doubt. The mubtada becomes its ism and is accusative. The khabar stays nominative and is called khabar inna: إِنَّ الكِتَابَ سَهْلٌ، إِنَّ المُعَلِّمَ جَدِيدٌ، إِنَّ الطَّالِبَ مَرِيضٌ. A tanween damma becomes tanween fatḥa. A pronoun attaches: إِنَّكَ غَنِيٌّ. First person has two shapes: إِنِّي and إِنَّنِي. “We” has إِنَّا and إِنَّنَا.",
      },
      {
        title: "لَعَلَّ، ذُو، أَمْ",
        body: "لَعَلَّ is a sister of إِنَّ and does the same to the cases. In this lesson it means hope: لَعَلَّ الجَوَّ جَمِيلٌ. ذُو means “possessor of”. It is mudaaf, so the next noun is genitive. Feminine singular is ذَاتُ. The plurals are ذَوُو and ذَوَاتُ. أَمْ means “or” inside a question: أَطَبِيبٌ أَنْتَ أَمْ مُهَنْدِسٌ؟ Outside a question, “or” is أَوْ. مِئَةٌ is 100 and أَلْفٌ is 1000. Their full number rules come in lesson 29.",
      },
    ],
    examples: [
      { ar: "إِنَّ المُعَلِّمَ جَدِيدٌ.", en: "Indeed the teacher is new. Ism accusative, khabar nominative." },
      { ar: "بِلَالٌ ذُو عِلْمٍ.", en: "Bilal is a man of knowledge. عِلْم is genitive." },
      { ar: "لَعَلَّ المَرِيضَ يَخْرُجُ اليَوْمَ.", en: "Perhaps the patient will leave today." },
    ],
    traps: [
      "Making both words accusative after إِنَّ. Only the ism changes. The khabar stays nominative.",
      "Using أَمْ in a statement. أَمْ belongs to the question. The statement uses أَوْ.",
    ],
    checks: [
      ask("إِنَّ الطَّالِبَ مُجْتَهِدٌ. The khabar is:", ["مُجْتَهِدٌ", "الطَّالِبَ", "إِنَّ", "both words after إِنَّ"], 0, "The ism is accusative. The khabar keeps the damma."),
      ask("“Are you a doctor or an engineer?” uses:", ["أَمْ", "أَوْ", "إِنَّ", "ذُو"], 0, "أَمْ is “or” in a question."),
      ask("فَاطِمَةُ ذَاتُ خُلُقٍ. ذَات is used because:", ["the possessor is feminine singular", "خُلُق is feminine", "the sentence is verbal", "ذُو cannot take idafa"], 0, "ذُو for masculine singular, ذَات for feminine singular."),
    ],
    paper: ask(
      "Choose the vowelling.",
      ["إِنَّ الجَوَّ جَمِيلٌ.", "إِنَّ الجَوُّ جَمِيلٌ.", "إِنَّ الجَوَّ جَمِيلًا.", "إِنَّ الجَوُّ جَمِيلًا."],
      0,
      "Ism of inna is accusative. Khabar is nominative.",
    ),
  },
  {
    id: "l08",
    n: "8",
    title: "لَيْسَ, and the alif of ابْن",
    titleAr: "لَيْسَ وَأَلِفُ ابْن",
    focus: "لَيْسَ negates a nominal sentence. Its ism is nominative and its khabar is accusative.",
    rules: [
      {
        title: "لَيْسَ",
        body: "لَيْسَ sits in front of a nominal sentence. Its ism is nominative and its khabar is accusative: لَيْسَ الطَّالِبُ مُهَنْدِسًا. The khabar may instead take بِ and become genitive: لَيْسَ الطَّالِبُ بِمُهَنْدِسٍ. Both are correct. If the khabar is a phrase, do not add بِ: لَسْتُ مِنَ الهِنْدِ.",
      },
      {
        title: "Agreement",
        body: "لَيْسَ is masculine singular. Feminine singular is لَيْسَتْ. The ت has sukoon, and it takes kasra before ال: لَيْسَتِ الطَّالِبَةُ مَرِيضَةً. In أَنَا لَسْتُ مُهَنْدِسًا, أَنَا is the mubtada, and the whole laysa clause is its khabar. The تُ is the ism of laysa.",
      },
      {
        title: "إِنَّ with the ism delayed, and ابْن",
        body: "The khabar phrase can come first: إِنَّ فِي الفَصْلِ طُلَّابًا. طُلَّابًا is still the ism, and it is accusative. Between two names, the alif of ابْن is dropped in writing and in speech: عُمَرُ بْنُ الخَطَّابِ. The name before it takes no tanween, because it is mudaaf.",
      },
    ],
    examples: [
      { ar: "لَيْسَ الجَوُّ بَارِدًا.", en: "The weather is not cold." },
      { ar: "لَسْتُ مِنْ مِصْرَ.", en: "I am not from Egypt. The phrase needs no بِ." },
      { ar: "هٰذَا خَالِدُ بْنُ الوَلِيدِ.", en: "The alif of ibn is gone." },
    ],
    traps: [
      "Saying لَسْتُ بِمِنَ الهِنْدِ. A phrase used as khabar does not take the extra بِ.",
      "Writing عُمَرٌ ابْنُ الخَطَّابِ between two names. Drop the alif, and drop the tanween on the first name.",
    ],
    checks: [
      ask("لَيْسَ المُعَلِّمُ …", ["حَاضِرًا", "حَاضِرٌ", "حَاضِرٍ", "حَاضِرُ"], 0, "The khabar of laysa is accusative."),
      ask("Which is correct?", ["لَسْتُ مِنَ اليَمَنِ.", "لَسْتُ بِمِنَ اليَمَنِ.", "لَيْسَتْ أَنَا طَبِيبٌ.", "لَيْسَ الطَّالِبَةُ مَرِيضَةً."], 0, "A jar-majrur khabar stands alone. A female subject needs لَيْسَتْ."),
      ask("Between two names, ابْن is written:", ["بْن", "ابْن", "ابنٌ", "ابنة"], 0, "The alif is omitted, and the first name has no tanween."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["إِنَّ فِي الحَقِيبَةِ كِتَابًا.", "إِنَّ فِي الحَقِيبَةِ كِتَابٌ.", "لَيْسَتِ الطَّالِبُ مَرِيضًا.", "لَسْتُ بِمِنْ مَكَّةَ."],
      0,
      "When the phrase comes first, the delayed ism of inna is still accusative.",
    ),
  },
];
