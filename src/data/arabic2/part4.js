/** Lessons 30–36 and the one-page revision. */

function ask(q, options, answer, why) {
  return { q, options, answer, why };
}

export const ARABIC2_PART4 = [
  {
    id: "l30",
    n: "30",
    title: "كَانَ, father, and brother",
    titleAr: "كَانَ وَالأَبُ وَالأَخُ",
    focus: "كَانَ keeps the subject nominative and makes a single-word predicate accusative.",
    rules: [
      {
        title: "كَانَ and لَا يَزَالُ",
        body: "كَانَ in front of a nominal sentence: the old mubtada is ism kaana, nominative, and a single-word khabar is accusative. بِلَالٌ مَرِيضٌ becomes كَانَ بِلَالٌ مَرِيضًا. لَا يَزَالُ does the same: لَا يَزَالُ بِلَالٌ مَرِيضًا. If the khabar is a phrase, the phrase is not forced into fatḥa: كَانَ المُعَلِّمُ فِي الفَصْلِ. A clause stays a clause: كَانَتْ زَيْنَبُ تَقْرَأُ.",
      },
      {
        title: "Father and brother",
        body: "In idafa, nominative takes waw, accusative takes alif, genitive takes yaa. أَبُوكَ، أَخُوهَا. رَأَيْتُ أَبَاكَ، رَأَيْتُ أَخَاهَا. سَلَّمْتُ عَلَى أَبِيكَ، ذَهَبْتُ إِلَى أَخِيهَا. ذُو belongs to this family: ذُو، ذَا، ذِي.",
      },
      {
        title: "قَبْلُ and the plural فَعْلَى",
        body: "When “before” or “after” loses the noun it was joined to, it is built on damma: مِنْ قَبْلُ، مِنْ بَعْدُ. With the noun present it is ordinary: قَبْلَ الأَذَانِ، بَعْدَ الصَّلَاةِ. The plural فَعْلَى is a diptote: مَرِيضٌ مَرْضَى، قَتِيلٌ قَتْلَى، أَسِيرٌ أَسْرَى، جَرِيحٌ جَرْحَى.",
      },
    ],
    examples: [
      { ar: "كَانَ الجَوُّ بَارِدًا، وَلَا يَزَالُ بَارِدًا.", en: "It was cold, and it is still cold." },
      { ar: "أَيْنَ أَبُوكَ؟ رَأَيْتُ أَبَاكَ. سَلَّمْتُ عَلَى أَبِيكَ.", en: "Waw, alif, yaa." },
    ],
    traps: [
      "كَانَ الطَّالِبَ مَرِيضٌ. The ism stays nominative. The khabar takes the fatḥa.",
      "مِنْ قَبْلِ when the following noun is gone. The ending is then damma: مِنْ قَبْلُ.",
    ],
    checks: [
      ask("كَانَتْ زَيْنَبُ …", ["مَرِيضَةً", "مَرِيضَةٌ", "مَرِيضَةٍ", "مَرِيضَةُ"], 0, "Single-word khabar of kaana is accusative."),
      ask("“I know your father” is:", ["أَعْرِفُ أَبَاكَ", "أَعْرِفُ أَبُوكَ", "أَعْرِفُ أَبِيكَ", "أَعْرِفُ أَبَكَ"], 0, "Accusative of أب in idafa is أبا."),
      ask("مَرْضَى takes no tanween because it is:", ["a diptote plural on فَعْلَى", "the dual of مريض", "a verb", "after ال"], 0, "This plural pattern is a diptote."),
    ],
    paper: ask(
      "Choose the sentence.",
      ["لَا يَزَالُ المُدِيرُ مُعَلِّمًا.", "لَا يَزَالُ المُدِيرَ مُعَلِّمٌ.", "كَانَ أَبِيكَ طَبِيبًا.", "ذَهَبْتُ مِنْ قَبْلِ، with the noun omitted."],
      0,
      "Ism nominative, single-word khabar accusative. أب as a nominative ism would be أبوك. Omitted قبل is مِنْ قَبْلُ.",
    ),
  },
  {
    id: "l31",
    n: "31",
    title: "Weak verbs, and the mithaal",
    titleAr: "الفِعْلُ المِثَالُ",
    focus: "Name the weak letter’s seat. If it is the first letter, the present usually drops it.",
    rules: [
      {
        title: "Faa, ayn, lam",
        body: "The three root letters are named from فَعَلَ: the first is the faa, the second the ayn, the third the lam. If one of them is waw or yaa, the verb is weak. First letter weak: mithaal, وَقَفَ، وَزَنَ. Second letter weak: hollow, قَالَ، سَارَ. Third letter weak: defective, دَعَا، بَكَى. Second and third both weak: lafeef, رَوَى.",
      },
      {
        title: "The mithaal present",
        body: "The waw drops in the present. وَزَنَ يَزِنُ was يَوْزِنُ. وَقَفَ يَقِفُ was يَقِوْف. The command needs no hamzat al-wasl, because it already starts with a vowel: زِنْ، قِفْ، ضَعْ from يَضَعُ.",
      },
      {
        title: "The diminutive",
        body: "A noun can be made small, or affectionate, on the diminutive: وَلَدٌ وُلَيْدٌ، زَهْرٌ زُهَيْرٌ. هَا هُوَ ذَا means “here he is”. هَا هِيَ ذِي “here she is”. هَا أَنَا ذَا “here I am”. Two masdar patterns to recognise are فَعَال and فِعَال, and ذَهَابٌ is the masdar of ذَهَبَ.",
      },
    ],
    examples: [
      { ar: "قِفْ هُنَا، وَضَعِ الكِتَابَ.", en: "Commands of mithaal verbs. No wasl alif." },
      { ar: "هَا أَنَا ذَا.", en: "Here I am." },
    ],
    traps: ["يَوْزِنُ. The waw of this mithaal does not stay in the present.", "اِزِنْ. The command is زِنْ."],
    checks: [
      ask("وَقَفَ is weak in:", ["the first root letter", "the second", "the third", "all three"], 0, "That is the mithaal."),
      ask("The present of وَزَنَ is:", ["يَزِنُ", "يَوْزِنُ", "يَزْنُ", "وَزَنَ"], 0, "The waw drops."),
      ask("The diminutive of وَلَدٌ is:", ["وُلَيْدٌ", "أَوْلَادٌ", "وِلْدٌ", "وَلِيدٌ"], 0, "The diminutive is a small or affectionate form, not the plural."),
    ],
    paper: ask(
      "Command of يَضَعُ:",
      ["ضَعْ", "اِضَعْ", "وَضَعَ", "يَوْضَعُ"],
      0,
      "The present already dropped the waw and starts with a vowel, so the command does too.",
    ),
  },
  {
    id: "l32",
    n: "32",
    title: "Hollow verbs",
    titleAr: "الفِعْلُ الأَجْوَفُ",
    focus: "The middle weak letter drops when the ending has a vowel. The first letter then shows which family the verb is.",
    rules: [
      {
        title: "Where they come from",
        body: "قَالَ was قَوَلَ، يَقُولُ was يَقْوُلُ. سَارَ was سَيَرَ، يَسِيرُ was يَسْيِرُ. نَامَ was نَوِمَ، يَنَامُ was يَنْوَمُ. With a vowelled ending (تَ، تِ، تُ، نَا) the middle letter drops. If the present has damma, the first letter takes damma: قُلْتُ. Otherwise it takes kasra: سِرْتُ، نِمْتُ. With an unvowelled ending the alif stays: قَالُوا، قَالَتْ، سَارَتْ.",
      },
      {
        title: "Jussive and command",
        body: "Two sukoons would meet, so the weak letter drops: لَمْ يَقُلْ، لَمْ يَسِرْ، لَمْ يَنَمْ. The same four forms drop it: يَقُلْ، تَقُلْ، أَقُلْ، نَقُلْ. The feminine plurals keep it: يَقُلْنَ، تَسِرْنَ. The command drops it too: قُلْ، سِرْ، نَمْ. ظَنَّ takes two objects: ظَنَنْتُ الجَوَّ بَارِدًا.",
      },
    ],
    examples: [
      { ar: "قُلْتُ، وَسِرْتُ، وَنِمْتُ.", en: "Damma only for the يقول family." },
      { ar: "لَمْ يَقُلْ شَيْئًا.", en: "Jussive hollow: the alif is gone." },
    ],
    traps: ["قَالْتُ. The alif cannot stay in front of a vowelled ending.", "لَمْ يَقُولْ. The jussive drops the waw."],
    checks: [
      ask("“I said” is:", ["قُلْتُ", "قَلْتُ", "قِلْتُ", "قَالْتُ"], 0, "يقول has damma, so the past with ت takes damma."),
      ask("“I walked” is:", ["سِرْتُ", "سُرْتُ", "سَرْتُ", "سَارْتُ"], 0, "يسير has kasra, so the first letter takes kasra."),
      ask("The command of يَنَامُ is:", ["نَمْ", "اِنَمْ", "نَامْ", "يَنَمْ"], 0, "The middle letter drops, and the word already starts with a vowel."),
    ],
    paper: ask(
      "Choose the set.",
      ["قُلْتُ / سِرْتُ / لَمْ يَقُلْ", "قِلْتُ / سُرْتُ / لَمْ يَقُولْ", "قَالْتُ / سَارْتُ / لَمْ قَالَ", "قُلْتَ meaning “I” / نَامْتُ / يَقُلْنَ with the waw deleted"],
      0,
      "Damma for قال, kasra for سار, and the jussive drops the weak letter.",
    ),
  },
  {
    id: "l33",
    n: "33",
    title: "Defective verbs",
    titleAr: "الفِعْلُ النَّاقِصُ",
    focus: "A weak last letter becomes alif in the past, and it drops whenever it would have sukoon.",
    rules: [
      {
        title: "The past",
        body: "دَعَا was دَعَوَ. بَكَى was بَكَيَ. The weak letter is written as alif. Before a vowelled ending it returns: دَعَوْتُ، بَكَيْتُ، نَسِيتُ. If the middle letter had kasra, the yaa is pronounced as yaa: نَسِيتُ. Third person masculine plural drops it: دَعَوْا، بَكَوْا، نَسُوا. The kasra before that waw becomes damma, which is why نَسُوا has damma. Third person feminine singular drops it too: دَعَتْ، بَكَتْ.",
      },
      {
        title: "The present, jussive, and command",
        body: "يَدْعُو، يَبْكِي، يَنْسَى. The original final vowel is gone. Masculine plural drops the weak letter: يَدْعُونَ، يَبْكُونَ، يَنْسَوْنَ. Second person feminine singular: تَدْعِينَ، تَبْكِينَ، تَنْسَيْنَ. In the jussive and the command the weak letter drops if it would be unvowelled, and a short vowel remains to show what it was: لَمْ يَدْعُ، اُدْعُ. لَمْ يَبْكِ، اِبْكِ. لَمْ يَنْسَ، اِنْسَ.",
      },
    ],
    examples: [
      { ar: "دَعَوْتُ اللهَ، وَلَمْ يَنْسَنِي.", en: "The weak letter returns with ت, and drops in the jussive." },
      { ar: "اُدْعُ رَبَّكَ.", en: "Command. The waw is gone. A damma remains." },
    ],
    traps: [
      "لَمْ يَدْعُوْ with the waw still written. The jussive ends in a short damma.",
      "نَسِوُا. The kasra cannot sit before the plural waw. The vowel becomes damma: نَسُوا.",
    ],
    checks: [
      ask("“She wept” is:", ["بَكَتْ", "بَكَاتْ", "بَكَيْتْ", "بَكْتُ"], 0, "Feminine singular past drops the weak letter."),
      ask("Jussive of يَبْكِي is:", ["لَمْ يَبْكِ", "لَمْ يَبْكِي", "لَمْ يَبْكُ", "لَمْ بَكَى"], 0, "The yaa drops and a kasra remains."),
      ask("“I forgot” is:", ["نَسِيتُ", "نَسَوْتُ", "نَسُوتُ", "نَسْتُ"], 0, "With a vowelled ending the yaa returns, because the middle vowel was kasra."),
    ],
    paper: ask(
      "Choose the command set.",
      ["اُدْعُ / اِبْكِ / اِنْسَ", "اُدْعُو / اِبْكِي / اِنْسَى", "دَعَا / بَكَى / نَسِيَ", "اِدْعُ / اُبْكِ / اُنْسَ"],
      0,
      "The weak letter drops. Damma remains for the waw-verb, kasra for the yaa-verb, fatḥa for the alif-verb.",
    ),
  },
  {
    id: "l34",
    n: "34",
    title: "The doubled verb",
    titleAr: "الفِعْلُ المُضَعَّفُ",
    focus: "The second and third root letters are the same. They separate in front of a vowelled ending.",
    rules: [
      {
        title: "What it is",
        body: "حَجَّ was حَجَجَ. The two identical letters are merged. With an unvowelled ending they stay merged: حَجُّوا. With a vowelled ending the vowel returns and the letters separate: حَجَجْتُ. A verb like شَمَّ، of the سَمِعَ family, separates with kasra: شَمِمْتُ. Its present is يَشَمُّ and its command is شَمَّ. Past and command can look the same.",
      },
      {
        title: "Jussive and command",
        body: "You cannot drop a root letter, so the jussive does not take sukoon. The last letter takes fatḥa: لَمْ يَحُجَّ. The command drops the present prefix and uses that same fatḥa, with no hamzat al-wasl: حُجَّ. Feminine plurals were never going to have two sukoons: يَحْجُجْنَ.",
      },
      {
        title: "When, never, and thanks",
        body: "لَمَّا with a past verb can mean “when”: لَمَّا سَمِعْتُ الجَرَسَ دَخَلْتُ. With a present verb, “when” is عِنْدَمَا. قَطُّ strengthens a past negation. أَبَدًا strengthens a future negation. The polite refusal is لَا، وَشُكْرًا. لَا شُكْرًا would cancel the thanks.",
      },
    ],
    examples: [
      { ar: "حَجَجْتُ، وَلَمْ يَحُجَّ، وَحُجَّ.", en: "Separated past, fatḥa in the jussive, fatḥa in the command." },
      { ar: "لَا، وَشُكْرًا.", en: "No, and thank you." },
    ],
    traps: ["لَمْ يَحْجُجْ with sukoon if the paper wants the merged form. This course uses لَمْ يَحُجَّ.", "لَا شُكْرًا. That negates the thanks."],
    checks: [
      ask("“I performed Hajj” is:", ["حَجَجْتُ", "حَجَّتُ", "حَجَجُوا", "حُجَّتُ"], 0, "A vowelled ending separates the two letters."),
      ask("“He has not performed Hajj” is:", ["لَمْ يَحُجَّ", "لَمْ يَحُجُّ", "لَمْ حَجَّ", "لَمْ يَحْجُجُ"], 0, "Jussive of a doubled verb takes fatḥa, not sukoon."),
      ask("“When I entered, I sat” uses:", ["لَمَّا with the past", "لَمَّا with the meaning “not yet”", "عِنْدَمَا only", "لَمْ"], 0, "This lamma means “when”, and it takes the past. Not-yet lamma takes the jussive present."),
    ],
    paper: ask(
      "Choose the polite refusal.",
      ["لَا، وَشُكْرًا.", "لَا شُكْرًا.", "شُكْرًا لَا.", "لَنْ شُكْرًا."],
      0,
      "The waw keeps the thanks affirmative. لا شكرًا would mean there is no thanks.",
    ),
  },
  {
    id: "l35",
    n: "35",
    title: "The dual pronouns",
    titleAr: "ضَمَائِرُ المُثَنَّى",
    focus: "One second-person dual for masculine and feminine. The dual noon drops in the subjunctive and the jussive.",
    rules: [
      {
        title: "Past and present",
        body: "هُمَا ذَهَبَا. هُمَا ذَهَبَتَا. أَنْتُمَا ذَهَبْتُمَا, one form for masculine and feminine. There is no dual for “we”; the plural نَحْنُ covers two speakers. Present: يَذْهَبَانِ they (masculine). تَذْهَبَانِ they (feminine), and also you two. Command, one form: اِذْهَبَا.",
      },
      {
        title: "The five verbs, completed",
        body: "The five are يَذْهَبُونَ، تَذْهَبُونَ، تَذْهَبِينَ، يَذْهَبَانِ، تَذْهَبَانِ. The noon stays in the indicative and drops in the subjunctive and the jussive: يُرِيدَانِ أَنْ يَذْهَبَا. لَمْ يَذْهَبَا. Subjunctive and jussive look the same on these five.",
      },
      {
        title: "The loose dual pronouns",
        body: "Nominative: هُمَا، أَنْتُمَا، and نَحْنُ for the first person. Genitive: كِتَابُهُمَا، كِتَابُكُمَا، كِتَابُنَا. Accusative: رَأَيْتُهُمَا، رَأَيْتُكُمَا. مَا اسْمَاكُمَا؟ asks two people their names.",
      },
    ],
    table: {
      headers: ["", "They, masculine", "They, feminine / you two"],
      rows: [
        ["Past", "ذَهَبَا", "ذَهَبَتَا / ذَهَبْتُمَا"],
        ["Present", "يَذْهَبَانِ", "تَذْهَبَانِ"],
        ["Subjunctive or jussive", "يَذْهَبَا", "تَذْهَبَا"],
        ["Command", "—", "اِذْهَبَا"],
      ],
    },
    examples: [
      { ar: "اِذْهَبَا يَا أَخَوَانِ، وَاذْهَبَا يَا أُخْتَانِ.", en: "One command for both." },
      { ar: "لَمْ تَذْهَبَا.", en: "You two did not go. The noon is gone." },
    ],
    traps: ["A separate feminine “you two” in the past. أَنْتُمَا has one verb: ذَهَبْتُمَا."],
    checks: [
      ask("“You two went”, feminine, is:", ["ذَهَبْتُمَا", "ذَهَبْتُنَّ", "ذَهَبَتَا", "تَذْهَبَانِ"], 0, "Second person dual is one form. ذهبتا is “they”, feminine."),
      ask("لَمْ … “the two students go”", ["يَذْهَبَا", "يَذْهَبَانِ", "يَذْهَبُوا", "ذَهَبَا"], 0, "Jussive drops the dual noon."),
      ask("“I saw them both” is:", ["رَأَيْتُهُمَا", "رَأَيْتُهُمْ", "رَأَيْتُكُمَا", "هُمَا رَأَيْتُ"], 0, "Third person dual object is هما."),
    ],
    paper: ask(
      "Which pair is indicative, then subjunctive?",
      ["يَكْتُبَانِ / أَنْ يَكْتُبَا", "يَكْتُبَا / أَنْ يَكْتُبَانِ", "يَكْتُبُونَ / أَنْ يَكْتُبَانِ", "كَتَبَا / يَكْتُبَا"],
      0,
      "The noon is the indicative. أن removes it.",
    ),
  },
  {
    id: "l36",
    n: "36",
    title: "The adjective",
    titleAr: "النَّعْتُ",
    focus: "The adjective follows the noun, and it matches it in four things.",
    rules: [
      {
        title: "The four matches",
        body: "The na't is the adjective. The man'oot is the noun it describes. In Arabic the noun comes first. The adjective matches it in definiteness, gender, number, and case. هٰذَا كِتَابٌ جَدِيدٌ. هٰذَا الكِتَابُ الجَدِيدُ سَهْلٌ. رَأَيْتُ المُعَلِّمَ الجَدِيدَ. أَخَذْتُ الكِتَابَ مِنَ المُعَلِّمِ الجَدِيدِ. لِي أَخٌ كَبِيرٌ وَأُخْتٌ كَبِيرَةٌ. لِبِلَالٍ أَخَوَانِ كَبِيرَانِ.",
      },
    ],
    examples: [
      { ar: "الطَّالِبَةُ الجَدِيدَةُ فِي الفَصْلِ.", en: "Definite, feminine, singular, nominative. All four match." },
      { ar: "سَأَلْتُ المُعَلِّمَةَ الجَدِيدَةَ.", en: "Both accusative." },
    ],
    traps: [
      "Putting the adjective first, as in English.",
      "Matching the meaning and missing the case. If the noun is genitive, the adjective is genitive.",
    ],
    checks: [
      ask("“A new teacher”, object of “I saw”:", ["مُعَلِّمًا جَدِيدًا", "مُعَلِّمٌ جَدِيدٌ", "المُعَلِّمَ الجَدِيدَ", "جَدِيدًا مُعَلِّمًا"], 0, "Indefinite, masculine, singular, accusative, noun first."),
      ask("مِنَ المُعَلِّمِ …", ["الجَدِيدِ", "الجَدِيدَ", "الجَدِيدُ", "جَدِيدٍ"], 0, "The noun is definite and genitive, so the adjective is too."),
      ask("The adjective in Arabic:", ["follows the noun", "precedes the noun", "is always accusative", "never agrees in case"], 0, "The noun comes first."),
    ],
    paper: ask(
      "Choose the phrase.",
      ["أَخَوَانِ كَبِيرَانِ", "أَخَوَانِ كَبِيرَيْنِ", "كَبِيرَانِ أَخَوَانِ", "أَخَوَانٍ كَبِيرَانِ"],
      0,
      "Nominative dual noun, so a nominative dual adjective, and the noun comes first.",
    ),
  },
  {
    id: "cram",
    n: "⧉",
    title: "One-page revision",
    titleAr: "وَرَقَةُ المُرَاجَعَةِ",
    focus: "Read this once after the lessons, then sit the paper with it closed.",
    rules: [
      {
        title: "Numbers",
        body: "1–2 agree and describe. 3–10 oppose; the noun is plural genitive. 11–12 agree in both halves; the noun is singular accusative. 13–19: first half opposes, second agrees; the noun is singular accusative. Tens have one form and decline like ون / ين; the noun is singular accusative. 100 and 1000 have one form; the noun is singular genitive. 12 declines in its first half only. 11 and 13–19 stay on fatḥa.",
      },
      {
        title: "Particles that look alike",
        body: "مَا past negation, or a question, or “that which”. لَا present negation with damma, or prohibition with sukoon. لَنْ future negation and subjunctive. لَمْ past-through-the-present, jussive. لَمَّا “not yet”, or “when” with a past verb. بَلَى overturns a negative question. نَعَمْ agrees with it. إِنَّ after قَالَ. أَنَّ after other verbs. أَنْ plus fatḥa is the subjunctive particle. أَمْ is “or” in a question. أَوْ is “or” in a statement.",
      },
      {
        title: "The verb",
        body: "Past endings are the subject. Do not pluralise the verb if the noun subject follows it. Present prefixes are أ ت ي ن. Indicative damma, or noon. Subjunctive fatḥa, or no noon, after أَنْ، لَنْ, and “in order to”. Jussive sukoon, or no noon, after لَمْ، لَمَّا, and prohibition. Feminine plural noon never drops. Command: drop ت and the damma, add wasl if the word would start on sukoon. Hollow and defective verbs drop the weak letter in the jussive. Doubled verbs take fatḥa there.",
      },
      {
        title: "Case families",
        body: "Diptote: no tanween, and fatḥa in the genitive, unless it has ال or is mudaaf. Sound feminine plural: kasra for accusative and genitive. Sound masculine plural and the tens: ون nominative, ين otherwise. Dual: ان nominative, ين otherwise. أب and أخ in idafa: waw, alif, yaa. إِنَّ and its sisters: accusative ism, nominative khabar. كَانَ، لَيْسَ، لَا يَزَالُ: nominative ism, accusative khabar. Adjective: follows, and matches definition, gender, number, and case.",
      },
    ],
    examples: [
      { ar: "خَمْسَةُ كُتُبٍ / خَمْسُ سَيَّارَاتٍ / أَحَدَ عَشَرَ طَالِبًا / إِحْدَى عَشْرَةَ طَالِبَةً / مِئَةُ رِيَالٍ", en: "Say the range, then the gender, then the noun’s case." },
      { ar: "لَا يَذْهَبُ / لَا تَذْهَبْ / لَمْ يَذْهَبْ / لَنْ يَذْهَبَ / أَنْ يَذْهَبَ", en: "Damma, sukoon, sukoon, fatḥa, fatḥa." },
    ],
    traps: ["Opening the paper on the first option that looks familiar. Name the rule, then choose."],
    checks: [
      ask("Singular accusative noun belongs to:", ["11–99", "3–10", "100 and 1000", "1 and 2 only"], 0, "3–10 are plural genitive. 100 and 1000 are singular genitive."),
      ask("The noon that never drops is:", ["the feminine plural noon", "the noon of يذهبون", "the noon of the dual", "noon al-wiqayah only"], 0, "يذهبن and تذهبن keep the noon in every mood."),
      ask("A diptote after إِلَى, with no ال and no idafa, ends in:", ["a single fatḥa", "tanween kasra", "damma", "the dual ان"], 0, "That is the genitive of a diptote."),
    ],
    paper: ask(
      "Which sentence breaks a rule from this page?",
      ["لَمْ يَذْهَبَ الطَّالِبُ.", "لَنْ يَذْهَبَ الطَّالِبُ.", "لَا يَذْهَبُ الطَّالِبُ.", "خَمْسُ طَالِبَاتٍ فِي الفَصْلِ."],
      0,
      "لم takes sukoon: لَمْ يَذْهَبْ. Fatḥa belongs to لن and أن.",
    ),
  },
];
