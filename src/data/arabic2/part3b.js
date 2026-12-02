/** Lessons 25–29. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART3B = [
  {
    id: "l25",
    n: "25",
    title: "The dual in all three cases",
    titleAr: "إِعْرَابُ المُثَنَّى",
    focus: "A singular noun shows its case with a vowel. The dual cannot. It ends in انِ when it is مرفوع, and in ينِ when it is منصوب or مجرور.",
    rules: [
      {
        title: "The endings",
        nameAr: "إِعْرَابُ المُثَنَّى",
        body: "A singular noun shows case with a vowel. A ضَمَّة means مرفوع. A فَتْحَة means منصوب. A كَسْرَة means مجرور.\nThe dual does not use those vowels. It has two endings of its own.\nانِ means the dual is مرفوع. لِي أَخَوَانِ means I have two brothers. أَيْنَ المُعَلِّمَانِ؟ means where are the two teachers? هٰذَانِ الرِّيَالانِ means these two riyals.\nينِ means the dual is منصوب or مجرور. The two endings share this one form. أُرِيدُ رِيَالَيْنِ means I want two riyals. The riyals are the object, so they are منصوب. اِشْتَرَيْتُهُ بِرِيَالَيْنِ means I bought it for two riyals. After ب they are مجرور, and the ending is the same ينِ.\nسَلَّمْتُ عَلَى المُعَلِّمَيْنِ means I greeted the two teachers. After عَلَى the dual is مجرور.",
      },
      {
        title: "One of the two",
        body: "When you have named two, you can split them. One of them, then the other.\nTwo masculine things use أَحَدُهُمَا and الآخَرُ. لِي أَخَوَانِ، أَحَدُهُمَا طَبِيبٌ وَالآخَرُ مُهَنْدِسٌ means I have two brothers. One is a doctor and the other is an engineer.\nTwo feminine things use إِحْدَاهُمَا and الأُخْرَى. لِي أُخْتَانِ، إِحْدَاهُمَا مُعَلِّمَةٌ وَالأُخْرَى مُمَرِّضَةٌ means I have two sisters. One is a teacher and the other is a nurse.\nأَحَدُهُمَا is masculine even if you translate both phrases as “one of them”. The gender follows the two things, not the English.",
      },
    ],
    examples: [
      { ar: "أُرِيدُ رِيَالَيْنِ.", en: "I want two riyals. منصوب dual." },
      { ar: "هٰذَانِ الرِّيَالانِ لِي.", en: "These two riyals are mine. مرفوع dual." },
    ],
    traps: ["Leaving انِ on a dual object. After a verb the ending is ينِ."],
    checks: [
      ask("“I have two brothers” is:", ["لِي أَخَوَانِ", "لِي أَخَوَيْنِ", "لِي أَخَوَانٌ", "لِي أُخْتَانِ"], 0, "After لي the noun is مرفوع, so ان."),
      ask("رَأَيْتُ …", ["طَالِبَيْنِ", "طَالِبَانِ", "طَالِبَيْنٌ", "طُلَّابَانِ"], 0, "Object, so the منصوب dual."),
      ask("Feminine “one of them … and the other” is:", ["إِحْدَاهُمَا … وَالأُخْرَى", "أَحَدُهُمَا … وَالآخَرُ", "إِحْدَى … وَعِشْرُونَ", "هُمَا … وَأُخْرَى"], 0, "إحداهما والأخرى is the feminine pair."),
      ask("كَمْ كِتَابًا عِندَكَ؟ “Two” is:", ["عِندِي كِتَابَانِ", "عِندِي كِتَابَيْنِ", "عِندِي كِتَابَانٌ", "عِندِي كُتُبٌ"], 0, "The answer after عِندِي is مرفوع, so the dual ends in انِ."),
      ask("كَمْ رِيَالًا تُرِيدُ؟ “Two” is:", ["أُرِيدُ رِيَالَيْنِ", "أُرِيدُ رِيَالَانِ", "أُرِيدُ رِيَالَيْنٌ", "أُرِيدُ رِيَالَاتٍ"], 0, "The riyals are the object, so the dual is منصوب and ends in ينِ."),
      ask("One pen is red and the other is blue:", ["أَحَدُهُمَا أَحْمَرُ وَالآخَرُ أَزْرَقُ", "إِحْدَاهُمَا أَحْمَرُ وَالأُخْرَى أَزْرَقُ", "أَحَدُهُمَا حَمْرَاءُ وَالآخَرُ زَرْقَاءُ", "كِلَاهُمَا أَحْمَرَانِ"], 0, "Two masculine things use أَحَدُهُمَا and الآخَرُ."),
      ask("One bag is new and the other is old:", ["إِحْدَاهُمَا جَدِيدَةٌ وَالأُخْرَى قَدِيمَةٌ", "أَحَدُهُمَا جَدِيدَةٌ وَالآخَرُ قَدِيمَةٌ", "إِحْدَاهُمَا جَدِيدٌ وَالأُخْرَى قَدِيمٌ", "أُخْرَى جَدِيدَةٌ فَقَطْ"], 0, "Two feminine things use إِحْدَاهُمَا and الأُخْرَى."),
    ],
    paper: ask(
      "سَلَّمْتُ عَلَى …",
      ["المُدِيرَيْنِ", "المُدِيرَانِ", "المُدِيرِينَ", "المُدِيرَتَانِ"],
      0,
      "After a preposition the dual is مجرور, ending in ين. The last option is feminine مرفوع.",
    ),
  },
  {
    id: "l26",
    n: "26",
    title: "لَمْ and لَمَّا, the three states",
    titleAr: "الجَوَازِم",
    focus: "لَمْ does two things at once. It turns the time into the past, and it makes the verb مجزوم. لَمَّا does the same ending, and it means not yet.",
    rules: [
      {
        title: "What لَمْ does",
        nameAr: "لَمْ مِنَ الجَوَازِم",
        body: "لَمْ، لَمَّا، and the لَا that means “do not” are the الجَوَازِم in this course. Each one makes the present مجزوم. لَمْ is a “not” that only sits in front of a present verb. It changes two things.\nThe time becomes the past. يَذْهَبُ means he goes. لَمْ يَذْهَبْ means he did not go.\nThe ending becomes مجزوم. On يَذْهَبُ، تَذْهَبُ، أَذْهَبُ، and نَذْهَبُ the ضَمَّة drops and a سُكُون is left. لَمْ أَذْهَبْ is أَنَا. لَمْ نَذْهَبْ is نَحْنُ.\nOn the five verbs the نُون drops, the same way it drops after أَنْ. لَمْ يَذْهَبُوا is هُمْ. لَمْ تَذْهَبِي is أَنْتِ. The وَاو and the يَاء stay.\nOn يَذْهَبْنَ and تَذْهَبْنَ nothing drops. That نُون is هُنَّ and أَنْتُنَّ. لَمْ يَذْهَبْنَ still ends in نَ.\nYou can see the difference between نَصْب and جَزْم only on the four verbs that take a vowel. أَنْ يَذْهَبَ has a فَتْحَة. لَمْ يَذْهَبْ has a سُكُون. On the five verbs both of them only drop the نُون, so the word in front is what tells you which one it is.\nIf the next word starts with ال, a سُكُون cannot sit in front of it. The last letter takes a كَسْرَة. لَمْ أَفْهَمِ الدَّرْسَ means I did not understand the lesson.",
      },
      {
        title: "لَمَّا",
        nameAr: "لَمَّا الجَازِمَة",
        body: "لَمَّا is another “not”, and the ending is the same as لَمْ. The meaning is not yet, up to now.\nلَمَّا أَشْرَبِ القَهْوَةَ means I have not drunk the coffee yet. The verb is present, the time is past, and the ending is مجزوم. The كَسْرَة is there because القَهْوَة starts with ال.\nYou may stop after لَمَّا. هَلْ رَجَعَ أَبُوكَ؟ لَمَّا. That answer means not yet. The verb رَجَعَ is understood and left out.\nلَمَّا in front of a past verb is a different word. لَمَّا رَجَعَ means when he returned. Not yet needs the present verb, or لَمَّا alone as the answer.",
      },
      {
        title: "The three states",
        nameAr: "أَحْوَالُ المُضَارِع",
        body: "A present verb has three states. Learn the sign, then the word that causes it.\nNothing stands in front: the verb is مرفوع. The sign is a ضَمَّة, or the نُون of the five stays. يَذْهَبُ. يَذْهَبُونَ.\nأَنْ, لَنْ, or the ل of purpose stands in front: the verb is منصوب. The sign is a فَتْحَة, or the نُون drops. أَنْ يَذْهَبَ. أَنْ يَذْهَبُوا.\nلَمْ, لَمَّا, or the لَا of “do not” stands in front: the verb is مجزوم. The sign is a سُكُون, or the نُون drops. لَمْ يَذْهَبْ. لَمْ يَذْهَبُوا.\nOn the five verbs, منصوب and مجزوم look the same. The word in front is the difference.",
      },
    ],
    table: {
      headers: ["The state", "يَذْهَبُ", "يَذْهَبُونَ"],
      rows: [
        ["مرفوع", "يَذْهَبُ", "يَذْهَبُونَ"],
        ["منصوب", "أَنْ يَذْهَبَ", "أَنْ يَذْهَبُوا"],
        ["مجزوم", "لَمْ يَذْهَبْ", "لَمْ يَذْهَبُوا"],
      ],
    },
    examples: [
      { ar: "لَمْ أَفْهَمِ الدَّرْسَ.", en: "I did not understand the lesson. Kasra before ال." },
      { ar: "هَلْ خَرَجَ الطُّلَّابُ؟ لَمَّا.", en: "Not yet." },
    ],
    traps: [
      "لَمْ يَذْهَبَ with fatḥa. That fatḥa is for أن and لن. لم wants sukoon.",
      "Answering “not yet” with لَمْ alone. The word for “not yet” is لَمَّا.",
    ],
    checks: [
      ask("“She did not go” is:", ["لَمْ تَذْهَبْ", "لَمْ تَذْهَبَ", "مَا تَذْهَبُ", "لَمَّا ذَهَبَتْ"], 0, "لم plus jussive present, feminine ta."),
      ask("هَلْ كَتَبْتَ الوَاجِبَ؟ “Not yet” is:", ["لَمَّا", "لَمْ", "لَنْ", "لَا"], 0, "لما can stand alone as the answer."),
      ask("On يَذْهَبُونَ, subjunctive and jussive:", ["look the same: the noon drops", "take fatḥa and sukoon on the noon", "keep the noon", "become past verbs"], 0, "The mood difference is visible on يذهب, not on the noon-forms."),
      ask("أَكَتَبْتَ الرِّسَالَةَ؟ “Not yet” is:", ["لَا، لَمَّا أَكْتُبْهَا", "لَا، لَمَّا كَتَبْتُهَا", "لَا، لَنْ أَكْتُبْهَا", "لَا، مَا أَكْتُبُهَا"], 0, "لَمَّا plus a present with سُكُون means not yet. لَمَّا plus a past verb means “when”."),
      ask("Put لَمْ on نَذْهَبُ:", ["لَمْ نَذْهَبْ", "لَمْ نَذْهَبَ", "لَمْ ذَهَبْنَا", "لَمْ نَذْهَبُ"], 0, "لَمْ drops the ضَمَّة and leaves a سُكُون. The verb stays present."),
      ask("Put لَمْ on تَذْهَبِينَ:", ["لَمْ تَذْهَبِي", "لَمْ تَذْهَبِينَ", "لَمْ تَذْهَبْنَ", "لَمْ ذَهَبْتِ"], 0, "The نُون of أَنْتِ drops. The يَاء stays."),
      ask("Put لَمْ on يَذْهَبْنَ:", ["لَمْ يَذْهَبْنَ", "لَمْ يَذْهَبْنَا", "لَمْ يَذْهَبُوا", "لَمْ ذَهَبْنَ"], 0, "The نُون of هُنَّ stays. It is the women, not the sign of رَفْع."),
      ask("Before الدَّرْس the verb is:", ["لَمْ أَفْهَمِ الدَّرْسَ", "لَمْ أَفْهَمْ الدَّرْسَ", "لَمْ أَفْهَمَ الدَّرْسَ", "لَمْ فَهِمْتُ الدَّرْسَ"], 0, "A سُكُون cannot sit before ال. The last letter takes a كَسْرَة."),
    ],
    paper: ask(
      "Choose the jussive.",
      ["لَمْ يَكْتُبُوا الرِّسَالَةَ.", "لَنْ يَكْتُبُوا الرِّسَالَةَ.", "لَمْ يَكْتُبُونَ الرِّسَالَةَ.", "أَنْ يَكْتُبُوا الرِّسَالَةَ."],
      0,
      "لم is the jussive particle, and the noon drops. لن and أن are subjunctive even when the noon-form looks the same.",
    ),
  },
  {
    id: "l27",
    n: "27",
    title: "Noun, verb, and particle",
    titleAr: "أَنْوَاعُ الكَلِمَةِ",
    focus: "Every Arabic word is a noun, a verb, or a particle. مَهْلًا means wait. لَا … وَلَا is neither … nor.",
    rules: [
      {
        title: "Three kinds",
        nameAr: "أَقْسَامُ الكَلِمَة",
        body: "Every Arabic word is one of three kinds. Name the kind before you name the case.\nA noun names a person or a thing, or it stands in for one. كِتَابٌ, قَلَمٌ, أَنَا, هٰذَا, and هُوَ are nouns. A noun can take تَنْوِين, or ال, or a preposition in front of it.\nA verb has a time and a doer. كَتَبَ is past. يَكْتُبُ is present. اُكْتُبْ is a command.\nA particle needs another word, and it has no time of its own. فِي, مِنْ, مَا, لَا, لَمْ, and س are particles. فِي means nothing until a noun follows it.\nA sentence that starts with a noun is a nominal sentence. الكِتَابُ عَلَى المَكْتَبِ. The first noun is the mubtada, the thing you start with. What is said about it is the khabar.\nA sentence that starts with a verb is a verbal sentence. يَقْرَأُ الوَلَدُ القِصَّةَ. The verb is يَقْرَأُ. The doer is الوَلَدُ.",
      },
      {
        title: "Two expressions",
        body: "مَا … وَلَا means neither … nor. The مَا negates the first thing, and وَلَا negates the next one.\nمَا عِندِي قَلَمٌ وَلَا كِتَابٌ means I have neither a pen nor a book. مَا فِي البَيْتِ مَاءٌ وَلَا عَصِيرٌ means there is neither water nor juice in the house.\nمَهْلًا means wait, take it easy. You say it to slow someone down. مَهْلًا يَا أَخِي.\nاللَّاتِي and اللَّائِي stand for women, the way الَّذِي stands for a man. They are nouns. الطَّالِبَاتُ اللَّاتِي خَرَجْنَ means the students who went out, and those students are women. The verb is خَرَجْنَ.",
      },
    ],
    examples: [
      { ar: "الكِتَابُ عَلَى المَكْتَبِ.", en: "Noun, particle, noun. The sentence is nominal." },
      { ar: "مَا أَكَلْتُ خُبْزًا وَلَا لَحْمًا.", en: "I ate neither bread nor meat." },
    ],
    traps: ["Calling فِي a noun because it translates as a word with meaning. It is a particle."],
    checks: [
      ask("In ذَهَبَ الطَّالِبُ إِلَى الفَصْلِ the particle is:", ["إِلَى", "ذَهَبَ", "الطَّالِبُ", "الفَصْلِ"], 0, "إلى has no tense and joins two nouns in meaning. ذهب is the verb."),
      ask("مَهْلًا means:", ["wait, take it easy", "not yet", "only", "because"], 0, "It calms the listener."),
      ask("“Neither tea nor coffee” uses:", ["لَا … وَلَا", "أَوْ … أَوْ", "أَمْ … أَمْ", "لَمَّا … لَمَّا"], 0, "The pair is لا ولا."),
      ask("In خَرَجَ المُدَرِّسُ وَالطُّلَّابُ the و is:", ["a particle", "a verb", "the doer", "a number"], 0, "و joins two nouns and has no tense of its own."),
      ask("اللَّاتِي in الطَّالِبَاتُ اللَّاتِي خَرَجْنَ is:", ["a noun", "a verb", "a particle", "a colour"], 0, "اللَّاتِي stands for the women, so it is a noun. The verb is خَرَجْنَ."),
      ask("“I have neither a pen nor a book” is:", ["مَا عِندِي قَلَمٌ وَلَا كِتَابٌ", "مَا عِندِي قَلَمٌ أَوْ كِتَابٌ", "لَمْ عِندِي قَلَمٌ وَلَا كِتَابٌ", "لَا عِندِي قَلَمٌ وَلَنْ كِتَابٌ"], 0, "Neither … nor is مَا … وَلَا."),
      ask("مَهْلًا يَا أَخِي is said when you want someone to:", ["wait", "leave at once", "answer a number", "negate the past"], 0, "مَهْلًا means wait, take it easy."),
    ],
    paper: ask(
      "Which sentence is verbal?",
      ["يَقْرَأُ الوَلَدُ القِصَّةَ.", "القِصَّةُ جَمِيلَةٌ.", "هٰذَا قَلَمٌ.", "المُعَلِّمُ فِي الفَصْلِ."],
      0,
      "It starts with a verb. The others start with a noun.",
    ),
  },
  {
    id: "l28",
    n: "28",
    title: "The sound masculine plural, and the tens",
    titleAr: "جَمْعُ المُذَكَّرِ وَأَلْفَاظُ العُقُودِ",
    focus: "A sound masculine plural ends in ون when it is مرفوع, and in ين when it is منصوب or مجرور. Twenty, thirty, and the other tens copy that same ending, and they use one form for men and for women.",
    rules: [
      {
        title: "The plural",
        nameAr: "جَمْعُ المُذَكَّرِ السَّالِم",
        body: "A sound masculine plural is a group of men, and the singular is still visible inside the word. مُعَلِّم becomes مُعَلِّمُونَ.\nThe ending is the whole sign. There is no ضَمَّة, no فَتْحَة, and no كَسْرَة on top of it.\nونَ means مرفوع. خَرَجَ المُعَلِّمُونَ means the teachers went out. They are the doer.\nينَ means منصوب and it also means مجرور. The two cases share one ending, as the dual does. رَأَيْتُ المُعَلِّمِينَ means I saw the teachers. ذَهَبْتُ إِلَى المُعَلِّمِينَ means I went to the teachers.\nمُسْلِمُونَ, مُهَنْدِسُونَ, and فَلَّاحُونَ are the same pattern.",
      },
      {
        title: "20 to 90",
        nameAr: "أَلْفَاظُ العُقُود",
        body: "Twenty, thirty, forty, and the rest up to ninety are called أَلْفَاظُ العُقُود, the tens. They are built like the sound masculine plural, so they take the same endings.\nعِشْرُونَ is مرفوع. عِشْرِينَ is منصوب and مجرور. One form serves men and women. A feminine noun does not change the ten.\nThe noun after a ten is one word, and it is منصوب. فِي الفَصْلِ عِشْرُونَ طَالِبًا means there are twenty male students in the class. فِي الفَصْلِ عِشْرُونَ طَالِبَةً is twenty female students. The ten is still عِشْرُونَ.\nرَأَيْتُ عِشْرِينَ كِتَابًا means I read twenty books. The ten is منصوب, so it ends in ينَ.\nبِعِشْرِينَ رِيَالًا means for twenty riyals. After ب the ten is مجرور, and the riyal stays one word and منصوب.",
      },
      {
        title: "21 to 29 with a feminine noun",
        body: "You already know 21 to 29 with a masculine noun. With a feminine noun, only the first half changes. The ten and the counted noun keep the same jobs.\n21 agrees. A feminine noun takes إِحْدَى. إِحْدَى وَعِشْرُونَ طَالِبَةً. A masculine noun takes وَاحِدٌ. وَاحِدٌ وَعِشْرُونَ طَالِبًا.\n22 agrees, and it is a dual, so it changes for case. Feminine مرفوع is اِثْنَتَانِ وَعِشْرُونَ طَالِبَةً. Feminine منصوب or مجرور is اِثْنَتَيْنِ وَعِشْرِينَ طَالِبَةً. Masculine مرفوع is اِثْنَانِ وَعِشْرُونَ طَالِبًا.\nFrom 23 to 29 the first half takes the opposite look. A feminine noun drops ة. ثَلَاثٌ وَعِشْرُونَ طَالِبَةً. A masculine noun keeps ة. ثَلَاثَةٌ وَعِشْرُونَ طَالِبًا.\nThe counted noun stays one word and منصوب in every one of these.\nTwo past verbs negated together take لَا on each. لَا أَكَلَ وَلَا شَرِبَ means he neither ate nor drank.\nA ل in front of an author’s name means “by”. المُوَطَّأُ لِلإِمَامِ مَالِكٍ means the Muwatta by Imam Malik. لِسَانُ العَرَبِ لِابْنِ مَنْظُورٍ means Lisan al-Arab by Ibn Manzur. That ل is not the ل of “in order to”.",
      },
    ],
    forms: {
      title: "How each number looks",
      groups: [
        {
          label: "The tens, مرفوع. One form for men and women. The noun is one word, منصوب.",
          rows: [
            { n: "20", ar: "عِشْرُونَ طَالِبًا", en: "twenty male students" },
            { n: "20", ar: "عِشْرُونَ طَالِبَةً", en: "twenty female students. Same ten." },
            { n: "30", ar: "ثَلَاثُونَ طَالِبَةً", en: "thirty" },
            { n: "40", ar: "أَرْبَعُونَ طَالِبًا", en: "forty" },
            { n: "50", ar: "خَمْسُونَ طَالِبًا", en: "fifty" },
            { n: "60", ar: "سِتُّونَ طَالِبًا", en: "sixty" },
            { n: "70", ar: "سَبْعُونَ طَالِبًا", en: "seventy" },
            { n: "80", ar: "ثَمَانُونَ طَالِبًا", en: "eighty" },
            { n: "90", ar: "تِسْعُونَ طَالِبًا", en: "ninety" },
          ],
        },
        {
          label: "21 to 29 with female students. 21 and 22 agree. From 23 the first half drops ة.",
          rows: [
            { n: "21", ar: "إِحْدَى وَعِشْرُونَ طَالِبَةً", en: "twenty-one" },
            { n: "22", ar: "اِثْنَتَانِ وَعِشْرُونَ طَالِبَةً", en: "twenty-two, مرفوع" },
            { n: "23", ar: "ثَلَاثٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-three. No ة." },
            { n: "24", ar: "أَرْبَعٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-four" },
            { n: "25", ar: "خَمْسٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-five" },
            { n: "26", ar: "سِتٌّ وَعِشْرُونَ طَالِبَةً", en: "twenty-six" },
            { n: "27", ar: "سَبْعٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-seven" },
            { n: "28", ar: "ثَمَانٍ وَعِشْرُونَ طَالِبَةً", en: "twenty-eight. مرفوع drops the yaa." },
            { n: "29", ar: "تِسْعٌ وَعِشْرُونَ طَالِبَةً", en: "twenty-nine" },
          ],
        },
      ],
    },
    examples: [
      { ar: "فِي القَاعَةِ ثَلَاثُونَ طَالِبَةً.", en: "There are thirty female students in the hall. Thirty is مرفوع, so it keeps ون. A feminine noun does not change the ten. The student is one word, and it is منصوب." },
      { ar: "نَجَحَتْ إِحْدَى وَعِشْرُونَ طَالِبَةً.", en: "Twenty-one female students passed. One agrees, so it is إحدى. Twenty is مرفوع. The student is one word, and it is منصوب." },
    ],
    traps: [
      "People write ثَلَاثَةٌ وَعِشْرُونَ طَالِبَةً for twenty-three female students. طالبة is feminine, so from 3 to 9 the number drops ة. The right form is ثَلَاثٌ وَعِشْرُونَ طَالِبَةً.",
      "People write عِشْرُونَ طَالِبَاتٍ, with a plural after twenty. A ten does not take a plural. The noun is one word and منصوب: عِشْرُونَ طَالِبَةً.",
    ],
    checks: [
      ask("“I saw the teachers” is:", ["رَأَيْتُ المُعَلِّمِينَ", "رَأَيْتُ المُعَلِّمُونَ", "رَأَيْتُ المُعَلِّمِينُ", "رَأَيْتُ المُعَلِّمَاتَ"], 0, "Sound masculine plural, منصوب, ends in ين."),
      ask("Forty female students, مرفوع:", ["أَرْبَعُونَ طَالِبَةً", "أَرْبَعُونَ طَالِبَاتٍ", "أَرْبَعَةٌ وَطَالِبَةً", "أَرْبَعِينَ طَالِبَةً"], 0, "The ten is مرفوع and has one form. The noun is singular منصوب."),
      ask("Twenty-three female students, مرفوع:", ["ثَلَاثٌ وَعِشْرُونَ طَالِبَةً", "ثَلَاثَةٌ وَعِشْرُونَ طَالِبَةً", "ثَلَاثَ عَشْرَةَ طَالِبَةً", "ثَلَاثٌ وَعِشْرُونَ طَالِبَاتٍ"], 0, "3–9 oppose the feminine noun, so no ة. The noun stays singular."),
      ask("كَمْ طَالِبًا فِي الفَصْلِ؟ “Thirty” is:", ["فِي الفَصْلِ ثَلَاثُونَ طَالِبًا", "فِي الفَصْلِ ثَلَاثِينَ طَالِبًا", "فِي الفَصْلِ ثَلَاثُونَ طُلَّابٍ", "فِي الفَصْلِ ثَلَاثَةٌ طَالِبًا"], 0, "The ten is مرفوع, so it ends in ونَ. The student is one word and منصوب."),
      ask("“New teachers came” is:", ["جَاءَ مُدَرِّسُونَ جُدُدٌ", "جَاءَ مُدَرِّسِينَ جُدُدًا", "جَاءَ مُدَرِّسُونَ جُدُدًا", "جَاءَتْ مُدَرِّسُونَ"], 0, "The teachers are the doer, so the plural is مرفوع and ends in ونَ. جُدُدٌ matches them."),
      ask("Twenty-one female students, مرفوع:", ["إِحْدَى وَعِشْرُونَ طَالِبَةً", "وَاحِدَةٌ وَعِشْرُونَ طَالِبَةً", "إِحْدَى وَعِشْرِينَ طَالِبَاتٍ", "أَحَدٌ وَعِشْرُونَ طَالِبَةً"], 0, "21 agrees, so a feminine noun takes إِحْدَى. Twenty is مرفوع. The student is one word, منصوب."),
      ask("رَأَيْتُ … “twenty-two female students”", ["اِثْنَتَيْنِ وَعِشْرِينَ طَالِبَةً", "اِثْنَتَانِ وَعِشْرُونَ طَالِبَةً", "اِثْنَيْنِ وَعِشْرِينَ طَالِبَةً", "اِثْنَتَيْنِ وَعِشْرِينَ طَالِبَاتٍ"], 0, "After رَأَيْتُ both halves are منصوب. Two agrees, so it is اِثْنَتَيْنِ. The student stays one word."),
      ask("Twenty-eight female students, مرفوع:", ["ثَمَانٍ وَعِشْرُونَ طَالِبَةً", "ثَمَانِيَةٌ وَعِشْرُونَ طَالِبَةً", "ثَمَانِي وَعِشْرُونَ طَالِبَاتٍ", "ثَمَانٍ وَعِشْرِينَ طَالِبَةً"], 0, "From 3 to 9 a feminine noun drops ة. مرفوع of eight drops the يَاء: ثَمَانٍ."),
    ],
    paper: ask(
      "اِشْتَرَيْتُ الكِتَابَ بِـ … رِيَالًا. “seventy”",
      ["سَبْعِينَ", "سَبْعُونَ", "سَبْعَةٍ", "سَبْعِينَ رِيَالَاتٍ"],
      0,
      "After ب the ten is مجرور: ين. The counted noun is already رِيَالًا.",
    ),
  },
  {
    id: "l29",
    n: "29",
    title: "The whole number system",
    titleAr: "قَوَاعِدُ العَدَدِ",
    focus: "Every number question is three decisions, in this order. First, is the thing masculine or feminine? Second, which range is the number in? Third, is the number itself مرفوع, منصوب, or مجرور? The chart after the rules is the whole system on one page.",
    rules: [
      {
        title: "Gender",
        body: "Take one number and walk the three decisions before you write it. Five cars, and the number is مرفوع. The thing is feminine, so the ة drops: خَمْس. The range is 3 to 10, so the cars are plural and مجرور: سَيَّارَاتٍ. The number’s own job is مرفوع: خَمْسُ سَيَّارَاتٍ.\nDecide the gender of the thing first. That fixes the number.\n1 and 2 agree, and they follow the noun.\n3 to 10 take the opposite look. Masculine keeps ة. Feminine drops ة.\n11 and 12 agree in both halves.\n13 to 19: first half opposite, second half agrees.\nTens, 100, and 1000 do not change for gender.\n200 and 2000 are duals, and the noon drops: مِئَتَا، أَلْفَا.",
      },
      {
        title: "The counted noun",
        nameAr: "تَمْيِيزُ العَدَد",
        body: "The range fixes the noun.\n3 to 10: plural, مجرور. خَمْسَةُ كُتُبٍ.\n11 to 99: one word, منصوب. أَحَدَ عَشَرَ كَوْكَبًا.\n100 and 1000: one word, مجرور. مِئَةُ طَالِبٍ. أَلْفُ رِيَالٍ.",
      },
      {
        title: "The number’s own case",
        nameAr: "إِعْرَابُ العَدَد",
        body: "Last, give the number the case its job needs.\n1 and 2 follow the noun.\n3 to 10 decline normally: خَمْسَةُ، خَمْسَةَ، خَمْسَةِ. The noun stays مجرور.\n11 and 13 to 19 stay on fatḥa.\n12 declines only in the first half: اِثْنَا or اِثْنَيْ. عَشَرَ stays on fatḥa.",
      },
    ],
    forms: {
      title: "How a number in each range looks",
      groups: [
        {
          label: "One phrase for each range, so you can see the shape before the chart.",
          rows: [
            { n: "1", ar: "طَالِبٌ وَاحِدٌ", en: "1 agrees, and it follows the noun." },
            { n: "3", ar: "ثَلَاثَةُ طُلَّابٍ", en: "3 to 10, masculine: ة, plural مجرور." },
            { n: "3", ar: "ثَلَاثُ طَالِبَاتٍ", en: "3 to 10, feminine: no ة." },
            { n: "11", ar: "أَحَدَ عَشَرَ طَالِبًا", en: "11 and 12 agree. One word, منصوب." },
            { n: "13", ar: "ثَلَاثَةَ عَشَرَ طَالِبًا", en: "13 to 19. First half has ة." },
            { n: "20", ar: "عِشْرُونَ طَالِبًا", en: "The tens. One form. One word, منصوب." },
            { n: "100", ar: "مِئَةُ طَالِبٍ", en: "100. One word, مجرور." },
            { n: "1000", ar: "أَلْفُ رِيَالٍ", en: "1000. One word, مجرور." },
          ],
        },
      ],
    },
    table: {
      headers: ["Range", "Gender", "The noun"],
      rows: [
        ["1–2", "agrees, adjective", "the noun’s own case"],
        ["3–10", "opposite", "plural مجرور"],
        ["11–12", "both halves agree", "singular منصوب"],
        ["13–19", "first opposite, second agrees", "singular منصوب"],
        ["20–90", "one form", "singular منصوب"],
        ["100, 1000", "one form", "singular مجرور"],
      ],
    },
    examples: [
      { ar: "عِنْدِي مِئَةُ رِيَالٍ، وَأَلْفُ دُولَارٍ.", en: "I have a hundred riyals and a thousand dollars. مئة and ألف are مرفوع. Each counted noun is one word, and it is مجرور." },
      { ar: "هٰذَا القَلَمُ بِخَمْسَةَ عَشَرَ رِيَالًا.", en: "This pen is for fifteen riyals. Both halves stay on a fatḥa after ب. ريال is one word, and it is منصوب." },
      { ar: "ذَهَبْتُ إِلَى اثْنَتَيْ عَشْرَةَ مَدِينَةً.", en: "I went to twelve cities. إلى makes twelve مجرور, so it becomes اثنتي عشرة. The city is one word, and it is منصوب." },
    ],
    traps: [
      "Choosing the vowel before you name the range. Ask which range it is, then ask whether the number is مرفوع, منصوب, or مجرور.",
      "People write مِئَةُ طَالِبًا, with the student منصوب. After 100 the noun is مجرور, because مئة is joined to it. The right phrase is مِئَةُ طَالِبٍ.",
    ],
    checks: [
      ask("After أَلْف the noun is:", ["singular مجرور", "plural مجرور", "singular منصوب", "dual"], 0, "100 and 1000 take a singular مجرور."),
      ask("“I want fifteen riyals” — the number is:", ["built on fatḥa, and it does not change", "مرفوع because riyals are the point", "a sound plural", "an adjective"], 0, "13–19 do not decline. 12 is the exception."),
      ask("مِئَتَا كِتَابٍ drops the noon because:", ["the dual is mudaaf", "200 is a diptote", "books are feminine", "the sentence is a question"], 0, "A dual mudaaf drops ن, like اثنا."),
      ask("Five cars, مرفوع:", ["خَمْسُ سَيَّارَاتٍ", "خَمْسَةُ سَيَّارَاتٍ", "خَمْسَةُ سَيَّارَةً", "خَمْسُ سَيَّارَةٍ"], 0, "A feminine noun from 3 to 10 drops ة. The cars are plural and مجرور."),
      ask("Twelve male students, مرفوع:", ["اِثْنَا عَشَرَ طَالِبًا", "اِثْنَيْ عَشَرَ طَالِبًا", "اِثْنَا عَشَرَ طُلَّابٍ", "اِثْنَتَا عَشْرَةَ طَالِبًا"], 0, "12 agrees. Only the first half declines, so مرفوع is اِثْنَا. The student is one word and منصوب."),
      ask("Thirteen female students:", ["ثَلَاثَ عَشْرَةَ طَالِبَةً", "ثَلَاثَةَ عَشَرَ طَالِبَةً", "ثَلَاثَ عَشْرَةَ طَالِبَاتٍ", "ثَلَاثٌ وَعَشْرَةُ طَالِبَةً"], 0, "From 13 to 19 the first half opposes, so feminine drops ة, and the second half agrees: عَشْرَةَ. The student is one word, منصوب."),
      ask("The book costs a hundred riyals:", ["بِمِئَةِ رِيَالٍ", "بِمِئَةِ رِيَالًا", "بِمِئَةُ رِيَالٍ", "بِمِئَةِ رِيَالَاتٍ"], 0, "After ب, مِئَة is مجرور. The riyal is one word and مجرور, because 100 is joined to it."),
    ],
    paper: ask(
      "Which row is fully right?",
      [
        "خَمْسُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طَالِبًا / مِئَةُ دُولَارٍ",
        "خَمْسَةُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طُلَّابٍ / مِئَةُ دُولَارًا",
        "خَمْسُ سَيَّارَةً / إِحْدَى عَشَرَ طَالِبًا / أَلْفُ كُتُبٍ",
        "خَمْسَةُ سَيَّارَاتًا / اِثْنَا عَشَرَ طَالِبٍ / مِئَةِ دُولَارٍ",
      ],
      0,
      "Feminine 5 has no ة and a plural مجرور. 11 masculine agrees and takes a singular منصوب. 100 takes a singular مجرور.",
    ),
  },
];
