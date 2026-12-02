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
        nameAr: "فِعْلُ الأَمْر",
        body: "A command is built from the “you” present. Drop the ت at the front, and drop the final ضَمَّة. If the word would then start with a سُكُون, add a joining هَمْزَة so you can say it.\nتَكْتُبُ, you write, becomes اُكْتُبْ, write. The second letter has a ضَمَّة, so the هَمْزَة takes a ضَمَّة too.\nIf the next letter does not have a ضَمَّة, the هَمْزَة takes a كَسْرَة: اِذْهَبْ, go, and اِجْلِسْ, sit.\nDo not write a hamza mark on that أَلِف. You pronounce it only when you start speaking with that word. In the middle of a sentence it is a bridge.",
      },
      {
        title: "Three extras",
        nameAr: "هَمْزَةُ الوَصْل",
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
        nameAr: "لَا النَّاهِيَةُ وَلَا النَّافِيَة",
        body: "لَا in front of a present verb has two meanings, and the ending tells them apart.\nلَا plus a سُكُون means do not. It is a prohibition, a command not to do it. لَا تَكْتُبْ means do not write.\nلَا plus a ضَمَّة means does not. It only says the action is not happening. لَا أَفْهَمُ means I do not understand. The verb stays ordinary present.\nA prohibition drops the نُون of the five verbs: لَا تَذْهَبُوا is أَنْتُمْ, and لَا تَذْهَبِي is أَنْتِ.\nThe نُون of هُنَّ stays: لَا تَذْهَبْنَ is أَنْتُنَّ.\nBefore ال the jussive ending takes a كَسْرَة so you can pronounce it: لَا تَعْبُدِ الشَّيْطَانَ.",
      },
      {
        title: "Almost, and only",
        nameAr: "كَادَ مِنْ أَفْعَالِ المُقَارَبَة",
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
        nameAr: "المُضَارِعُ مِنَ الرُّبَاعِيّ",
        body: "The present letters أ، ت، ي، and ن usually take a فَتْحَة. On يُرِيدُ the letter takes a ضَمَّة.\nCount the past. أَرَادَ has four letters: أ ر ا د. A past of four letters puts the ضَمَّة on the present letter. A past of three letters keeps the فَتْحَة, as in يَذْهَبُ.\nهُوَ is يُرِيدُ. هِيَ is تُرِيدُ. هُمْ are يُرِيدُونَ. هُنَّ are يُرِدْنَ.\nأَنْتَ is تُرِيدُ. أَنْتِ is تُرِيدِينَ. أَنْتُمْ are تُرِيدُونَ. أَنْتُنَّ are تُرِدْنَ.\nأَنَا is أُرِيدُ. نَحْنُ is نُرِيدُ.\nThe past drops the middle أَلِف once an ending with a vowel is added. هُوَ is أَرَادَ. أَنْتَ is أَرَدْتَ. أَنَا is أَرَدْتُ.",
      },
      {
        title: "Three kinds of مَا",
        nameAr: "أَنْوَاعُ مَا",
        body: "مَا is one shape with three jobs. The words around it tell you which job it has.\nA question opens the sentence. مَا اسْمُكَ؟ means what is your name?\nA negation sits in front of a past verb. مَا أَكَلْتُ شَيْئًا means I did not eat anything. The verb stays past.\nThe third مَا means that which. It names a thing. أَشْرَبُ مَا تَشْرَبُ means I drink the thing that you drink. أَكْتُبُ مَا سَمِعْتُ means I write the thing that I heard. It is not a question, and it is not “did not”.",
      },
      {
        title: "Colours, ذُو, and two Umars",
        nameAr: "ذُو مِنَ الأَسْمَاءِ الخَمْسَة",
        body: "A colour on the pattern أَفْعَلُ makes its feminine on فَعْلَاء. Both refuse تَنْوِين.\nأَبْيَضُ is white for a man or a masculine thing. بَيْضَاءُ is white for a woman or a feminine thing. The same pairs are أَسْوَدُ and سَوْدَاءُ, أَحْمَرُ and حَمْرَاءُ, أَصْفَرُ and صَفْرَاءُ.\nThe plural of these colours, for men and for women, is on فُعْل. بِيضٌ is white people or things. سُودٌ is black. حُمْرٌ is red. That plural also refuses تَنْوِين.\nذُو means possessor of. When the person is منصوب, ذُو becomes ذَا. رَأَيْتُ رَجُلًا ذَا عِلْمٍ means I saw a man of knowledge. The man is the object, so ذَا matches him.\nآخَرُ is another, masculine. أُخْرَى is another, feminine. Both refuse تَنْوِين. غَابَ إِبْرَاهِيمُ وَطَالِبٌ آخَرُ means Ibrahim and another student were absent.\nA name on the pattern فُعَل refuses تَنْوِين. عُمَرُ stays عُمَرَ when منصوب or مجرور. There is no كَسْرَة.\nعَمْرٌو is a different name. The وَاو is written and never pronounced. It is there so you do not read the name as عُمَر. When عَمْر is منصوب, the وَاو is left off, because the تَنْوِين already shows which name it is: سَأَلْتُ عَمْرًا.\nA badl is the same person said a second time. It takes the same case, the same gender, and the same number. جَاءَ أَخُوكَ مُحَمَّدٌ means your brother Muhammad came. Muhammad is the brother, so he is مرفوع like أَخُوكَ.\nغَيْر means other than, or not. The word after it is مجرور. مُسْلِمٌ غَيْرُ مُسْلِمٍ means a person who is not a Muslim. وَرَقٌ غَيْرُ مُسَطَّرٍ means unlined paper.\nالمُصْحَف is a written copy you can hold. القُرْآن is the revelation itself. A book on the shelf is a مُصْحَف, not “a Quran” in this sentence. أَشْيَاءُ, things, refuses تَنْوِين.",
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
      ask("“You, men, want” is:", ["تُرِيدُونَ", "تَرِيدُونَ", "تُرِيدُوا", "أَرَدْتُمْ"], 0, "أَرَادَ has four letters, so the present letter takes a ضَمَّة. أَنْتُمْ keep the نُون when no word of نَصْب stands in front."),
      ask("رَأَيْتُ رَجُلًا … عِلْمٍ.", ["ذَا", "ذُو", "ذِي", "ذَاتَ"], 0, "The man is the object, so he is منصوب. ذُو becomes ذَا."),
      ask("تُرِيدُ حَقِيبَةً …", ["أُخْرَى", "آخَرَ", "آخَرُ", "أُخْرَىً"], 0, "حقيبة is feminine, so “another” is أُخْرَى. It takes no تَنْوِين."),
      ask("اِشْتَرَيْتُ مَا طَلَبْتَ. This مَا means:", ["that which", "what? as a question", "did not", "another"], 0, "It names the thing that was asked for. A question مَا would open the sentence."),
      ask("السَّيَّارَةُ …", ["بَيْضَاءُ", "بَيْضَاءٌ", "أَبْيَضُ", "بَيْضَةٌ"], 0, "A feminine colour on فَعْلَاء takes no تَنْوِين. أَبْيَضُ is masculine."),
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
    titleAr: "النَّوَاصِبُ وَالمَصْدَرُ المُؤَوَّل",
    focus: "أَنْ means “that” in front of a present verb, and it changes the verb’s ending to a fatḥa. The lam that means “in order to” does the same thing.",
    rules: [
      {
        title: "The interpreted masdar",
        nameAr: "المَصْدَرُ المُؤَوَّل",
        body: "أَنْ is one of the النَّوَاصِب, with لَنْ and the ل of purpose. أَنْ plus a present verb names the action, and books call that phrase the المَصْدَرُ المُؤَوَّل. The verb takes a فَتْحَة.\nأُرِيدُ أَنْ أَذْهَبَ means I want to go. You can hear the same sentence as أُرِيدُ الذَّهَابَ, I want the going. The verb has become the name of the action. Books call that phrase an interpreted masdar.\nThe phrase sits where a noun would sit. If the noun would be مرفوع, the phrase is in a مرفوع place. يُمْكِنُ أَنْ أَخْرُجَ means going out is possible. The phrase is the thing that is possible.\nIf the noun would be منصوب, the phrase is in a منصوب place. أُرِيدُ أَنْ أَجْلِسَ means I want the sitting.\nIf the noun would be مجرور, the phrase is in a مجرور place. That is the ل of purpose, in the next rule.",
      },
      {
        title: "In order to",
        nameAr: "لَامُ التَّعْلِيل مِنَ النَّوَاصِب",
        body: "The ل of “in order to” is لَامُ التَّعْلِيل, and it is one of the النَّوَاصِب. It puts a فَتْحَة on the verb. أَنْ is understood after the ل, even when you do not write it.\nأَدْرُسُ العَرَبِيَّةَ لِأَفْهَمَ القُرْآنَ means I study Arabic in order to understand the Quran. The فَتْحَة on أَفْهَمَ is from that hidden أَنْ.\nخَلَقَنَا اللَّهُ لِنَعْبُدَهُ means Allah created us in order that we worship Him.\nيُمْكِنُ means it is possible. It cannot stand alone. It needs the أَنْ phrase as the thing that is possible. أَيُمْكِنُنِي أَنْ أَجْلِسَ هُنَا؟ means may I sit here?\nأَرْجُو means I hope, and it is followed by أَنْ. سَمَحَ means to let or allow. سَمَحَ لَهُ بِالخُرُوجِ means he let him go out.",
      },
      {
        title: "The verb and a feminine subject",
        nameAr: "تَأْنِيثُ الفِعْلِ مَعَ الفَاعِل",
        body: "Look at the doer. If the doer is masculine, the verb is masculine. دَخَلَ مُحَمَّدٌ means Muhammad came in.\nIf the doer is a real feminine, a woman, a girl, or a female animal, the verb must be feminine. ذَهَبَتْ مَرْيَمُ means Maryam went. خَرَجَتِ البَقَرَةُ means the cow went out.\nIf the doer is a thing, not a person and not an animal, the verb may stay masculine. بَقِيَ ثَلَاثُ دَقَائِقَ means three minutes remained. You may also say خَرَجَتِ السَّيَّارَةُ, but خَرَجَ السَّيَّارَةُ is allowed.\nThe seasons are الرَّبِيع spring, الصَّيْف summer, الخَرِيف autumn, and الشِّتَاء winter.\nThe present of رَأَى, he saw, drops the middle letter. يَرَى is هُوَ. تَرَى is هِيَ or أَنْتَ. أَرَى is أَنَا. نَرَى is نَحْنُ.\nمُنْذُ means since, and it is for time only. It is a preposition, so the noun after it is مجرور. مَا رَأَيْتُهُ مُنْذُ يَوْمِ السَّبْتِ means I have not seen him since Saturday.",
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
      ask("أَيْنَ تُرِيدُ أَنْ تَذْهَبَ؟ The verb in the answer is:", ["أَذْهَبَ", "أَذْهَبُ", "ذَهَبْتُ", "اِذْهَبْ"], 0, "The answer is أُرِيدُ أَنْ أَذْهَبَ. أَنْ puts a فَتْحَة on the verb."),
      ask("“I came out in order to drink” is:", ["خَرَجْتُ لِأَشْرَبَ", "خَرَجْتُ لِأَشْرَبُ", "خَرَجْتُ لِشَرِبْتُ", "خَرَجْتُ أَنْ أَشْرَبُ"], 0, "The ل of purpose puts a فَتْحَة on the present."),
      ask("يُمْكِنُكَ أَنْ تَخْرُجَ matches:", ["يُمْكِنُكَ الخُرُوجُ", "يُمْكِنُكَ خَرَجْتَ", "يُمْكِنُكَ لِتَخْرُجُ", "يُمْكِنُكَ خَارِجٌ"], 0, "أَنْ plus the verb names the action, the same job as the masdar الخُرُوج."),
      ask("مَرْيَمُ came. The sentence is:", ["جَاءَتْ مَرْيَمُ", "جَاءَ مَرْيَمُ", "جَاءَتْ مَرْيَمَ", "يَجِيءُ مَرْيَمُ"], 0, "A woman who does the action forces the تْ. She is the doer, so the name stays مرفوع."),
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
    focus: "Five present verbs show رَفْع by keeping a نُون. After أَنْ that نُون drops, and the drop is the sign of نَصْب. The نُون of هُنَّ and أَنْتُنَّ is not one of those five, and it stays.",
    rules: [
      {
        title: "The noon",
        nameAr: "الأَفْعَالُ الخَمْسَة",
        body: "يَذْهَبُونَ، تَذْهَبُونَ، تَذْهَبِينَ، يَذْهَبَانِ، and تَذْهَبَانِ are the الأَفْعَالُ الخَمْسَة. After أَنْ and after لَنْ, a verb that ended in a ضَمَّة takes a فَتْحَة. يَذْهَبُ is هُوَ when the verb is مرفوع. أَنْ يَذْهَبَ is the same person after أَنْ.\nThe same فَتْحَة comes on تَذْهَبَ, أَذْهَبَ, and نَذْهَبَ.\nFive verbs do not use a ضَمَّة at all. Their sign of رَفْع is a نُون that stays. After أَنْ that نُون drops, and the drop is the sign of نَصْب.\nيَذْهَبُونَ is هُمْ. أَنْ يَذْهَبُوا drops the نُون. The وَاو stays.\nتَذْهَبُونَ is أَنْتُمْ. أَنْ تَذْهَبُوا drops the نُون.\nتَذْهَبِينَ is أَنْتِ. أَنْ تَذْهَبِي drops the نُون. The يَاء stays.\nThe other two of the five are the two-person verbs, in lesson 35. Their نُون drops the same way.\nيَذْهَبْنَ is هُنَّ. تَذْهَبْنَ is أَنْتُنَّ. This نُون is the women. It is not the sign, so it stays after أَنْ and after لَنْ.\nأَلَّا is أَنْ plus لَا, that he not, or that you not. The verb after it still takes the نَصْب ending. أَرْجُو أَلَّا تَأْخُذُوا means I hope that you, men, do not take it.",
      },
      {
        title: "كُلّ، كَـ, and يَا أَيُّهَا",
        nameAr: "كَافُ التَّشْبِيهِ وَالنِّدَاء",
        body: "The ك of “like” is a preposition, so the noun after it is مجرور. هٰذَا البَيْتُ كَالمَسْجِدِ means this house is like the mosque. سَاعَتِي كَسَاعَتِكَ means my watch is like your watch.\nThat ك cannot hold a pronoun. You do not say كَهُ. You say مِثْلُهُ, the like of him. أَنَا مِثْلُهُ means I am like him.\nكُلّ means all, and it agrees with the word it emphasises. It is joined to a pronoun of that word. حَضَرَ الطُّلَّابُ كُلُّهُمْ means the students came, all of them. The students are مرفوع, so كُلّ is مرفوع. قَرَأْتُ الكِتَابَ كُلَّهُ means I read the book, all of it. The book is منصوب, so كُلّ is منصوب.\nيَا calls someone. If the noun has no ال, يَا sits on it: يَا بِلَالُ. If the noun already has ال, you say يَا أَيُّهَا. يَا أَيُّهَا الطُّلَّابُ means O students. For a woman, or a feminine noun, it is يَا أَيَّتُهَا.\nآهِ is a sound of pain. أُفٍّ is a sound of annoyance. آمِينَ is amen.",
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
      ask("هُمْ after أَنْ is:", ["يَذْهَبُوا", "يَذْهَبُونَ", "يَذْهَبْنَ", "ذَهَبُوا"], 0, "أَنْ يَذْهَبُوا. The نُون drops. The وَاو of هُمْ stays."),
      ask("أَنْتِ after أَنْ is:", ["تَذْهَبِي", "تَذْهَبِينَ", "تَذْهَبْنَ", "ذَهَبْتِ"], 0, "أَنْ تَذْهَبِي. The نُون drops. The يَاء of أَنْتِ stays."),
      ask("“I hope that you, men, do not take it” is:", ["أَرْجُو أَلَّا تَأْخُذُوا", "أَرْجُو أَلَّا تَأْخُذُونَ", "أَرْجُو أَنْ لَا تَأْخُذُونَ", "أَرْجُو لَمْ تَأْخُذُوا"], 0, "أَلَّا is أَنْ plus لَا. The verb stays منصوب, so this نُون drops."),
      ask("Calling the students, the noun already has ال:", ["يَا أَيُّهَا الطُّلَّابُ", "يَا الطُّلَّابُ", "يَا أَيَّتُهَا الطُّلَّابُ", "يَا طَالِبُونَ"], 0, "يَا does not sit directly on a noun with ال. أَيَّتُهَا is for a woman."),
      ask("جَاءَ الطُّلَّابُ …", ["كُلُّهُمْ", "كُلَّهُمْ", "كُلِّهِمْ", "كَهُمْ"], 0, "The students are مرفوع, so كُلّ is مرفوع. The ك of “like” cannot hold a pronoun."),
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
        nameAr: "حُرُوفُ النَّفْي",
        body: "مَا، لَا، and لَنْ are حُرُوفُ النَّفْي. لَنْ is also one of the النَّوَاصِب, so the verb after it is منصوب. The time chooses the word.\nمَا negates the past. مَا دَرَسْتُ means I did not study. The verb stays past.\nلَا negates the present and leaves the ضَمَّة. لَا أَدْرُسُ means I do not study. A later lesson uses another لَا, the one that means “do not” and puts a سُكُون on the verb.\nلَنْ negates the future and puts a فَتْحَة on the verb. لَنْ أَدْرُسَ means I will not study. سَأَذْهَبُ غَدًا means I shall go tomorrow. The negative of that future is لَنْ أَذْهَبَ, not مَا and not لَا.\nAfter لَنْ the نُون of the five verbs drops, the same way it drops after أَنْ. لَنْ يَذْهَبُوا is هُمْ. لَنْ تَذْهَبِي is أَنْتِ. The نُون of هُنَّ and أَنْتُنَّ stays: لَنْ يَذْهَبْنَ.\nA question can join the hamza to لَنْ. أَلَنْ تَذْهَبِي؟ means will you, a woman, not go?\nس and لَنْ never sit on the same verb. س affirms a future. لَنْ negates a future. One verb cannot be both.",
      },
      {
        title: "Never",
        nameAr: "لَنْ مِنَ النَّوَاصِب",
        body: "أَبَدًا strengthens a future “not”. It belongs with لَنْ. لَنْ أَشْرَبَ الخَمْرَ أَبَدًا means I will never drink wine. لَنْ أَكْتُبَ إِلَيْهِ أَبَدًا means I will never write to him.\nقَطُّ strengthens a past “not”. It belongs with مَا. مَا كَتَبْتُ إِلَيْهِ قَطُّ means I never wrote to him. قَطُّ is built on a ضَمَّة. It does not change for case.\nDo not swap them. أَبَدًا does not sit with مَا, and قَطُّ does not sit with لَنْ.",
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
      ask("أَتَذْهَبُونَ إِلَى المَلْعَبِ؟ “No” is:", ["لَا، لَنْ نَذْهَبَ", "لَا، لَنْ نَذْهَبُ", "لَا، لَنْ نَذْهَبُونَ", "لَا، مَا نَذْهَبُ"], 0, "A future “no” is لَنْ plus a فَتْحَة. نَحْنُ has no extra نُون to drop."),
      ask("Put لَنْ on يَرْجِعُ:", ["لَنْ يَرْجِعَ", "لَنْ يَرْجِعُ", "لَنْ رَجَعَ", "لَنْ سَيَرْجِعُ"], 0, "لَنْ puts a فَتْحَة on a verb that had a ضَمَّة. س does not join لَنْ."),
      ask("لَنْ أَتْرُكَ الصَّلَاةَ …", ["أَبَدًا", "قَطُّ", "لَمَّا", "مَا"], 0, "أَبَدًا is “never” for the future, beside لَنْ. قَطُّ belongs with the past."),
      ask("The sisters will not go. The verb is:", ["لَنْ يَذْهَبْنَ", "لَنْ يَذْهَبُوا", "لَنْ يَذْهَبْنَا", "لَنْ ذَهَبْنَ"], 0, "هُنَّ keep their نُون after لَنْ. That نُون is the women."),
      ask("The brothers will not leave. The verb is:", ["لَنْ يَخْرُجُوا", "لَنْ يَخْرُجُونَ", "لَنْ يَخْرُجْنَ", "لَنْ خَرَجُوا"], 0, "هُمْ after لَنْ lose the نُون. The وَاو stays."),
    ],
    paper: ask(
      "“Will you (feminine) not go?”",
      ["أَلَنْ تَذْهَبِي", "أَلَنْ تَذْهَبِينَ", "هَلْ مَا ذَهَبْتِ", "أَلَا تَذْهَبِينَ، with لن’s noon kept"],
      0,
      "The question hamza joins لن, and the singular feminine noon drops.",
    ),
  },
];