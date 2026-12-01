/**
 * Aqeedah 2 — Tawhid al-Uluhiyah & Asma wa’s-Sifat
 *
 * How to add notes:
 * 1. Find the lesson in AQEEDAH2_UNITS and replace `draft: true` + comingSoon section
 *    with real `sections` (see types below).
 * 2. Optional: add flashcards / quiz items with the same topic id.
 *
 * Section types:
 *   heading      { type, title, kicker? }
 *   intro        { type, text }
 *   definition   { type, label, title?, body }
 *   split        { type, items: [{ label, title?, body }] }
 *   ayah         { type, text, ref }
 *   note         { type, tone: "info"|"benefit"|"warning", title?, body }
 *   cards        { type, items: [{ title, body }] }
 *   pillars      { type, title?, items: [{ n, title, body }] }
 *   evidence     { type, items: [{ n, lead?, body?, text, ref, blocks? }] }
 *   list         { type, ordered?, items: [string | { title, body }] }
 *   roadmap      { type, items: [{ title, subtitle? }] }
 *   activities   { type, title?, items: [string] }
 *   pair         { type, items: [{ title, body, tone? }] }
 *   conditions   { type, items: [{ n, title, body, blocks? }] }
 *   conditionMap { type, title?, items: [string] }
 *   qa           { type, question, answer }
 *   trueFalse    { type, n?, prompt, items: [{ letter, text }] }
 *   comingSoon   { type, title?, body? }
 *   creedMap     { type, title, foot?, stacks, branches }
 *   chapterPlate { type, n, title, subtitle? }
 *   studyIndex   { type, label, items: [{ tone, title, detail? }] }
 *   lessonSheet  { type, badge?, badgeNote?, blocks }
 *   mark         { type, text }
 *   prose        { type, tone?, paras }
 *   bases        { type, title, items: [{ n, tone, text }] }
 *   bands        { type, items: [{ n, tone, side, text }] }
 *   notch        { type, paras }
 *   reasons      { type, title?, lead?, items: [{ n, tone, paras }] }
 *   scroll       { type, paras }
 */

export const AQEEDAH2_META = {
  id: "aqeedah-2",
  name: "Worshipping Allah Alone",
  nameAr: "التوحيد",
  tagline: "Tawhid al-Uluhiyah, the word of Tawhid, and the names and attributes of Allah.",
  description:
    "This semester we will study Tawhid al-Uluhiyah (Oneness in Divinity) and its evidences, the meaning of “Laa ilaaha illa Allah”, worship and its pillars, Tawhid al-Asma wa’s-Sifat, the categories of people regarding it, transgression regarding the names and attributes, fundamentals and principles of dealing with them, and the fruits of believing in the names and attributes of Allah. Allah is the Granter of success.",
  path: "/aqeedah-2",
  category: "Aqeedah",
  meta: "4 units · Notes, flashcards & quiz",
  accent: "gold",
  topics: [
    "Tawhid al-Uluhiyah",
    "Laa ilaaha illa Allah",
    "Names & attributes",
  ],
  units: 4,
};

const comingSoon = (title) => [
  {
    type: "comingSoon",
    title,
    body: "Notes for this lesson will be added here. Keep the same lesson id so progress is preserved.",
  },
];

export const AQEEDAH2_UNITS = [
  {
    id: "unit-1",
    title: "Unit 1 — Tawhid al-Uluhiyah",
    titleAr: "توحيد الألوهية",
    lessons: [
      {
        id: "contents",
        title: "Contents",
        icon: "✦",
        sections: [
          {
            type: "creedMap",
            title: "Contents",
            foot: "Islamic Creed",
            stacks: [
              {
                id: "worship",
                align: "end",
                items: [
                  {
                    tone: "sky",
                    lessonId: "meaning",
                    text: "Tawhid al-uluhiyah (oneness of divinity, or worshipping Allah Alone): the evidence for it and its importance",
                  },
                  {
                    tone: "crimson",
                    lessonId: "kalimah-meaning",
                    text: "The meaning and conditions of Laa ilaaha illa Allah (there is no god worthy of worship except Allah)",
                  },
                  {
                    tone: "gold",
                    lessonId: "worship-pillars",
                    text: "Worship, with its essential parts and conditions",
                  },
                  {
                    tone: "navy",
                    lessonId: "asma-overview",
                    text: "Tawhid al-asma wa’s-sifat (the oneness of the divine names and attributes): the evidence for it and its importance",
                  },
                ],
              },
              {
                id: "names",
                align: "start",
                items: [
                  {
                    tone: "sky",
                    lessonId: "asma-categories",
                    text: "Discussion of the distortion of the divine names and attributes, denial thereof, asking how they are, and likening them to human attributes",
                  },
                  {
                    tone: "orange",
                    lessonId: "asma-transgression",
                    text: "Profaning of the names of Allah ﷻ",
                  },
                  {
                    tone: "gold",
                    lessonId: "asma-overview",
                    text: "What is meant by learning all the names of Allah ﷻ",
                  },
                  {
                    tone: "navy",
                    lessonId: "asma-principles",
                    text: "Guidelines concerning the names and attributes of Allah ﷻ",
                  },
                ],
              },
            ],
            branches: [
              {
                tone: "gold",
                dir: "out",
                lessonId: "asma-categories",
                text: "Categories of divine attributes",
              },
              {
                tone: "teal",
                dir: "in",
                lessonId: "asma-principles",
                text: "Guideline on how to discuss the nature of the proven attributes of Allah ﷻ",
              },
              {
                tone: "green",
                dir: "in",
                impact: true,
                lessonId: "asma-fruits",
                text: "Impact of believing in Tawhid al-asma wa’s-sifat (the oneness of the divine names and attributes)",
              },
            ],
          },
        ],
      },
      {
        id: "unit-map",
        title: "In this unit we will study",
        icon: "1",
        sections: [
          {
            type: "chapterPlate",
            n: "1",
            title: "Tawhid al-uluhiyah",
            subtitle: "(oneness of divinity, or worshipping Allah Alone)",
          },
          {
            type: "studyIndex",
            label: "In this unit we will study",
            items: [
              {
                tone: "navy",
                title: "Tawhid al-uluhiyah",
                detail: "(oneness of divinity, or worshipping Allah Alone)",
              },
              {
                tone: "green",
                title: "The meaning of Tawhid al-uluhiyah",
                detail: "(oneness of divinity, or worshipping Allah Alone)",
              },
              {
                tone: "blue",
                title: "The evidences for Tawhid al-uluhiyah",
                detail: "(oneness of divinity, or worshipping Allah Alone)",
              },
              {
                tone: "brown",
                title: "The importance of Tawhid al-uluhiyah",
                detail: "(oneness of divinity, or worshipping Allah Alone)",
              },
              {
                tone: "gold",
                title: "The meaning of the word of Tawhid",
                detail: "“Laa ilaaha illa Allah”",
              },
              {
                tone: "purple",
                title: "The conditions of the word of Tawhid",
                detail: "“Laa ilaaha illa Allah”",
              },
              {
                tone: "crimson",
                title: "A common mistake about Tawhid ar-rububiyah",
                detail: "Rububiyah is not the ultimate aim of the messengers",
              },
            ],
          },
        ],
      },
      {
        id: "meaning",
        title: "The meaning of Tawhid al-uluhiyah",
        icon: "2",
        sections: [
          {
            type: "lessonSheet",
            badge: "Tawhid al-uluhiyah",
            badgeNote: "(oneness of divinity, or worshipping Allah Alone)",
            blocks: [
              {
                kind: "mark",
                text: "The meaning of Tawhid al-uluhiyah (oneness of divinity, or worshipping Allah Alone)",
              },
              {
                lead: "In linguistic terms, ",
                text: "uluhiyah comes from the root aliha, meaning worship. From that stems the [variant] recitation of Ibn Abbas رضي الله عنهما of the verse {and abandon you and your gods [wa yadharaka wa ilaahataka]} [al-A‘raf 7:127]. Ibn Abbas رضي الله عنهما recited the word aalihataka (translated here as “your gods”) as ilaahataka, meaning “your worship”.",
              },
              {
                text: "From the same root comes the divine name Allah, and its root ilaah, which refers to one who is worshipped, as well as the word uluhiyah, which refers to worship.",
              },
              {
                lead: "In Islamic terminology, ",
                text: "uluhiyah means directing to Allah Alone all the acts of worship that His slaves perform.",
              },
              {
                text: "In other words: it means directing and devoting worship only to Allah ﷻ, such as supplication (dua), vows (nadhr), sacrifices, hope, love, fear, trust, reliance, seeking refuge, and seeking help both at times of desperate need and in daily life.",
              },
              {
                text: "Thus Allah Alone is the One to Whom all types of worship should be directed, so the individual should not direct his worship to anyone other than Allah ﷻ, whether it be an angel, a prophet, a wali (“saint”), a shaykh, an idol, a statue or any creature created by Allah ﷻ.",
              },
              {
                parts: [
                  "Tawhid al-uluhiyah is also called ",
                  { em: "Tawhid al-amal" },
                  " (oneness of action, or devoting one’s actions solely to Allah), ",
                  { em: "Tawhid al-qasd" },
                  " (oneness of aims and goals), and ",
                  { em: "Tawhid al-iradah wa’t-talab" },
                  " (oneness of will and purpose), because it is based on having a sincere aim in all that one does, which is to seek the pleasure of Allah ﷻ Alone, with no partner or associate.",
                ],
              },
              {
                kind: "mark",
                text: "Therefore, what is meant by Tawhid al-uluhiyah is:",
              },
              {
                text: "To direct to Allah ﷻ Alone all types of worship, both inward acts of worship such as supplication, seeking (help), fear, love, hope, trust, vows, obedience and so on, and seeking Him and worshipping Him Alone when doing visible acts of worship, such as prayer, giving zakat, fasting, Hajj, upholding ties of kinship, enjoining what is right and forbidding what is wrong, and so on.",
              },
            ],
          },
          {
            type: "bases",
            title: "Therefore, Tawhid al-uluhiyah is based on:",
            items: [
              {
                n: 1,
                tone: "orange",
                text: "Directing one’s intention, aim and goal solely to Allah (this is called ikhlas or sincerity).",
              },
              {
                n: 2,
                tone: "crimson",
                text: "Calling upon Allah Alone and asking of Him Alone.",
              },
              {
                n: 3,
                tone: "teal",
                text: "Loving Allah Alone and taking Him Alone as an ally and close friend.",
              },
            ],
          },
        ],
      },
      {
        id: "evidences",
        title: "The evidences for Tawhid al-uluhiyah",
        icon: "3",
        sections: [
          {
            type: "mark",
            text: "Evidence for Tawhid al-uluhiyah (worshipping Allah Alone)",
          },
          {
            type: "prose",
            tone: "red",
            paras: [
              "There is a great deal of evidence for Tawhid al-uluhiyah (worshipping Allah Alone), including the following:",
            ],
          },
          {
            type: "bands",
            items: [
              {
                n: 1,
                tone: "teal",
                side: "start",
                text: "The verse in which Allah ﷻ says: {And We sent not before you any messenger except that We revealed to him that, “There is no god worthy of worship except Me, so worship Me”} [al-Anbiya 21:25].",
              },
              {
                n: 2,
                tone: "gold",
                side: "start",
                text: "The verse in which Allah ﷻ says: {And We certainly sent into every nation a messenger, [saying], “Worship Allah and avoid Taghut”} [an-Nahl 16:36].",
              },
              {
                n: 3,
                tone: "coral",
                side: "end",
                text: "The verse in which Allah ﷻ says: {And We had certainly sent Noah to his people, and he said, “O my people, worship Allah; you have no god other than Him; then will you not fear Him?”} [al-Mu’minun 23:23].",
              },
              {
                n: 4,
                tone: "teal",
                side: "end",
                text: "The verse in which Allah ﷻ says concerning Hud ﷺ: {And We sent among them a messenger from themselves, [saying], “Worship Allah; you have no god other than Him; then will you not fear Him?”} [al-Mu’minun 23:32].",
              },
              {
                n: 5,
                tone: "yellow",
                side: "end",
                text: "The verse in which Allah ﷻ says: {Allah witnesses that there is no god worthy of worship except Him, and [so do] the angels and those of knowledge - [that He is] maintaining [creation] in justice. There is no god worthy of worship except Him, the Exalted in Might, the Wise} [Aal Imran 3:18].",
              },
              {
                n: 6,
                tone: "ice",
                side: "end",
                text: "The verse in which Allah ﷻ says: {And, [O mankind], do not make [as equal] with Allah another god, lest you be thrown into Hell, blamed and banished} [al-Isra 17:39].",
              },
              {
                n: 7,
                tone: "magenta",
                side: "end",
                text: "The verse in which Allah ﷻ says: {And do not invoke with Allah another god. There is no god worthy of worship except Him. Everything will be destroyed except His Face. His is the judgement, and to Him you will be returned} [al-Qasas 28:88].",
              },
              {
                n: 8,
                tone: "gold",
                side: "end",
                text: "The verse in which Allah ﷻ says: {And they were not commanded except to worship one God; there is no god worthy of worship except Him. Exalted is He above whatever they associate with Him} [at-Tawbah 9:31].",
              },
              {
                n: 9,
                tone: "rose",
                side: "start",
                text: "The verses in which Allah ﷻ says: {Say, “Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds. No partner has He. And this I have been commanded, and I am the first [among you] of the Muslims”} [al-An‘am 6:162-163].",
              },
            ],
          },
          {
            type: "prose",
            paras: [
              "The texts which speak of that are very numerous; in fact, most of the texts of the Quran affirm this important principle. This is the true purpose for which the Quran and all the Books were revealed, and for which Prophet Muhammad ﷺ and all the prophets of Allah ﷻ were sent.",
            ],
          },
          {
            type: "notch",
            paras: [
              "This is the type of Tawhid that the disbelievers failed to achieve, as they associated others with Allah and refused to believe in this type. Allah ﷻ says, speaking of their objection to Tawhid al-uluhiyah and the command to worship Him Alone: {[The disbelievers said:] “Has he made the gods [only] one God? Indeed, this is a curious thing”} [Saad 38:5].",
              "{Indeed they, when it was said to them, “There is no god worthy of worship but Allah” were arrogant, And were saying, “Are we to leave our gods for a mad poet?”} [as-Saffat 37:35-36].",
            ],
          },
        ],
      },
      {
        id: "importance",
        title: "The importance of Tawhid al-uluhiyah",
        icon: "4",
        sections: [
          {
            type: "reasons",
            title: "The importance of Tawhid al-uluhiyah or worshipping Allah Alone:",
            lead: "The importance of worshipping Allah Alone is clear for the following reasons:",
            items: [
              {
                n: 1,
                tone: "gold",
                paras: [
                  "It is the purpose for which the jinn and humans were created, as Allah ﷻ says: {And I did not create the jinn and mankind except to worship Me} [adh-Dhariyat 51:56].",
                ],
              },
              {
                n: 2,
                tone: "orange",
                paras: [
                  "It is the purpose for which the messengers were sent, as Allah ﷻ says: {And We sent not before you any messenger except that We revealed to him that, “There is no god worthy of worship except Me, so worship Me”} [al-Anbiya 21:25] {And We certainly sent into every nation a messenger, [saying], “Worship Allah and avoid Taghut”} [an-Nahl 16:36].",
                ],
              },
              {
                n: 3,
                tone: "crimson",
                paras: [
                  "It is the purpose for which the Books were revealed. Allah ﷻ says: {Alif, Lam, Ra. [This is] a Book whose verses are perfected and then presented in detail from [one who is] Wise and Acquainted [Through a messenger, saying], “Do not worship except Allah. Indeed, I am to you from Him a warner and a bringer of good tidings”} [Hud 11:1-2].",
                ],
              },
              {
                n: 4,
                tone: "teal",
                paras: [
                  "No one can enter the religion of Islam except by affirming it, as the Messenger of Allah ﷺ said: «I have been commanded to fight the people until they say Laa ilaaha illa Allah. Whoever says Laa ilaaha illa Allah has protected himself and his wealth from me, except in cases dictated by Islamic law, and his reckoning will be with Allah.» Narrated by al-Bukhari and Muslim.",
                  "Maymun ibn Siyah asked Anas ibn Malik رضي الله عنه: O Abu Hamza, what makes a person’s blood and wealth sacred? He said: Whoever bears witness that there is no god worthy of worship except Allah, faces our qiblah in prayer, prays as we pray, and eats the meat slaughtered by us is a Muslim, with the same rights and duties as any other Muslim. Narrated by al-Bukhari.",
                ],
              },
              {
                n: 5,
                tone: "green",
                paras: [
                  "It is the foremost message to be conveyed when calling people to Allah.",
                  "Allah ﷻ says, telling us how His Prophet Yusuf ﷺ began calling people: {O [my] two companions of prison, are separate lords better or Allah, the One, the Prevailing. You worship not besides Him except [mere] names you have named them, you and your fathers, for which Allah has sent down no authority. Legislation is not but for Allah. He has commanded that you worship not except Him. That is the correct religion, but most of the people do not know} [Yusuf 12:39-40].",
                  "The Messenger of Allah ﷺ said to Muadh ibn Jabal رضي الله عنه: «You are going to some of the People of the Book, so let the first thing you call them to be the affirmation of Allah’s oneness (Tawhid).» Agreed upon.",
                ],
              },
              {
                n: 6,
                tone: "teal",
                paras: [
                  "It is the first duty that the accountable person must learn, as Allah ﷻ says: {So know, [O Muhammad], that there is no god worthy of worship except Allah and ask forgiveness for your sin} [Muhammad 47:19].",
                ],
              },
              {
                n: 7,
                tone: "orange",
                paras: [
                  "It is what Allah ﷻ enjoined upon His messengers ﷺ. Allah ﷻ says: {He has ordained for you of religion what He enjoined upon Noah and that which We have revealed to you, [O Muhammad], and what We enjoined upon Abraham and Moses and Jesus - to establish the religion and not be divided therein. Difficult for those who associate others with Allah is that to which you invite them. Allah chooses for Himself whom He wills and guides to Himself whoever turns back [to Him]} [ash-Shura 42:13].",
                ],
              },
              {
                n: 8,
                tone: "green",
                paras: [
                  "A person’s salvation in the Hereafter, meaning his admittance to Paradise and being forbidden to the Fire, can only be attained by means of this, as the Messenger of Allah ﷺ said: «Whoever bears witness that there is no god worthy of worship except Allah Alone, with no partner or associate, and that Muhammad is His slave and His Messenger, and that Isa is the slave of Allah and His messenger, and His word that He bestowed upon Maryam, and a soul created by Him, and that Paradise is true and Hell is true, Allah will admit him to Paradise on the basis of his deeds.» Narrated by al-Bukhari and Muslim.",
                  "And the Messenger of Allah ﷺ said: «Allah has prohibited to the Fire whoever says Laa ilaaha illa Allah, seeking thereby the pleasure of Allah.» Narrated by al-Bukhari and Muslim.",
                ],
              },
              {
                n: 9,
                tone: "crimson",
                paras: [
                  "The Prophet’s intercession in the Hereafter can only be attained by means of worshipping Allah Alone (Tawhid al-uluhiyah), as the Messenger of Allah ﷺ said: «The most blessed of the people who will attain my intercession on the Day of Resurrection will be those who say Laa ilaaha illa Allah sincerely from the heart.» Narrated by al-Bukhari.",
                ],
              },
            ],
          },
          {
            type: "scroll",
            paras: [
              "Worshipping Allah Alone (Tawhid al-uluhiyah) is the first and last call of the messengers.",
              "It is the reason why there were disputes between the prophets and their nations, and between the followers of the prophets, those who affirmed the oneness of Allah, and the polytheists and those who followed innovations and myths.",
              "It was in this cause that swords were unsheathed for the sake of Allah in jihad. It is the be-all and end-all of religion; in fact it is the essence of the religion of Islam.",
            ],
          },
          {
            type: "activities",
            title: "Activities",
            items: [
              "Give a definition of Tawhid in linguistic terms and in Islamic terminology, quoting evidence from the Book of Allah ﷻ.",
              "Mention some other names of the branch of knowledge that is called ilm at-Tawhid. Why is it called by these names?",
              "What is Tawhid based on? Quote evidence for Tawhid.",
              "Based on Quranic texts, explain the importance of Tawhid.",
            ],
          },
        ],
      },
      {
        id: "kalimah-meaning",
        title: "The meaning of “Laa ilaaha illa Allah”",
        icon: "5",
        sections: [
          {
            type: "lessonSheet",
            badge: "The meaning of the word of Tawhid",
            badgeNote: "“Laa ilaaha illa Allah”",
            blocks: [
              {
                text: "Laa ilaaha illa Allah is the word of pure Tawhid. It is the greatest obligation that Allah has enjoined upon His slaves, and its relation to faith is like that of the head to the body.",
              },
              {
                text: "There are many texts which speak of its virtue, including the following:",
              },
              {
                text: "The report narrated by al-Bukhari and Muslim from Abdullah ibn Umar رضي الله عنهما, who said:",
              },
              {
                text: "The Messenger of Allah ﷺ said: «Islam is built upon five [pillars]: the testimony that there is no god worthy of worship except Allah and that Muhammad is the Messenger of Allah; establishing regular prayer (salat); paying zakat; Hajj (pilgrimage) and fasting Ramadan.»",
              },
              {
                text: "The Prophet ﷺ said: «The best word that I and the Prophets before me said is: “Laa ilaaha illa Allah wahdahu laa shareeka lah, lahu’l-mulk wa lahu’l-hamd wa huwa ala kulli shay’in qadeer (there is no god worthy of worship except Allah Alone, with no partner or associate. His is the Dominion and to Him be praise, and He is able to do all things).”» Narrated by at-Tirmidhi; classed as hasan by al-Albani.",
              },
              {
                text: "With regard to what is meant by Laa ilaaha illa Allah, it means that none is rightfully worshipped except Allah.",
              },
              {
                text: "This phrase is composed of two main principles, as noted above in the pillars of Tawhid, namely negation and affirmation.",
              },
            ],
          },
          {
            type: "ribbon",
            tone: "green",
            paras: [
              "What is meant by negation is shunning every type of object of worship except Allah ﷻ.",
              "What is meant by affirmation is devoting all types of worship solely to Allah ﷻ Alone, in the manner that He has prescribed on the lips of His messengers عليهم السلام.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "The one who merely affirms that Allah is deserving of worship, without believing firmly that worship of any other objects of worship is false, or regarding those objects of worship as false, has not complied fully with the word of Tawhid which brings salvation on the Day of Resurrection.",
              "Similarly, if someone denies that anything is to be worshipped, and goes no further than that, then this is negation only, and he has not affirmed the oneness of Allah.",
              "Rather both elements, negation and affirmation, are essential.",
            ],
          },
          {
            type: "prose",
            paras: [
              "The one who has any knowledge of the Arabic language will realize that the way in which the word of Tawhid – Laa ilaaha illa Allah – is expressed includes both negation and affirmation, and both of them are required.",
              "This is affirmed in several other places. Allah ﷻ says: {And We certainly sent into every nation a messenger, [saying], “Worship Allah and avoid Taghut”} [an-Nahl 16:36].",
            ],
          },
          {
            type: "bubbles",
            items: [
              {
                tone: "purple",
                text: "The affirmation is seen in the phrase {Worship Allah}.",
              },
              {
                tone: "teal",
                text: "The negation is seen in the phrase {and avoid Taghut}.",
              },
            ],
          },
          {
            type: "prose",
            paras: [
              "This is similar to the verse in which Allah ﷻ says: {Worship Allah and associate nothing with Him} [an-Nisa 4:36]. This is a command to worship Allah and a prohibition on directing worship to anyone or anything other than Him. Thus it combines the negation and the affirmation.",
              "In the verse {That you not worship except Allah} [Hud 11:26], we see the prohibition on worshipping anything or anyone other than Allah, and the command to worship Him Alone, associating nothing with Him.",
              "In the words of Ibrahim ﷺ, {Indeed, I am disassociated from that which you worship, Except for He who created me} [az-Zukhruf 43:26-27], we also see the negation and the affirmation.",
            ],
          },
          {
            type: "ribbon",
            tone: "green",
            label: "Negation and Affirmation",
            paras: [
              "The phrase {I am disassociated from that which you worship} is the negation of worship in general terms.",
              "The phrase {Except for He who created me} is an affirmation of worship for Allah ﷻ Alone.",
            ],
          },
          {
            type: "prose",
            paras: [
              "Thus it is essential for the one who wants to truly believe in the oneness of Allah (Tawhid) to combine both pillars, or essential parts, thereof, namely negation and affirmation.",
              "That is negation of all false objects of worship, and affirmation of worship of the One Who is deserving of worship, who is Allah ﷻ, to the exclusion of all others.",
            ],
          },
        ],
      },
      {
        id: "kalimah-conditions",
        title: "The conditions of “Laa ilaaha illa Allah”",
        icon: "6",
        sections: [
          {
            type: "conditionMap",
            title: "The conditions of the word of Tawhid “Laa ilaaha illa Allah”:",
            items: [
              "Sincerity",
              "Understanding its meaning",
              "Accepting what it implies and requires",
              "Certainty",
              "Submission",
              "Being truthful",
              "Love",
            ],
          },
          {
            type: "mark",
            text: "Conditions of the word of Tawhid, Laa ilaaha illa Allah.",
          },
          {
            type: "prose",
            paras: [
              "It is not sufficient merely to utter the phrase Laa ilaaha illa Allah, paying lip service to it; rather it has conditions that must be fulfilled, which are as follows:",
            ],
          },
          {
            type: "pills",
            items: [
              {
                n: 1,
                tone: "green",
                side: "end",
                paras: [
                  "Sincerity, which means seeking the pleasure of Allah ﷻ by means of this word (kalimah).",
                  "Allah ﷻ says: {And they were not commanded except to worship Allah, [being] sincere to Him in religion, inclining to truth, and to establish prayer and to give zakah. And that is the correct religion} [al-Bayyinah 98:5].",
                ],
              },
              {
                n: 2,
                tone: "crimson",
                side: "start",
                paras: [
                  "Knowing what it means, which is understanding the meaning of this word and what it implies of negation and affirmation. Allah ﷻ says: {So know, [O Muhammad], that there is no god worthy of worship except Allah and ask forgiveness for your sin} [Muhammad 47:19].",
                ],
              },
              {
                n: 3,
                tone: "purple",
                side: "end",
                paras: [
                  "Certainty, so no doubt concerning this word or what it implies should occur to the one who says it.",
                  "That is because Allah ﷻ says: {The believers are only the ones who have believed in Allah and His Messenger and then doubt not} [al-Hujurat 49:15].",
                  "The Prophet ﷺ said: «I bear witness that there is no god worthy of worship except Allah and that I am the Messenger of Allah. No one meets Allah believing in that, not doubting it, but he will enter Paradise.» Narrated by Muslim.",
                ],
              },
              {
                n: 4,
                tone: "orange",
                side: "start",
                paras: [
                  "Accepting what this word implies wholeheartedly and affirming it verbally.",
                  "Allah ﷻ says: {Indeed they, when it was said to them, “There is no god worthy of worship but Allah” were arrogant} [as-Saffat 37:35].",
                ],
              },
              {
                n: 5,
                tone: "purple",
                side: "end",
                paras: [
                  "Complying with what this word indicates, that the individual should do what Allah commands him to do, and refrain from what Allah forbids him to do. Allah ﷻ says: {And whoever submits his face to Allah while he is a doer of good - then he has grasped the most trustworthy handhold. And to Allah will be the outcome of [all] matters} [Luqman 31:22].",
                ],
              },
              {
                n: 6,
                tone: "gold",
                side: "start",
                paras: [
                  "Being truthful (sidq), saying this word sincerely, from the heart.",
                  "Allah ﷻ says: {And of the people are some who say, “We believe in Allah and the Last Day,” but they are not believers. They [think to] deceive Allah and those who believe, but they deceive not except themselves and perceive [it] not} [al-Baqarah 2:8-9].",
                ],
              },
              {
                n: 7,
                tone: "purple",
                side: "end",
                paras: [
                  "Loving the word of Tawhid and what it means, loving those who believe in it, and hating its opposite, namely shirk.",
                  "Allah ﷻ says: {And [yet], among the people are those who take other than Allah as equals [to Him]. They love them as they [should] love Allah} [al-Baqarah 2:165].",
                ],
              },
            ],
          },
          {
            type: "prose",
            paras: [
              "It was said to al-Hasan: Some people say that whoever says Laa ilaaha illa Allah will enter Paradise. He said: Whoever says Laa ilaaha illa Allah and complies with its requirements and fulfils the obligations that result from saying it will enter Paradise.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "Saying Laa ilaaha illa Allah will not benefit the one who says it unless he acts in accordance with it and fulfils its conditions.",
            ],
          },
        ],
      },
      {
        id: "rububiyah-mistake",
        title: "A common mistake about Tawhid ar-rububiyah",
        icon: "7",
        sections: [
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "The one who thinks that Tawhid ar-rububiyah (affirming the oneness of divine Lordship) is the ultimate aim of the message of the messengers is mistaken.",
            ],
          },
          {
            type: "prose",
            paras: [
              "One of the mistaken notions that are widespread among large numbers of Muslims is the belief that Tawhid ar-rububiyah (affirming the oneness of divine Lordship) – which means affirming that Allah Alone is the Creator, Controller, Provider and so on – is the purpose for which the messengers were sent, and that it is what Allah asks of His slaves. But that is not the case. We have noted above that this type of Tawhid was affirmed by the polytheists, but it is not the purpose for which Allah sent the messengers or revealed the Books.",
              "Allah ﷻ said, commanding His Prophet to ask them who grants them provision, controls their affairs and created them: {Say, “Who provides for you from the heaven and the earth? Or who controls hearing and sight and who brings the living out of the dead and brings the dead out of the living and who arranges [every] matter?” They will say, “Allah,” so say, “Then will you not fear Him?”} [Yunus 10:31].",
              "And Allah ﷻ says: {And if you asked them, “Who created the heavens and earth?” they would surely say, “Allah”} [Luqman 31:25].",
              "{Say, “In whose hand is the realm of all things - and He protects while none can protect against Him - if you should know?” They will say, “[All belongs] to Allah.” Say, “Then how are you deluded?”} [al-Mu’minun 23:88-89].",
              "And there are many texts which affirm that.",
            ],
          },
          {
            type: "notch",
            paras: [
              "Thus they affirmed this concept, and had no problem with it, and they had no objection to it.",
              "Rather what they objected to was worshipping Allah ﷻ Alone and devoting all acts of worship to Him Alone. Therefore this is the true Tawhid concerning which the Books were revealed and the prophets ﷺ were sent.",
            ],
          },
          {
            type: "prose",
            paras: [
              "Ibn al-Qayyim said: Hence Laa ilaaha illa Allah is the best of good deeds, and Tawhid al-uluhiyah, which is the word Laa ilaaha illa Allah, is the heart of the matter. As for Tawhid ar-rububiyah (oneness of divine Lordship), which all creatures affirm, it is not sufficient on its own, even though it is essential and it is a proof against the one who denies Tawhid al-uluhiyah (worshipping Allah Alone). End quote.",
              "Ibn al-Qayyim ﷺ also said: The highest level that one should attain with regard to Tawhid ar-rububiyah is that he should not believe in anyone as Lord, Creator and controller except Allah, and that is the truth. But Tawhid ar-rububiyah on its own is not sufficient to attain salvation, and believing in it and attaining a state where you see nothing but Allah is not the ultimate aim and goal of those who believe in the oneness of Allah. Rather the supreme goal, after which there is no other goal, is to be completely focused on worshipping Allah Alone (Tawhid al-uluhiyah). End quote.",
              "Thus we may understand that the shirk of the disbelievers was not because of any belief that there was someone else with Allah in control of the universe in terms of creation, command, giving life, causing death, granting provision or any other aspect of Lordship. Rather their shirk was because they devoted worship to entities other than Allah ﷻ.",
            ],
          },
          {
            type: "prose",
            tone: "red",
            paras: [
              "To help us understand this matter more, and to realize that the main goal is to worship Allah Alone, we may note the following:",
            ],
          },
          {
            type: "bands",
            items: [
              {
                n: 1,
                tone: "rose",
                side: "end",
                text: "We find that the Quranic message focuses on calling people to worship Allah Alone, and this is the main idea behind most of the Quranic texts. This is in contrast to the issue of the oneness of divine Lordship, which is mentioned in the Quran as if it is a given concerning which there is no dispute or argument.",
              },
              {
                n: 2,
                tone: "ice",
                side: "end",
                text: "The fighting that took place between the Prophet ﷺ and the polytheists had nothing to do with the oneness of divine Lordship (Tawhid ar-rububiyah), because they believed in it. Rather it had to do with worshipping Allah Alone (Tawhid al-uluhiyah). Hence the Messenger of Allah ﷺ said: «I have been commanded to fight the people until they say Laa ilaaha illa Allah. Whoever says Laa ilaaha illa Allah has protected his life and his wealth from me, except in cases dictated by Islamic law, and his reckoning will be with Allah.» Narrated by al-Bukhari and Muslim.",
              },
            ],
          },
          {
            type: "ask",
            paras: [
              "If someone were to ask: But don’t we worship Allah ﷻ Alone and worship none besides Allah? So what is the problem?",
              "The answer is: This is true, and many Muslims devote their worship to Allah ﷻ Alone, and their aim and goal is to please Him Alone, in addition to their affirmation that He Alone is the Creator, the Provider, the One Who gives life and causes death, and so on. But they fall into some practices of shirk, such as offering sacrifices to someone other than Allah, making vows to someone other than Allah, swearing oaths by someone or something other than Allah, travelling for the purpose of visiting mosques where the awliya (saints) are buried, addressing supplications (dua) and requests for help to them, and building mosques over the graves of the righteous. These, unfortunately, are manifestations of shirk that are found in many Muslim lands, which we will discuss in detail below.",
            ],
          },
          {
            type: "activities",
            title: "Activities",
            items: [
              "What is meant by the word of Tawhid (kalimat at-Tawhid), and what is its virtue? Is it sufficient for one to enter Islam?",
              "What are the pillars or essential parts of the word of Tawhid? Explain what you say, quoting from texts of the Quran.",
              "What is the mistake that people make with regard to the concept of rububiyah (divine Lordship) and the concept of uluhiyah (worshipping Allah Alone)? How would you respond to that?",
              "What is the type of Tawhid concerning which the disbelievers agreed with the believers? What is the type of Tawhid that they objected to and emphatically rejected?",
              "How can you prove that worshipping Allah Alone is the ultimate purpose of creation?",
              "What are the manifestations and practices of shirk that are found nowadays in Muslim lands?",
            ],
          },
          {
            type: "trueFalse",
            n: 7,
            prompt:
              "Put a checkmark (✓) next to the correct sentences and a cross mark (X) next to the incorrect sentences in the following list:",
            items: [
              {
                letter: "a",
                text: "Tawhid al-uluhiyah means devoting to Allah Alone that which is His exclusive right, such as supplication, vows and sacrifices.",
              },
              {
                letter: "b",
                text: "The evidence for devoting worship to Allah Alone includes the verse in which Allah ﷻ says: {And We certainly sent into every nation a messenger, [saying], “Worship Allah and avoid Taghut”} [an-Nahl 16:36].",
              },
              {
                letter: "c",
                text: "The purpose behind the creation of the jinn and humankind is that they should affirm the oneness of divine Lordship (Tawhid ar-rububiyah).",
              },
              {
                letter: "d",
                text: "The first obligation of the accountable person is to learn that worship should be devoted to Allah Alone (Tawhid al-uluhiyah).",
              },
              {
                letter: "e",
                text: "The dispute between the Prophet ﷺ and the polytheist Arabs of the Jahiliyyah had to do with affirming the oneness of divine Lordship (Tawhid ar-rububiyah).",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "unit-2",
    title: "Unit 2 — Worship and its pillars",
    titleAr: "العبادة وأركانها",
    lessons: [
      {
        id: "worship-map",
        title: "In this unit we will study",
        icon: "8",
        sections: [
          {
            type: "chapterPlate",
            n: "2",
            title: "Worship (ibadah)",
          },
          {
            type: "studyIndex",
            label: "In this unit we will study",
            items: [
              { title: "Worship (ibadah)", tone: "crimson" },
              { title: "Types of worship", tone: "blue" },
              { title: "Conditions of worship", tone: "gold" },
            ],
          },
        ],
      },
      {
        id: "worship-pillars",
        title: "Worship (ibadah)",
        icon: "9",
        sections: [
          {
            type: "lessonSheet",
            badge: "Worship (ibadah)",
            blocks: [
              { kind: "mark", text: "Definition of ibadah (worship):" },
              {
                lead: "In linguistic terms, ",
                text: "the Arabic word ibadah refers to obeying with complete submission and humility.",
              },
              {
                lead: "In Islamic terminology, ",
                text: "ibadah refers to submission and humbling oneself before Allah ﷻ for the purpose of drawing closer to Him in the ways that He has prescribed, accompanied with love and veneration.",
              },
              {
                text: "Or, as it was defined by Ibn Taymiyyah رحمه الله, ibadah is “a concise and comprehensive term that includes everything that Allah loves and is pleased with of words and deeds, both hidden and visible.”",
              },
              {
                text: "It is the ultimate purpose of creation, and it is the noble and high rank that is attained by the elite of creation, hence Allah ﷻ has enjoined it (ibadah) in more than one place in His holy Book.",
              },
              {
                text: "Allah ﷻ says: {And I did not create the jinn and mankind except to worship Me} [adh-Dhariyat 51:56].",
              },
              {
                text: "{And We certainly sent into every nation a messenger, [saying], “Worship Allah and avoid Taghut”} [an-Nahl 16:36].",
              },
              {
                text: "{And We sent not before you any messenger except that We revealed to him that, “There is no god worthy of worship except Me, so worship Me”} [al-Anbiya 21:25].",
              },
            ],
          },
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "It is important to understand that the way in which the verse {And worship your Lord until there comes to you the certainty (yaqeen)} [al-Hijr 15:99] is interpreted by some heretics who claim to be Sufis – that what is meant by “certainty (yaqeen)” is attaining a high level of knowledge about Allah ﷻ, and that this verse means that when someone attains such knowledge of Allah, a state that is known as certainty (yaqeen), acts of worship and obligatory duties are waived in his case, because attaining that level of certainty (yaqeen) is the ultimate purpose of worship (ibadah) – is wrong.",
              "Ash-Shinqeti said: Interpreting the verse in this manner is tantamount to disbelief in Allah and is heresy that puts one beyond the bounds of Islam, according to scholarly consensus. This type of interpretation of the verse is false; rather it is toying with the text. End quote.",
              "The Prophet ﷺ, who is the leader of mankind and the leader of the devoted worshippers, persisted in worship until the last moment of his life. If religious duties are waived when one attains a certain rank, then the Prophet ﷺ would be the most entitled of all people to that!",
            ],
          },
          {
            type: "prose",
            paras: [
              "Allah ﷻ says: {Indeed this, your religion, is one religion, and I am your Lord, so worship Me} [al-Anbiya 21:92].",
              "Allah ﷻ commanded His Prophet ﷺ to continue worshipping Him until he died, as He said: {And worship your Lord until there comes to you the certainty (death)} [al-Hijr 15:99].",
              "Allah warns against being too arrogant to worship Him, as He says: {And your Lord says, “Call upon Me; I will respond to you.” Indeed, those who disdain My worship will enter Hell [rendered] contemptible} [Ghafir 40:60].",
              "Worship is the characteristic practice of the noble angels. Allah ﷻ says: {Indeed, those who are near your Lord are not prevented by arrogance from His worship, and they exalt Him, and to Him they prostrate} [al-A‘raf 7:206].",
              "Allah ﷻ describes the elite of His creation as His servants or slaves (ibad – which comes from the same root as ibadah), as He ﷻ says: {A spring of which the [righteous] servants of Allah will drink; they will make it gush forth in force [and abundance]} [al-Insan 76:6].",
              "{And the servants of the Most Merciful are those who walk upon the earth easily} [al-Furqan 25:63].",
              "And Allah ﷻ says concerning the Messiah, whom the Christians regard as divine: {Jesus was not but a servant upon whom We bestowed favor} [az-Zukhruf 43:59].",
              "This is how our Prophet Muhammad ﷺ was described in the most sublime of situations. Allah ﷻ says: {Exalted is He who took His Servant by night from al-Masjid al-Haram to al-Masjid al-Aqsa} [al-Isra 17:1].",
              "And Allah ﷻ says: {[All] praise is [due] to Allah, who has sent down upon His Servant the Book and has not made therein any deviance} [al-Kahf 18:1].",
            ],
          },
        ],
      },
      {
        id: "worship-types",
        title: "Types of worship",
        icon: "10",
        sections: [
          { type: "mark", text: "Types of worship (ibadah):" },
          {
            type: "prose",
            paras: ["Worship of Allah ﷻ may be divided into two types:"],
          },
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "The first type is universal submission and servitude (ibadah kawniyyah). This is submission to the universal decree of Allah ﷻ, and this includes all of creation; no one is exempt from it. Allah ﷻ says: {There is no one in the heavens and earth but that he comes to the Most Merciful as a servant} [Maryam 19:93]. This includes both believers and disbelievers.",
            ],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: [
              "The second type is submission and servitude in a religious sense (ibadah shar‘iyah), which is submission to the command of Allah ﷻ as mentioned in the religious texts. This applies only to those who obey Allah and follow what the messengers brought, as is mentioned in the verse: {And the servants of the Most Merciful are those who walk upon the earth easily} [al-Furqan 25:63].",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "The first category is not something praiseworthy, because it is not done by a person’s action or choice.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "The second category is something praiseworthy, because it is done by a person’s choice and action.",
            ],
          },
        ],
      },
      {
        id: "worship-essentials",
        title: "Pillars of worship",
        icon: "11",
        sections: [
          { type: "mark", text: "The pillars or essential parts of worship:" },
          {
            type: "prose",
            paras: ["Worship has two pillars or essential parts:"],
          },
          {
            type: "ribbon",
            tone: "sky",
            label: "The first pillar is:",
            paras: ["Perfect submission and humility before Allah ﷻ."],
          },
          {
            type: "prose",
            paras: [
              "What is meant is that the individual humbles himself before Allah ﷻ, submits to Him and shows humility before Him.",
            ],
          },
          {
            type: "reasons",
            title: "There are four categories of humility before Allah, as stated by Ibn al-Qayyim:",
            items: [
              {
                n: 1,
                tone: "green",
                paras: [
                  "The first is common to all people; it is humility based on need for Allah. All the inhabitants of the heavens and the earth need Him, and He is the only One Who has no need of them. All the inhabitants of the heavens and the earth ask of Him, and He does not ask of anyone.",
                ],
              },
              {
                n: 2,
                tone: "orange",
                paras: [
                  "The second is the humility of obedience and servitude, which is humility by choice. This is only for those who obey Allah, and it is the essence of servitude (ubudiyah).",
                ],
              },
              {
                n: 3,
                tone: "teal",
                paras: [
                  "The third is humility based on love. The more a person loves Him, the more he shows humility towards Him.",
                ],
              },
              {
                n: 4,
                tone: "gold",
                paras: ["The fourth is the humility that results from sin and transgression."],
              },
            ],
          },
          {
            type: "prose",
            paras: [
              "If someone attains all of these four categories, then his humility and submission to Allah will be more perfect and complete. That is when he submits to Him out of fear, awe, love, longing, obedience and need. End quote.",
            ],
          },
          {
            type: "ribbon",
            tone: "yellow",
            label: "The second pillar is:",
            paras: [
              "perfect love.",
              "Ibn al-Qayyim said: Worship (ibadah) is the highest level of love. In Arabic, it is said abbadahu al-hubb (lit. “love has enslaved him”) when love has full control over a person. End quote.",
              "Shaykh al-Islam Ibn Taymiyyah said: Worship (ibadah) combines the utmost love and the utmost humility. So the devoted worshipper is loving and obedient.",
            ],
          },
          {
            type: "prose",
            paras: [
              "The evidence for that is the verse in which Allah ﷻ says: {Say, [O Muhammad], “If you should love Allah, then follow me, [so] Allah will love you and forgive you your sins. And Allah is Forgiving and Merciful”} [Aal Imran 3:31]. Thus Allah ﷻ has made following His Messenger ﷺ a sign of the sincerity of a person’s love for Him. This indicates that love requires following the beloved.",
              "If there is no following of the beloved and no obedience, then the one who claims to love is lying.",
            ],
          },
          {
            type: "prose",
            tone: "red",
            paras: [
              "Thus servitude to Allah rests on these two pillars: utmost love and utmost humility.",
              "And their foundation is:",
            ],
          },
          {
            type: "pills",
            items: [
              {
                n: 1,
                tone: "orange",
                side: "end",
                paras: [
                  "Realizing the blessings and favours that Allah ﷻ bestows on His slave, for this will generate love for Allah ﷻ.",
                ],
              },
              {
                n: 2,
                tone: "blue",
                side: "start",
                paras: [
                  "Realizing one’s own faults and many sins and shortcomings. This will generate a sense of utmost humility before Allah ﷻ.",
                ],
              },
            ],
          },
          {
            type: "prose",
            paras: [
              "If a person bears these two things in mind in his journey to Allah ﷻ, his enemy will never gain the upper hand over him, except when he slips and is unaware, and even then, Allah ﷻ will quickly save him and bestow His mercy upon him.",
              "The evidence for that is the verse in which Allah ﷻ says: {So We responded to him, and We gave to him John, and amended for him his wife. Indeed, they used to hasten to good deeds and supplicate Us in hope and fear} [al-Anbiya 21:90].",
              "Thus love creates motive, and veneration of Allah creates submission, humility and fear of Him.",
            ],
          },
        ],
      },
      {
        id: "worship-conditions",
        title: "Conditions of worship",
        icon: "12",
        sections: [
          { type: "mark", text: "Conditions of worship:" },
          {
            type: "prose",
            paras: ["There are two conditions of worship, without which it is not valid:"],
          },
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "The first is knowing the One Whom you worship, namely Allah ﷻ. You cannot develop proper humility and submission to the One Whom you worship except by knowing Him ﷻ, and learning what He possesses of names and attributes, and what is meant by His divinity (and worshipping Him Alone) and His Lordship.",
            ],
          },
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "The second is knowing His religion, because it is not possible to worship Allah except by complying with the commands of the One Whom you are worshipping and heeding His prohibitions, and His commands and prohibitions are His religion. So it is essential to learn about His religion first, so that you can worship Allah in the correct manner, otherwise you may fall into error and innovation.",
            ],
          },
          {
            type: "worshipWeb",
            core: "Worship (ibadah)",
            groups: [
              {
                tone: "purple",
                title: "Types of worship",
                items: ["universal (kawniyyah)", "Religious (shar‘iyah)"],
              },
              {
                tone: "green",
                title: "Conditions of worship",
                items: ["Knowing the One Whom you worship", "Knowing His religion"],
              },
              {
                tone: "gold",
                title: "Pillars or essential parts of worship (ibadah)",
                items: ["Utmost love", "Utmost submission"],
              },
            ],
          },
          {
            type: "mark",
            text: "There are two conditions for worship to be accepted:",
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: ["The first: sincerely devoting worship to Allah ﷻ Alone."],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: ["The second: following the Prophet ﷺ."],
          },
          {
            type: "prose",
            paras: [
              "The evidence for that is the verse in which Allah ﷻ says: {So whoever would hope for the meeting with his Lord - let him do righteous work and not associate in the worship of his Lord anyone} [al-Kahf 18:110].",
              "Sincere devotion means doing an action for the sake of Allah Alone, and the righteous deed is that which is done in accordance with the teachings of the Prophet ﷺ.",
              "Al-Fudayl ibn Iyad رحمه الله said, concerning the verse {that He might test you as to which of you is best in deed} [Hud 11:7]: “[That is,] the most sincere and the most correct. They said: O Abu Ali, what is the most sincere and the most correct? He said: If the deed is sincere but not correct, it will not be accepted, and if it is correct but not sincere, it will not be accepted, unless it is both sincere and correct. That which is sincere is that which is for Allah Alone, and that which is correct is that which is in accordance with the Sunnah of the Messenger of Allah ﷺ.”",
            ],
          },
          {
            type: "activities",
            title: "Activities",
            items: [
              "Define worship (ibadah) and quote some verses from the Quran in which Allah ﷻ enjoins it.",
              "What is the attitude of the Sufis regarding the verse {And worship your Lord until there comes to you the certainty} [al-Hijr 15:99]? How would you respond to them?",
              "What are the categories of worship (ibadah)? In which of the two categories does the servitude (ubudiyah) of the prophets, that of Abu Jahl, and that of the Shaytan come?",
              "Mention the pillars or essential parts of servitude (ubudiyah) and explain them. How can worship (ibadah) be acceptable and valid? Quote evidence for what you say.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "unit-3",
    title: "Unit 3 — Tawhid al-Asma wa’s-Sifat",
    titleAr: "توحيد الأسماء والصفات",
    lessons: [
      {
        id: "asma-map",
        title: "In this unit we will study",
        icon: "13",
        sections: [
          {
            type: "chapterPlate",
            n: "3",
            title: "Oneness of the divine names and attributes",
            subtitle: "(Tawhid al-asma wa’s-sifat)",
          },
          {
            type: "studyIndex",
            label: "In this unit we will study",
            items: [
              {
                title: "Oneness of the divine names and attributes (Tawhid al-asma wa’s-sifat)",
                tone: "gold",
              },
              {
                title: "Ways in which the divine attributes are misinterpreted and distorted",
                detail: "(denying the attributes, likening Allah to His creation, discussing how His attributes are)",
                tone: "crimson",
              },
              {
                title: "Evidence to prove the Oneness of the divine names and attributes (Tawhid al-asma wa’s-sifat)",
                tone: "gold",
              },
            ],
          },
        ],
      },
      {
        id: "asma-overview",
        title: "Oneness of the divine names and attributes",
        icon: "14",
        sections: [
          {
            type: "lessonSheet",
            badge: "Oneness of the divine names and attributes",
            badgeNote: "(Tawhid al-asma wa’s-sifat)",
            blocks: [
              {
                kind: "mark",
                text: "Meaning of the Oneness of the divine names and attributes (Tawhid al-asma wa’s-sifat):",
              },
              {
                text: "What is meant is to believe in the names and attributes of Allah ﷻ that are mentioned in His Book and in the Sunnah of His Messenger ﷺ, believing in their meanings and rulings in a manner that is appropriate to the majesty of Allah ﷻ, without misinterpreting or distorting them, denying them, discussing how they are or likening them to the attributes of His creation.",
              },
              {
                parts: [
                  "This is the definition of the divine names and attributes given by Ahl as-Sunnah wa’l-Jama‘ah. ",
                  { em: "The way in which they discuss this matter is as follows:" },
                ],
              },
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "1. With regard to affirmation:",
              "They affirm that which Allah affirmed for Himself in His Book or on the lips of His Messenger ﷺ, without misinterpreting or distorting, denying, discussing how or likening Him to His creation.",
            ],
          },
          {
            type: "ribbon",
            tone: "gold",
            paras: [
              "2. With regard to negation:",
              "They negate that which Allah negated for Himself in His Book or on the lips of His Messenger ﷺ, whilst believing and affirming the perfect quality that is opposite to that which Allah negated for Himself. This will be explained below.",
            ],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: [
              "3. That concerning which there is neither negation nor affirmation:",
              "This refers to matters concerning which the scholars differed, such as whether Allah has a physical body, whether He occupies space, whether He has a direction, and so on.",
              "Their way of addressing such matters is as follows:",
            ],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: [
              "They refrain from using these terms, because there is nothing in the Quran or Sunnah to indicate whether they are to be negated or affirmed.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "With regard to what such terms mean, they examine the matter further. If what is meant by it is false and incorrect, and Allah is far above that, then they reject it. If what is meant is true, and is not unbefitting with regard to Allah, then they accept it. This will be explained below.",
            ],
          },
          {
            type: "prose",
            paras: [
              "This is what is required with regard to this issue, because discussing in detail what must be, what is possible and what is not possible with regard to Allah ﷻ is something that cannot be known except by referring to the Quran and Sunnah. Whatever is in accordance with them is to be accepted, and whatever is contrary to them is to be rejected.",
              "The basic principle of Ahl as-Sunnah wa’l-Jama‘ah with regard to the topic of the divine names and attributes is the verse in which Allah ﷻ says: {There is nothing like unto Him, and He is the Hearing, the Seeing} [ash-Shura 42:11].",
              "In this verse, there is negation of any resemblance between the Creator and the created being in every aspect, yet it also affirms the divine attributes of hearing and seeing. This indicates that what is affirmed of Allah’s hearing and seeing is not like what is affirmed for created beings of these two attributes.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "This verse represents the principle followed by Ahl as-Sunnah wa’l-Jama‘ah, which is to deny that the attributes of Allah ﷻ could be likened to those of created beings, whilst affirming the divine attributes in a manner that is befitting to Allah’s majesty.",
            ],
          },
          {
            type: "prose",
            paras: [
              "Allah ﷻ says: {Certainly has Allah heard the speech of the one who argues with you, [O Muhammad], concerning her husband and directs her complaint to Allah. And Allah hears your dialogue; indeed, [O Muhammad], Allah is Hearing and Seeing} [al-Mujadilah 58:1].",
              "In Sahih al-Bukhari it is narrated in a mu‘allaq report that Aisha رضي الله عنها said: Praise be to Allah Whose hearing encompasses all sounds. The woman who argued came to the Prophet ﷺ to speak to him, whilst I was in some corner of the house and could not hear. Then Allah ﷻ revealed the words: {Certainly has Allah heard the speech of the one who argues with you, [O Muhammad], concerning her husband …} [al-Mujadilah 58:1].",
              "Other evidence that the attributes of Allah ﷻ cannot be likened or compared to those of His creation is seen in the verse: {So do not assert similarities to Allah} [an-Nahl 16:74].",
              "At-Tabari said: So do not compare Allah to anything, and do not liken Him to what you think is similar, for there is nothing like Him or similar to Him.",
              "What is said about His hearing and seeing may also be said about other divine attributes.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "It is important to understand that every attribute that is affirmed for Allah ﷻ is a perfect attribute for which He is to be praised; there is no shortcoming whatsoever in those attributes. All the attributes of Allah ﷻ are to be affirmed in the most perfect way.",
              "Everything that Allah negates for Himself is an imperfect attribute and is contrary to His inevitable perfection. All attributes of imperfection are impossible in the case of Allah ﷻ, because He must inevitably be perfect.",
            ],
          },
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "There is a principle which says that whenever Allah negates something for Himself, what is meant is that this attribute should be negated and the opposite attribute must be affirmed in a perfect sense.",
              "For example, Allah negates for Himself injustice. What is meant is that Allah cannot be unjust, and at the same time it means that the opposite, which is justice, must be affirmed in a perfect sense.",
              "Another example is: Allah ﷻ negates for Himself weariness, which is fatigue. What is meant is that Allah cannot be affected by weariness, and at the same time it means that the opposite, which is strength, must be affirmed in a perfect sense.",
              "Sleep is also negated, because the perfect nature of His being the Sustainer of all existence is affirmed. And the same applies to everything that Allah has negated for Himself. And Allah knows best.",
            ],
          },
        ],
      },
      {
        id: "asma-categories",
        title: "Without distorting, denying, discussing how or likening",
        icon: "15",
        sections: [
          {
            type: "mark",
            text: "We often hear the words “without distorting, denying, discussing how or likening.” What does that mean?",
          },
          {
            type: "prose",
            tone: "red",
            paras: ["The answer is:"],
          },
          {
            type: "ribbon",
            tone: "green",
            paras: [
              "Distorting means altering either the wording or the meaning of the text. This is of three types:",
            ],
          },
          {
            type: "reasons",
            items: [
              {
                n: 1,
                tone: "green",
                paras: [
                  "The first type is distortion of the pronunciation in such a way that it alters the meaning, such as when some of them distort the words {wa kallama Allahu Moosaa takleeman (And Allah spoke to Moses with [direct] speech)} [an-Nisa 4:164], reading the phrase as “wa kallama Allaha Musa takleeman”, which distorts the meaning and suggests that the one who spoke was Musa ﷺ.",
                ],
              },
              {
                n: 2,
                tone: "crimson",
                paras: [
                  "The second type is distortion of the pronunciation without altering the meaning, such as changing {Al-hamdu Lillaahi Rabb il-‘aalameen} to “Alhamda Lillahi Rabb al-Aalamin.” This usually stems from not knowing how to pronounce it correctly, because the one who does that usually has no ulterior motive.",
                ],
              },
              {
                n: 3,
                tone: "gold",
                paras: [
                  "The third type is distortion of the meaning, which means interpreting a word in a way other than the apparent meaning without evidence, such as interpreting the two hands that are attributed to Allah ﷻ as referring to strength and blessing, and the like, as some misinterpret the verse in which Allah ﷻ says: {Rather, both His hands are extended} [al-Ma‘idah 5:64].",
                ],
              },
            ],
          },
          {
            type: "prose",
            tone: "red",
            paras: [
              "Denying: this means denying the names and attributes that must be attributed to Allah ﷻ, or denying some of them. It is of two types:",
            ],
          },
          {
            type: "reasons",
            items: [
              {
                n: 1,
                tone: "orange",
                paras: [
                  "1. Complete denial",
                  "such as the denial of the Jahamis, who denied the divine attributes, and the extremists among them also denied the divine names.",
                ],
              },
              {
                n: 2,
                tone: "orange",
                paras: [
                  "2. Partial denial",
                  "such as the denial of the Ash‘aris who deny some of the divine attributes and not others.",
                ],
              },
            ],
          },
          {
            type: "mark",
            text: "The difference between distortion and denial:",
          },
          {
            type: "prose",
            paras: [
              "Distortion is a rejection of the correct meaning as indicated by the texts, and replacing it with another, incorrect meaning.",
              "Denial, on the other hand, is a rejection of the correct meaning, without replacing it with any other meaning.",
            ],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: [
              "The first one of this ummah who is known for denying the divine attributes is al-Ja‘d ibn Dirham.",
            ],
          },
          {
            type: "ribbon",
            tone: "yellow",
            paras: [
              "Discussing how: This refers to speaking of how an attribute is, such as if someone says: The Hand of Allah is like this… Or: His descent to the lowest heaven is like this…",
              "Likening (tamtheel): this means affirming that one thing is like another.",
              "A similar concept is tashbeeh, which means affirming that one thing is similar to another.",
            ],
          },
          {
            type: "prose",
            paras: [
              "Tamtheel implies that one thing is like another in every respect.",
              "Tashbeeh means that two things are similar and are the same in most attributes. These two terms may be used interchangeably.",
            ],
          },
          {
            type: "mark",
            text: "The difference between likening (tamtheel or tashbeeh) and discussing how is twofold:",
          },
          {
            type: "reasons",
            items: [
              {
                n: 1,
                tone: "orange",
                paras: [
                  "The first difference is that discussing how means speaking about how a thing is, either in general terms (not comparing it to anything else) or in specific terms, by comparing it to something else.",
                  "As for likening (tamtheel or tashbeeh), it means speaking about attributes in specific terms by likening it or comparing it to something else.",
                  "Based on that, discussing how is more general than likening or comparing.",
                ],
              },
              {
                n: 2,
                tone: "orange",
                paras: [
                  "The second difference is that discussing how is only used when discussing the divine attributes, whereas likening and comparing may be used when discussing estimates, attributes and essence.",
                ],
              },
            ],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: [
              "Moreover, the likening (tashbeeh) that was the cause of many people being misled is of two types:",
            ],
          },
          {
            type: "ribbon",
            tone: "gold",
            paras: ["The first type is likening the created being to the Creator."],
          },
          {
            type: "ribbon",
            tone: "gold",
            paras: ["The second type is likening the Creator to the created being."],
          },
          {
            type: "prose",
            paras: [
              "As for likening the created being to the Creator, what it means is attributing something to the created being that is unique to the Creator, whether it comes under the heading of actions, rights or attributes. This takes three forms:",
            ],
          },
          {
            type: "reasons",
            items: [
              {
                n: 1,
                tone: "crimson",
                paras: [
                  "1. That which is done by the one who associates others with Allah in His Lordship, and claims that there is another creator alongside Allah.",
                ],
              },
              {
                n: 2,
                tone: "orange",
                paras: [
                  "2. That which is done by the polytheists with their idols, as they claim that they have a right to be worshipped, so they worship them alongside Allah ﷻ.",
                ],
              },
              {
                n: 3,
                tone: "teal",
                paras: [
                  "3. That which is done by those who go to extremes in praising the Prophet ﷺ or anyone else, such as what al-Busayri said [in al-Burdah]: “Part of your generous gifts is this world and its counterpart [the Hereafter], and part of your knowledge is knowledge of al-Lawh al-Mahfuz and what the Pen wrote.”",
                ],
              },
            ],
          },
          {
            type: "prose",
            paras: [
              "With regard to likening the Creator to the created being, what it means is affirming for Allah ﷻ, with regard to His Essence and unique attributes, what is affirmed for the created being, such as saying: The two Hands of Allah are like the two hands of created beings, and His rising over His Throne is like their sitting, and so on.",
            ],
          },
          {
            type: "ribbon",
            tone: "crimson",
            paras: [
              "It was said that the first one who promoted this type of likening was Hisham ibn al-Hakam ar-Rafidi. And Allah knows best.",
            ],
          },
        ],
      },
      {
        id: "asma-transgression",
        title: "Who were the Jahamis and the Mutazila?",
        icon: "16",
        sections: [
          {
            type: "mark",
            text: "Who were the Jahamis?",
          },
          {
            type: "prose",
            paras: [
              "The Jahamis were one of the groups of Islamic philosophers who claimed to be Muslims, but they held wrong views about belief (Aqeedah) with regard to the concept of faith, and with regard to the attributes and names of Allah ﷻ. This group is named after its founder, al-Jahm ibn Safwan al-Khurasani.",
              "al-Jahm ibn Safwan led many people astray; he was followed in his views by a man called Wasil ibn Ataa, and another man called Amr ibn Ubayd. The views of the Mutazila are ascribed to them.",
              "The Jahamis are the ones who said that man has no power at all; rather he is like an inanimate object. They also said that Paradise and Hell will cease to exist after their people enter them, so that there will be nothing in existence except Allah ﷻ, and that faith means acknowledging Allah only, and disbelief means ignorance of Him only. Thus they went against the texts of the Quran and Sunnah.",
            ],
          },
          {
            type: "mark",
            text: "Al-Ja‘d ibn Dirham",
          },
          {
            type: "prose",
            paras: [
              "Al-Ja‘d ibn Dirham was the shaykh of al-Jahm ibn Safwan. He was an innovator who went astray; he claimed that Allah did not take Ibrahim as a khaleel (close friend), and that He did not speak to Musa. He was the first one to introduce the view that the Quran is created, and to deny the attributes of Allah.",
              "It is narrated that Khalid ibn Abdillah al-Qasri addressed the people on the Day of Sacrifice (al-Adha) in Wasit, Iraq, and said: O people, offer your sacrifices; may Allah accept your sacrifices. I am going to sacrifice (execute) al-Ja‘d ibn Dirham, because he claimed that Allah did not take Ibrahim as a khaleel (close friend), and that He did not speak to Musa. Then he came down and executed him. This is a well-known story.",
            ],
          },
          {
            type: "ribbon",
            tone: "sky",
            paras: [
              "Thus the chain began with al-Ja‘d ibn Dirham, from whom al-Jahm ibn Safwan learned. He in turn was followed by Wasil ibn Ataa and Amr ibn Ubayd.",
            ],
          },
          {
            type: "mark",
            text: "Who were the Mutazila?",
          },
          {
            type: "prose",
            paras: [
              "The Mutazila were a group of innovators who emerged at the end of the Umayyad era and flourished during the Abbasid era. They were followers of a man called Wasil ibn Ataa. They are known for giving precedence over the religious texts to reason and to the five principles which are regarded as a common denominator between all their sects. They are also known as the Qadaris, the Wa‘eedis and the Adlis.",
              "They are called Mutazila because of their founder’s withdrawal (i‘tizal) from the majlis of al-Hasan al-Basri رحمه الله, after he disagreed with him concerning the ruling on the fasiq (evildoer). Al-Hasan expelled Wasil ibn Ataa from his majlis when he said that the fasiq is neither a believer nor a disbeliever; rather he is in a state between those two.",
              "The Mutazila rely solely on reason in their quest to understand Islamic belief/creed (Aqeedah), because they were influenced by some philosophical ideas that they came across, which led to them deviating from the Aqeedah of Ahl as-Sunnah wa’l-Jama‘ah.",
              "One of the outcomes of their relying on reason is that they would decide whether things were good or bad on the basis of rational thinking only.",
              "Because of their reliance on reason, they misinterpreted or denied the divine attributes.",
              "Another outcome of their reliance on reason was that their prominent figures impugned some of the senior Sahabah, spoke ill of them and accused them of lying, to the extent that they said that their testimony was not to be accepted. Then the Mutazila summed up their school of thought in the following five principles:",
            ],
          },
          {
            type: "reasons",
            items: [
              {
                n: 1,
                tone: "crimson",
                paras: [
                  "Tawhid, by which they meant denying the attributes of Allah, and on the basis of that they said that the Quran is created.",
                ],
              },
              {
                n: 2,
                tone: "crimson",
                paras: [
                  "Justice, which according to them meant that the individual creates his own deeds. Hence they are called the Magians of this ummah.",
                ],
              },
              {
                n: 3,
                tone: "crimson",
                paras: [
                  "Promise and warning, by which they meant that the one who commits a major sin will inevitably be punished, and that Allah will not forgive him unless he repents.",
                ],
              },
              {
                n: 4,
                tone: "crimson",
                paras: [
                  "The state between two states, which means that the one who commits a major sin is in a state between faith and disbelief, so he is neither a believer nor a disbeliever.",
                ],
              },
              {
                n: 5,
                tone: "crimson",
                paras: [
                  "Enjoining what is right and forbidding what is wrong, by which they mean armed rebellion against the ruler.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "asma-principles",
        title: "The evidence for affirming Tawhid al-asma wa’s-sifat",
        icon: "17",
        sections: [
          {
            type: "mark",
            text: "The evidence for affirming Tawhid al-asma wa’s-sifat (the oneness of the divine names and attributes):",
          },
          {
            type: "prose",
            paras: ["There is a great deal of this evidence, which includes the following:"],
          },
          {
            type: "bands",
            items: [
              {
                n: 1,
                tone: "teal",
                side: "start",
                text: "The verse in which Allah ﷻ says: {And to Allah belong the best names, so invoke Him by them. And leave [the company of] those who practice deviation concerning His names. They will be recompensed for what they have been doing} [al-A‘raf 7:180].",
              },
              {
                n: 2,
                tone: "gold",
                side: "start",
                text: "The verse in which He ﷻ says: {Say, “Call upon Allah or call upon the Most Merciful. Whichever [name] you call – to Him belong the best names”} [al-Isra 17:110].",
              },
              {
                n: 3,
                tone: "ice",
                side: "start",
                text: "The verse in which Allah ﷻ says: {Allah – there is no god worthy of worship except Him. To Him belong the best names} [Ta-Ha 20:8].",
              },
              {
                n: 4,
                tone: "coral",
                side: "start",
                text: "The passage in which Allah ﷻ says: {He is Allah, other than whom there is no god worthy of worship, Knower of the unseen and the witnessed. He is the Entirely Merciful, the Especially Merciful. He is Allah, other than whom there is no god worthy of worship, the Sovereign, the Pure, the Perfection, the Bestower of Faith, the Overseer, the Exalted in Might, the Compeller, the Superior. Exalted is Allah above whatever they associate with Him He is Allah, the Creator, the Inventor, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth is exalting Him. And He is the Exalted in Might, the Wise} [al-Hashr 59:22-24].",
              },
              {
                n: 5,
                tone: "green",
                side: "start",
                text: "The verse in which Allah ﷻ says: {There is nothing like unto Him, and He is the Hearing, the Seeing} [ash-Shura 42:11].",
              },
              {
                n: 6,
                tone: "rose",
                side: "start",
                text: "The verse in which Allah ﷻ says: {Lord of the heavens and the earth and whatever is between them – so worship Him and have patience for His worship. Do you know of any similarity to Him?} [Maryam 19:65].",
              },
              {
                n: 7,
                tone: "gold",
                side: "start",
                text: "It was narrated that Abu Hurayrah رضي الله عنه said: The Prophet ﷺ said: «Indeed Allah has ninety-nine names, one hundred less one. Whoever learns them will enter Paradise.» Narrated by al-Bukhari and Muslim.",
              },
              {
                n: 8,
                tone: "ice",
                side: "start",
                text: "It was narrated that Ibn Mas‘ud رضي الله عنه said: the Prophet ﷺ said: «No person suffers any anxiety or grief, and says: ‘O Allah, I am Your slave, son of Your slave, son of Your female slave, my forelock is in Your Hand, Your command over me is forever executed and Your decree over me is just. I ask You by every name belonging to You with which You named Yourself, or revealed in Your Book, or You taught to any of Your creation, or You have preserved in the knowledge of the unseen with You, that You make the Quran the life and light of my heart, and a departure for my sorrow and a release for my anxiety’ but Allah will take away his sorrow and grief, and give him in their stead joy.» Narrated by Ahmad; its isnad is sahih.",
              },
              {
                n: 9,
                tone: "teal",
                side: "start",
                text: "It was narrated that Abu Hurayrah رضي الله عنه said: The Prophet ﷺ said: «O Allah, You are the First (al-Awwal) and there is nothing before You, You are the Last (al-Aakhir) and there is nothing after You, You are the Most High (az-Zaahir) and there is nothing above You, and You are the Most Near (al-Batin) and there is nothing closer than You.» Narrated by Muslim.",
              },
            ],
          },
        ],
      },
      {
        id: "asma-fruits",
        title: "Fruits of believing in the names and attributes",
        icon: "18",
        draft: true,
        sections: comingSoon("The fruits of believing in the names and attributes of Allah"),
      },
    ],
  },
  {
    id: "unit-4",
    title: "Unit 4 — Profaning the names and attributes",
    titleAr: "الإلحاد في الأسماء والصفات",
    lessons: [
      {
        id: "ilhad-map",
        title: "In this unit we will study",
        icon: "19",
        sections: [
          {
            type: "chapterPlate",
            n: "4",
            title: "Profaning the names and attributes of Allah ﷻ, and types thereof",
          },
          {
            type: "studyIndex",
            label: "In this unit we will study",
            items: [
              {
                tone: "orange",
                title: "Profaning the names and attributes of Allah ﷻ, and types thereof",
              },
              {
                tone: "blue",
                title: "Ruling on profaning the names of Allah ﷻ",
              },
              {
                tone: "brown",
                title: "Principles set out by Ahl as-Sunnah wa’l-Jama‘ah with regard to the names and attributes of Allah ﷻ",
              },
              {
                tone: "green",
                title: "Practical examples of affirming the names and attributes of Allah ﷻ according to what is mentioned in the Quran and Sunnah",
              },
              {
                tone: "gold",
                title: "Types of divine attributes",
              },
              {
                tone: "blue",
                title: "The general rule for understanding the nature of the divine attributes that are affirmed in the Quran and Sunnah",
              },
              {
                tone: "grey",
                title: "Attributes that are neither negated nor affirmed in the Quran and Sunnah",
              },
            ],
          },
        ],
      },
      {
        id: "ilhad-types",
        title: "Profaning the names and attributes of Allah",
        icon: "20",
        sections: [
          { type: "mark", text: "Profaning the names and attributes of Allah ﷻ:" },
          {
            type: "prose",
            paras: [
              "In Arabic, the word ilhad (translated here as profaning) refers to drifting away from the way in which a thing should be understood.",
              "In Islamic terminology, with regard to the divine names and attributes, ilhad means interpreting them in a manner contrary to what one should believe concerning them.",
              "The right way to understand the names and attributes of Allah is to understand these names and attributes according to the apparent meaning of the words, in a manner that is befitting to Allah ﷻ, without distorting the meaning, denying the attributes, discussing how they are, or likening them to human attributes. We should also understand them in accordance with the principles followed by Ahl as-Sunnah wa’l-Jama‘ah in this regard, as mentioned above.",
            ],
          },
          { type: "mark", text: "Types of profaning the divine names and attributes:" },
          {
            type: "reasons",
            items: [
              {
                n: 1,
                tone: "green",
                paras: [
                  "The first type is denying any of the divine names or any of the divine attributes to which these names refer.",
                  "For example: The one who denies that the name ar-Rahman (the Most Gracious) is one of the names of Allah ﷻ, as the people of the Jahiliyyah did.",
                  "Or he affirms the names, but denies what they imply of attributes, as some of the innovators said: Allah ﷻ is Most Merciful (ar-Raheem) without mercy, All-Hearing (as-Samee) without hearing.",
                ],
              },
              {
                n: 2,
                tone: "crimson",
                paras: [
                  "The second type is calling Allah ﷻ by names by which He did not call Himself, as some of the philosophers did when they called God “the First Cause”; and as the Christians did when they called God “the Father”, and so on.",
                  "The reason why this is regarded as profaning the divine names is that the names of Allah ﷻ are limited to what is mentioned in the religious texts. Therefore it is not permissible for anyone to call Allah ﷻ by any name by which He did not call Himself, because this comes under the heading of speaking about Allah without knowledge and of transgressing against the rights of Allah ﷻ.",
                ],
              },
              {
                n: 3,
                tone: "teal",
                paras: [
                  "The third type is believing that these names imply attributes of Allah that are the same as attributes of created beings, so they take them as evidence to prove that the divine attributes are the same as those of created beings.",
                  "The reason why this is regarded as profaning the divine names is that whoever believes that the names of Allah ﷻ indicate that Allah’s attributes are like those of His creation has misunderstood the divine attributes and drifted away from a proper understanding of them, and he has interpreted the words of Allah and the words of His Messenger ﷺ as confirming ideas of disbelief (kufr), because likening Allah to His creation constitutes disbelief, for it is disbelieving in the words of Allah ﷻ: {There is nothing like unto Him, and He is the Hearing, the Seeing} [ash-Shura 42:11] and {Do you know of any similarity to Him?} [Maryam 19:65].",
                  "Naeem ibn Hammad al-Khuza‘i رحمه الله said: Whoever likens Allah to His creation has disbelieved, and whoever denies what Allah has ascribed to Himself (of names and attributes) has disbelieved. There is nothing in what Allah has attributed to Himself that could be likened to the attributes of created beings.",
                ],
              },
              {
                n: 4,
                tone: "gold",
                paras: [
                  "The fourth type is deriving names of idols from the names of Allah ﷻ.",
                  "Such as deriving the name al-Lat from al-Ilaah, and the name al-Uzza from al-Aziz, and the name Manat from al-Mannan.",
                  "That is because the names of Allah ﷻ are exclusively His, as He says: {And to Allah belong the best names, so invoke Him by them} [al-A‘raf 7:180]. {Allah – there is no god worthy of worship except Him. To Him belong the best names} [Ta-Ha 20:8].",
                  "Just as worship should be devoted exclusively to Him, His names and attributes belong exclusively to Him. Therefore giving these names to others in a manner that is exclusively for Allah Alone is veering away from the way in which these names should be understood.",
                ],
              },
            ],
          },
          {
            type: "bubbles",
            items: [
              { tone: "teal", text: "Denying any of the names of Allah" },
              { tone: "purple", text: "Calling Allah by names by which He did not call Himself" },
              { tone: "teal", text: "Believing that the divine names refer to created beings" },
              { tone: "purple", text: "Deriving names of idols from the names of Allah" },
            ],
          },
        ],
      },
      {
        id: "ilhad-ruling",
        title: "Ruling on profaning the names of Allah",
        icon: "21",
        sections: [
          { type: "mark", text: "Ruling on profaning the names of Allah ﷻ:" },
          {
            type: "prose",
            paras: [
              "Profaning the names of Allah ﷻ in any way is prohibited, because Allah ﷻ says: {To Allah belong the most beautiful names, so call on Him by them, and keep away from those who profane His names. They will be requited for what they do} [al-A‘raf 7:180].",
              "In this verse there is a clear warning to those who profane the divine names and veer away from proper understanding of them.",
            ],
          },
          { type: "mark", text: "What is meant by learning the names of Allah ﷻ" },
          {
            type: "prose",
            paras: [
              "It was narrated from Abu Hurayrah رضي الله عنه that the Messenger of Allah ﷺ said: «Indeed Allah has ninety-nine names, one hundred less one. Whoever learns them will enter Paradise.» Narrated by al-Bukhari and Muslim.",
              "What is meant by learning them is a number of things:",
            ],
          },
          {
            type: "reasons",
            items: [
              { n: "a", tone: "teal", paras: ["Listing them"] },
              { n: "b", tone: "teal", paras: ["Memorizing them"] },
              { n: "c", tone: "teal", paras: ["Understanding their meanings"] },
              { n: "d", tone: "teal", paras: ["Believing in them and venerating them"] },
              {
                n: "e",
                tone: "teal",
                paras: [
                  "Calling upon Allah by them (in supplication or dua), which is of two types:",
                  "The first type is the supplication (dua) of praise and worship. Allah is to be praised by His sublime names and attributes, such as saying: Alhamdu Lillahi Rabb al-Aalamin (praise be to Allah, Lord of the Worlds); Yaa man bi yadika malakut us-samawaati wa’l-ard (O You in Whose Hand is the sovereignty of the heavens and the earth).",
                  "The second type is the supplication (dua) of seeking and asking by choosing the divine name that is appropriate to what is sought. So you may ask for whatever you are seeking, mentioning the names of Allah that are appropriate to your situation and context, such as saying: Yaa Rahman irhamni (O Most Merciful, bestow mercy on me); Yaa Lateef ultuf bi (O Most Kind, show kindness to me); Yaa Jabbar ujbur kasri (O Consoler, console me); Yaa Ghafoor ighfir li (O Oft-Forgiving, forgive me), and so on.",
                  "It is not appropriate to say “O Most Strong (Yaa Qawiy), forgive me”, because this divine name is not appropriate to the context. By the same token it is not appropriate to say, “O Oft-Forgiving (Yaa Ghafoor), heal me,” and so on.",
                ],
              },
              {
                n: "f",
                tone: "teal",
                paras: [
                  "Acting in accordance with their meanings",
                  "This means taking the meanings into account, and committing yourself to what that implies. So if you say ar-Razzaq (the Provider), you should feel confident that Allah will provide, and that provision comes from Allah ﷻ; you should put your trust in Him for provision, so that you will not pin your hopes on any created being. If you say al-Hakeem (the Most Wise), you should submit, surrender and comply with all His commands, because they are all based on wisdom. If you say al-Quddus (the Holy), you should bring to mind the fact that Allah is far above all shortcomings. And the same applies to all the other divine names.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "practice",
    title: "Practice",
    lessons: [
      { id: "flashcards", title: "Flashcards", icon: "🃏", kind: "tool", badge: "58" },
      { id: "quiz", title: "Knowledge Quiz", icon: "✏️", kind: "tool", badge: "44" },
    ],
  },
];

export const AQEEDAH2_LESSONS = AQEEDAH2_UNITS.flatMap((unit) =>
  unit.lessons.map((lesson) => ({
    ...lesson,
    unitId: unit.id,
    unitTitle: unit.title,
    unitTitleAr: unit.titleAr,
  })),
);

export const AQEEDAH2_STUDY_UNITS = AQEEDAH2_UNITS.filter((unit) => unit.id !== "practice");
export const AQEEDAH2_STUDY_LESSONS = AQEEDAH2_LESSONS.filter((lesson) => lesson.kind !== "tool");

export const AQEEDAH2_TOPICS = [
  { id: "all", label: "All topics" },
  { id: "meaning", label: "Meaning of Tawhid al-uluhiyah" },
  { id: "evidences", label: "Evidences" },
  { id: "importance", label: "Importance" },
  { id: "kalimah", label: "Laa ilaaha illa Allah" },
  { id: "rububiyah", label: "Rububiyah vs uluhiyah" },
  { id: "ibadah", label: "Worship (ibadah)" },
  { id: "asma", label: "Names and attributes" },
];

export const AQEEDAH2_FLASHCARDS = [
  {
    t: "meaning",
    q: "What is the linguistic root of uluhiyah, and what does it mean?",
    a: "It comes from the root aliha, meaning worship.",
  },
  {
    t: "meaning",
    q: "How did Ibn Abbas recite aalihataka in al-A‘raf 7:127, and what did it mean?",
    a: "He recited it as ilaahataka, meaning “your worship” — showing that ilaah / uluhiyah is tied to worship.",
  },
  {
    t: "meaning",
    q: "What does ilaah refer to?",
    a: "One who is worshipped. From the same root come the name Allah and the word uluhiyah (worship).",
  },
  {
    t: "meaning",
    q: "What is Tawhid al-uluhiyah in Islamic terminology?",
    a: "Directing to Allah Alone all the acts of worship that His slaves perform — directing and devoting worship only to Allah ﷻ.",
  },
  {
    t: "meaning",
    q: "Name acts of worship that must be directed to Allah Alone.",
    a: "Supplication (du‘a), vows (nadhr), sacrifices, hope, love, fear, trust, reliance, seeking refuge, and seeking help — both in desperate need and in daily life.",
  },
  {
    t: "meaning",
    q: "What other names is Tawhid al-uluhiyah also called?",
    a: "Tawhid al-amal (oneness of action), Tawhid al-qasd (oneness of aims and goals), and Tawhid al-iradah wa’t-talab (oneness of will and purpose).",
  },
  {
    t: "meaning",
    q: "What three things is Tawhid al-uluhiyah based on?",
    a: "1. Directing one’s intention, aim and goal solely to Allah (ikhlaas).\n2. Calling upon Allah Alone and asking of Him Alone.\n3. Loving Allah Alone and taking Him Alone as an ally and close friend.",
  },
  {
    t: "evidences",
    q: "What does al-Anbiya 21:25 show about every messenger?",
    a: "Allah sent no messenger before except that He revealed to him: “There is no god worthy of worship except Me, so worship Me.”",
  },
  {
    t: "evidences",
    q: "What was the message sent to every nation, according to an-Nahl 16:36?",
    a: "“Worship Allah and avoid Taghut.”",
  },
  {
    t: "evidences",
    q: "What did Nuh عليه السلام say to his people in al-Mu’minun 23:23?",
    a: "“O my people, worship Allah; you have no god other than Him; then will you not fear Him?”",
  },
  {
    t: "evidences",
    q: "According to al-An‘am 6:162–163, what belongs to Allah, Lord of the worlds?",
    a: "Prayer, rites of sacrifice, living and dying — with no partner. This is what the Prophet ﷺ was commanded, and he is the first of the Muslims.",
  },
  {
    t: "evidences",
    q: "What objection did the disbelievers raise in Saad 38:5?",
    a: "“Has he made the gods [only] one God? Indeed, this is a curious thing.” They failed in Tawhid al-uluhiyah by associating others with Allah.",
  },
  {
    t: "importance",
    q: "What is the purpose for which the jinn and humans were created?",
    a: "To worship Allah Alone. “And I did not create the jinn and mankind except to worship Me.” [adh-Dhariyat 51:56]",
  },
  {
    t: "evidences",
    q: "What is the true purpose for which the Quran and all the Books were revealed?",
    a: "Tawhid al-uluhiyah — worshipping Allah Alone. This is also why Prophet Muhammad ﷺ and all the prophets of Allah were sent.",
  },
  {
    t: "importance",
    q: "Why were the messengers sent, according to al-Anbiya 21:25 and an-Nahl 16:36?",
    a: "So that people would worship Allah Alone and avoid Taghut. No messenger was sent except with: “There is no god worthy of worship except Me, so worship Me.”",
  },
  {
    t: "importance",
    q: "What do Hud 11:1–2 show about the purpose of the revealed Books?",
    a: "The Book’s verses are perfected and detailed with the call: “Do not worship except Allah.” The Books were revealed for Tawhid al-uluhiyah.",
  },
  {
    t: "importance",
    q: "What did the Prophet ﷺ say about entering Islam by saying Laa ilaaha illa Allah?",
    a: "“I have been commanded to fight the people until they say Laa ilaaha illa Allah. Whoever says it has protected himself and his wealth from me, except in cases dictated by Islamic law, and his reckoning will be with Allah.” (Bukhari and Muslim)",
  },
  {
    t: "importance",
    q: "What was the first thing Muadh ibn Jabal was told to call the People of the Book to?",
    a: "The affirmation of Allah’s oneness (Tawhid). “Let the first thing you call them to be the affirmation of Allah’s oneness.” (Agreed upon)",
  },
  {
    t: "importance",
    q: "What is the first duty the accountable person must learn, according to Muhammad 47:19?",
    a: "To know that there is no god worthy of worship except Allah, then to ask forgiveness for his sin.",
  },
  {
    t: "importance",
    q: "Who will be most blessed with the Prophet’s intercession?",
    a: "Those who say Laa ilaaha illa Allah sincerely from the heart. (Bukhari)",
  },
  {
    t: "importance",
    q: "What does the textbook call Tawhid al-uluhiyah in relation to the religion of Islam?",
    a: "The first and last call of the messengers; the be-all and end-all of religion; the essence of the religion of Islam.",
  },
  {
    t: "kalimah",
    q: "What is Laa ilaaha illa Allah, and how is it related to faith?",
    a: "It is the word of pure Tawhid, the greatest obligation Allah has enjoined upon His slaves. Its relation to faith is like that of the head to the body.",
  },
  {
    t: "kalimah",
    q: "What does Laa ilaaha illa Allah mean?",
    a: "None is rightfully worshipped except Allah. It is composed of two principles: negation and affirmation.",
  },
  {
    t: "kalimah",
    q: "What is meant by negation and affirmation in the kalimah?",
    a: "Negation: shunning every type of object of worship except Allah.\nAffirmation: devoting all types of worship solely to Allah Alone, as prescribed by His messengers.",
  },
  {
    t: "kalimah",
    q: "In an-Nahl 16:36, where are affirmation and negation seen?",
    a: "Affirmation: “Worship Allah.” Negation: “and avoid Taghut.” Both are required.",
  },
  {
    t: "kalimah",
    q: "In Ibrahim’s words (az-Zukhruf 43:26–27), what is negation and what is affirmation?",
    a: "Negation: “I am disassociated from that which you worship.” Affirmation: “except for He who created me.”",
  },
  {
    t: "kalimah",
    q: "Name the seven conditions of Laa ilaaha illa Allah.",
    a: "1. Sincerity\n2. Knowing what it means\n3. Certainty\n4. Accepting what it implies\n5. Submission (complying)\n6. Being truthful (sidq)\n7. Love",
  },
  {
    t: "kalimah",
    q: "Why is uttering Laa ilaaha illa Allah not enough on its own?",
    a: "It will not benefit the one who says it unless he acts in accordance with it and fulfils its conditions. Lip service is not sufficient.",
  },
  {
    t: "kalimah",
    q: "What did al-Hasan say about entering Paradise by saying Laa ilaaha illa Allah?",
    a: "Whoever says it and complies with its requirements and fulfils the obligations that result from saying it will enter Paradise.",
  },
  {
    t: "kalimah",
    q: "What is the best word said by the Prophet ﷺ and the prophets before him?",
    a: "“Laa ilaaha illa Allah wahdahu laa shareeka lah, lahu’l-mulk wa lahu’l-hamd wa huwa ala kulli shay’in qadeer.” (at-Tirmidhi; hasan)",
  },
  {
    t: "rububiyah",
    q: "What mistaken notion do many Muslims have about Tawhid ar-rububiyah?",
    a: "They think affirming that Allah Alone is the Creator, Controller and Provider is the purpose for which the messengers were sent, and what Allah asks of His slaves. That is not the case.",
  },
  {
    t: "rububiyah",
    q: "Did the polytheists affirm Tawhid ar-rububiyah?",
    a: "Yes. When asked who provides, creates and controls, they would say “Allah.” They had no objection to Lordship. Yunus 10:31, Luqman 31:25, al-Mu’minun 23:88–89.",
  },
  {
    t: "rububiyah",
    q: "What type of Tawhid did the polytheists object to?",
    a: "Tawhid al-uluhiyah — worshipping Allah Alone and devoting all acts of worship to Him Alone. That is the true Tawhid for which the Books were revealed and the prophets were sent.",
  },
  {
    t: "rububiyah",
    q: "According to Ibn al-Qayyim, is Tawhid ar-rububiyah enough for salvation?",
    a: "No. All creatures affirm it, and it is essential, but it is not sufficient on its own. The heart of the matter is Tawhid al-uluhiyah — the word Laa ilaaha illa Allah. The supreme goal is to be completely focused on worshipping Allah Alone.",
  },
  {
    t: "rububiyah",
    q: "What was the shirk of the disbelievers actually about?",
    a: "Not a belief that someone else shared control of the universe (creation, command, life, death, provision). Their shirk was that they devoted worship to entities other than Allah.",
  },
  {
    t: "rububiyah",
    q: "Name practices of shirk found in many Muslim lands today.",
    a: "Offering sacrifices to other than Allah, making vows to other than Allah, swearing by other than Allah, travelling to mosques at graves of awliya, making dua and seeking help from them, and building mosques over the graves of the righteous.",
  },
  {
    t: "ibadah",
    q: "What does ibadah mean in linguistic terms?",
    a: "Obeying with complete submission and humility.",
  },
  {
    t: "ibadah",
    q: "What is ibadah in Islamic terminology?",
    a: "Submission and humbling oneself before Allah ﷻ in order to draw closer to Him in the ways He has prescribed, accompanied with love and veneration.",
  },
  {
    t: "ibadah",
    q: "How did Ibn Taymiyyah define ibadah?",
    a: "A concise and comprehensive term that includes everything that Allah loves and is pleased with of words and deeds, both hidden and visible.",
  },
  {
    t: "ibadah",
    q: "What does yaqeen mean in al-Hijr 15:99: “Worship your Lord until there comes to you the certainty”?",
    a: "Death. The Prophet ﷺ was commanded to keep worshipping until he died. It does not mean a rank of knowledge after which duties are waived.",
  },
  {
    t: "ibadah",
    q: "Why is the Sufi claim that worship is waived after attaining yaqeen false?",
    a: "Ash-Shinqeeti said it is disbelief and heresy. The Prophet ﷺ, the leader of the devoted worshippers, persisted in worship until the last moment of his life — if anyone’s duties could be waived, it would have been his.",
  },
  {
    t: "ibadah",
    q: "How does Allah describe the elite of creation in connection with ibadah?",
    a: "As His servants or slaves (ibad), from the same root as ibadah. Jesus was a servant; the Prophet ﷺ is called His Servant in the Night Journey and in the sending down of the Book.",
  },
  {
    t: "ibadah",
    q: "What are the two types of worship (ibadah)?",
    a: "1. Ibadah kawniyyah — universal submission to Allah’s decree, covering all creation, believers and disbelievers.\n2. Ibadah shar‘iyyah — religious submission to His command, only for those who obey Allah and follow the messengers.",
  },
  {
    t: "ibadah",
    q: "Which type of worship is praiseworthy, and why?",
    a: "Religious servitude (shar‘iyyah) is praiseworthy because it is by a person’s choice and action. Universal servitude (kawniyyah) is not praiseworthy, because no one chooses it.",
  },
  {
    t: "ibadah",
    q: "What are the two pillars of worship?",
    a: "Perfect submission and humility before Allah, and perfect love. Ibn Taymiyyah: worship combines the utmost love and the utmost humility.",
  },
  {
    t: "ibadah",
    q: "Name Ibn al-Qayyim’s four categories of humility.",
    a: "1. Humility based on need (common to all).\n2. Humility of obedience (by choice — the essence of ubudiyah).\n3. Humility based on love.\n4. Humility that results from sin and transgression.",
  },
  {
    t: "ibadah",
    q: "What is the sign of sincere love for Allah, according to Aal ‘Imran 3:31?",
    a: "Following the Messenger ﷺ. If there is no following and no obedience, the one who claims to love is lying.",
  },
  {
    t: "ibadah",
    q: "What two foundations generate love and humility?",
    a: "1. Realizing Allah’s blessings and favours — this generates love.\n2. Realizing one’s own faults and sins — this generates utmost humility.",
  },
  {
    t: "ibadah",
    q: "What two conditions make worship valid?",
    a: "Knowing the One Whom you worship (Allah — His names, attributes, divinity and Lordship), and knowing His religion (His commands and prohibitions).",
  },
  {
    t: "ibadah",
    q: "What two conditions make worship accepted, according to Al-Fudayl ibn Iyad?",
    a: "It must be sincere (for Allah Alone) and correct (in accordance with the Sunnah). If either is missing, it is not accepted.",
  },
  {
    t: "asma",
    q: "What is Tawhid al-asma wa’s-sifat?",
    a: "To believe in the names and attributes of Allah mentioned in the Book and Sunnah, in their meanings and rulings, in a manner appropriate to His majesty — without distortion, denial, asking how, or likening them to the creation.",
  },
  {
    t: "asma",
    q: "How do Ahl as-Sunnah discuss the names and attributes?",
    a: "1. Affirmation: they affirm what Allah affirmed for Himself, without distortion, denial, asking how, or likening.\n2. Negation: they negate what He negated, and affirm the opposite perfect quality.\n3. Neither: they refrain from terms with no textual ruling, then accept or reject according to the meaning.",
  },
  {
    t: "asma",
    q: "What do Ahl as-Sunnah do with terms that are neither affirmed nor negated in the texts?",
    a: "They refrain from using the terms themselves. Then they examine the meaning: if it is false and unbefitting, they reject it; if it is true and not unbefitting, they accept it. What must, can, and cannot be said of Allah is known only from the Quran and Sunnah.",
  },
  {
    t: "asma",
    q: "What is the basic principle verse for the names and attributes?",
    a: "ash-Shura 42:11: “There is nothing like unto Him, and He is the Hearing, the Seeing.” It negates any resemblance to the creation, and affirms the attributes of hearing and seeing in a manner befitting Allah.",
  },
  {
    t: "asma",
    q: "What does Aisha’s report about the arguing woman show?",
    a: "Allah’s hearing encompasses all sounds. Aisha was in a corner of the house and could not hear the woman speaking to the Prophet ﷺ, yet Allah heard and revealed al-Mujadilah 58:1. His hearing is not like ours.",
  },
  {
    t: "asma",
    q: "How should every attribute of Allah be understood?",
    a: "Every attribute He affirms is perfect, with no shortcoming, and is to be affirmed in the most perfect way. Everything He negates is an imperfect attribute, impossible for Him, because He must inevitably be perfect.",
  },
  {
    t: "asma",
    q: "When Allah negates something for Himself, what else is required?",
    a: "Negate that attribute, and affirm the opposite in a perfect sense. Injustice is negated, so justice is affirmed. Weariness is negated, so strength is affirmed. Sleep is negated because He is the perfect Sustainer of all existence.",
  },
  {
    t: "asma",
    q: "What did at-Tabari say about an-Nahl 16:74, “Do not assert similarities to Allah”?",
    a: "Do not compare Allah to anything, and do not liken Him to what you think is similar, for there is nothing like Him. What is said of His hearing and seeing may be said of His other attributes.",
  },
];

export const AQEEDAH2_QUIZ = [
  {
    t: "meaning",
    q: "Uluhiyah comes from the root aliha. What does that root mean?",
    opts: ["Creation", "Worship", "Knowledge", "Kingship"],
    ans: 1,
    fb: "In linguistic terms, uluhiyah comes from the root aliha, meaning worship.",
  },
  {
    t: "meaning",
    q: "In Islamic terminology, Tawhid al-uluhiyah means:",
    opts: [
      "Affirming that Allah exists",
      "Affirming Allah’s names without worship",
      "Directing all acts of worship to Allah Alone",
      "Believing Allah created the heavens",
    ],
    ans: 2,
    fb: "It means directing to Allah Alone all the acts of worship that His slaves perform.",
  },
  {
    t: "meaning",
    q: "Which of these is also a name for Tawhid al-uluhiyah?",
    opts: ["Tawhid ar-rububiyyah", "Tawhid al-amal", "Tawhid al-hakimiyyah only", "Tawhid al-fitrah"],
    ans: 1,
    fb: "It is also called Tawhid al-amal (oneness of action), Tawhid al-qasd, and Tawhid al-iradah wa’t-talab.",
  },
  {
    t: "meaning",
    q: "Tawhid al-uluhiyah is based on which three foundations?",
    opts: [
      "Wudu, prayer, and fasting",
      "Sincerity, calling upon Allah Alone, and loving Allah Alone",
      "Hope, fear, and recitation only",
      "Names, attributes, and creation",
    ],
    ans: 1,
    fb: "It is based on ikhlaas (directing intention solely to Allah), calling upon Him Alone, and loving Him Alone as ally and close friend.",
  },
  {
    t: "evidences",
    q: "al-Anbiya 21:25 teaches that every messenger was told:",
    opts: [
      "There is no god worthy of worship except Me, so worship Me",
      "Establish the prayer only",
      "Follow the customs of your people",
      "Worship the angels with Allah",
    ],
    ans: 0,
    fb: "Allah sent no messenger except that He revealed: “There is no god worthy of worship except Me, so worship Me.”",
  },
  {
    t: "evidences",
    q: "an-Nahl 16:36 says every nation was sent a messenger saying:",
    opts: [
      "Believe and then do as you wish",
      "Worship Allah and avoid Taghut",
      "Worship the righteous among you",
      "Take partners if they bring you closer",
    ],
    ans: 1,
    fb: "“Worship Allah and avoid Taghut” is the message sent to every nation.",
  },
  {
    t: "evidences",
    q: "In al-An‘am 6:162–163, what is for Allah, Lord of the worlds?",
    opts: [
      "Prayer only",
      "Prayer, sacrifice, living and dying — with no partner",
      "Fasting in Ramadan only",
      "Charity given in secret only",
    ],
    ans: 1,
    fb: "“My prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds. No partner has He.”",
  },
  {
    t: "evidences",
    q: "Saad 38:5 records the disbelievers saying:",
    opts: [
      "We already worship Allah Alone",
      "Has he made the gods [only] one God? Indeed, this is a curious thing",
      "We will never associate partners",
      "The messengers were not sent to us",
    ],
    ans: 1,
    fb: "They objected to Tawhid al-uluhiyah: “Has he made the gods [only] one God? Indeed, this is a curious thing.”",
  },
  {
    t: "importance",
    q: "According to adh-Dhariyat 51:56, jinn and mankind were created:",
    opts: [
      "To populate the earth only",
      "Except to worship Allah",
      "To compete in wealth",
      "To follow their forefathers",
    ],
    ans: 1,
    fb: "“And I did not create the jinn and mankind except to worship Me.” This is a core reason Tawhid al-uluhiyah matters.",
  },
  {
    t: "meaning",
    q: "Worship may be directed to a prophet or a wali if they are righteous. True or false?",
    opts: [
      "True — the righteous can be asked",
      "False — worship is not directed to any creature",
      "True — only if they are deceased",
      "True — only angels",
    ],
    ans: 1,
    fb: "Worship is not directed to an angel, prophet, wali, shaykh, idol, statue, or any creature created by Allah.",
  },
  {
    t: "importance",
    q: "The messengers were sent so that people would:",
    opts: [
      "Inherit kingdoms",
      "Worship Allah Alone and avoid Taghut",
      "Follow the customs of their fathers",
      "Count the stars",
    ],
    ans: 1,
    fb: "al-Anbiya 21:25 and an-Nahl 16:36 show that every messenger was sent with: worship Allah and avoid Taghut.",
  },
  {
    t: "importance",
    q: "What did the Prophet ﷺ tell Muadh to call the People of the Book to first?",
    opts: [
      "Zakat",
      "The affirmation of Allah’s oneness (Tawhid)",
      "Hajj",
      "Leaving their land",
    ],
    ans: 1,
    fb: "“Let the first thing you call them to be the affirmation of Allah’s oneness (Tawhid).” This is the foremost message when calling people to Allah.",
  },
  {
    t: "importance",
    q: "Muhammad 47:19 shows that the first duty to learn is:",
    opts: [
      "Arabic grammar",
      "That there is no god worthy of worship except Allah",
      "The names of the tribes",
      "Trade and inheritance only",
    ],
    ans: 1,
    fb: "“So know that there is no god worthy of worship except Allah and ask forgiveness for your sin.”",
  },
  {
    t: "importance",
    q: "The most blessed of those who attain the Prophet’s intercession are those who:",
    opts: [
      "Memorise the most poetry",
      "Say Laa ilaaha illa Allah sincerely from the heart",
      "Are the wealthiest",
      "Never travel",
    ],
    ans: 1,
    fb: "“The most blessed of the people who will attain my intercession on the Day of Resurrection will be those who say Laa ilaaha illa Allah sincerely from the heart.” (Bukhari)",
  },
  {
    t: "importance",
    q: "Tawhid al-uluhiyah is described as:",
    opts: [
      "A later addition to the religion",
      "The first and last call of the messengers, and the essence of Islam",
      "Optional for the common folk",
      "Only for the prophets themselves",
    ],
    ans: 1,
    fb: "Worshipping Allah Alone is the first and last call of the messengers, the be-all and end-all of religion, and the essence of Islam.",
  },
  {
    t: "importance",
    q: "Allah has prohibited the Fire for the one who says Laa ilaaha illa Allah:",
    opts: [
      "While joking",
      "Seeking thereby the pleasure of Allah",
      "Only in Ramadan",
      "Without believing it",
    ],
    ans: 1,
    fb: "“Allah has prohibited to the Fire whoever says Laa ilaaha illa Allah, seeking thereby the pleasure of Allah.” (Bukhari and Muslim)",
  },
  {
    t: "kalimah",
    q: "Laa ilaaha illa Allah means:",
    opts: [
      "There is no creator except Allah only in the unseen",
      "None is rightfully worshipped except Allah",
      "Allah exists among many gods",
      "Worship is optional if one believes",
    ],
    ans: 1,
    fb: "It means that none is rightfully worshipped except Allah, with both negation and affirmation.",
  },
  {
    t: "kalimah",
    q: "The two pillars of the word of Tawhid are:",
    opts: [
      "Hope and fear only",
      "Negation and affirmation",
      "Prayer and fasting",
      "Speech and silence",
    ],
    ans: 1,
    fb: "The kalimah is composed of negation (laa ilaaha) and affirmation (illa Allah). Both are essential.",
  },
  {
    t: "kalimah",
    q: "If someone only denies that anything is worshipped, and goes no further, he has:",
    opts: [
      "Completed Tawhid",
      "Affirmation only",
      "Negation only, without affirming the oneness of Allah",
      "The conditions of the kalimah",
    ],
    ans: 2,
    fb: "Negation alone is not enough. Both negation of false objects of worship and affirmation of worship for Allah are required.",
  },
  {
    t: "kalimah",
    q: "In an-Nahl 16:36, “Worship Allah and avoid Taghut” shows:",
    opts: [
      "Affirmation only",
      "Negation only",
      "Affirmation in “Worship Allah” and negation in “avoid Taghut”",
      "Neither pillar",
    ],
    ans: 2,
    fb: "The verse combines both pillars of the kalimah: worship Allah (affirmation) and avoid Taghut (negation).",
  },
  {
    t: "kalimah",
    q: "Which of these is not one of the seven conditions of Laa ilaaha illa Allah?",
    opts: [
      "Sincerity",
      "Certainty",
      "Memorising every hadith",
      "Love",
    ],
    ans: 2,
    fb: "The seven are sincerity, knowing its meaning, certainty, acceptance, submission, truthfulness, and love.",
  },
  {
    t: "kalimah",
    q: "Saying Laa ilaaha illa Allah benefits a person:",
    opts: [
      "By lip service alone",
      "Only if he acts in accordance with it and fulfils its conditions",
      "Even if he rejects what it implies",
      "Without knowing what it means",
    ],
    ans: 1,
    fb: "It is not sufficient to utter it. Al-Hasan said one must comply with its requirements and fulfil the obligations that result from saying it.",
  },
  {
    t: "rububiyah",
    q: "Tawhid ar-rububiyah (Allah is the Creator, Controller and Provider) is the ultimate aim of the messengers. True or false?",
    opts: [
      "True — this is what Allah asks of His slaves",
      "False — the polytheists already affirmed it; the aim is Tawhid al-uluhiyah",
      "True — but only for later nations",
      "False — because rububiyah is not part of Tawhid at all",
    ],
    ans: 1,
    fb: "The polytheists already affirmed Lordship. The purpose of the messengers and the Books is Tawhid al-uluhiyah — worshipping Allah Alone.",
  },
  {
    t: "rububiyah",
    q: "When the polytheists were asked who created the heavens and earth, they would say:",
    opts: [
      "Our idols",
      "Allah",
      "The angels",
      "We do not know",
    ],
    ans: 1,
    fb: "Luqman 31:25: if you asked them who created the heavens and earth, they would surely say, “Allah.” They affirmed rububiyah.",
  },
  {
    t: "rububiyah",
    q: "The fighting between the Prophet ﷺ and the polytheists was about:",
    opts: [
      "Tawhid ar-rububiyah, because they denied that Allah creates",
      "Tawhid al-uluhiyah — they believed in Lordship but refused to worship Allah Alone",
      "Who should collect zakat",
      "The language of the Quran only",
    ],
    ans: 1,
    fb: "They believed in divine Lordship. The fight was until they said Laa ilaaha illa Allah — worshipping Allah Alone. (Bukhari and Muslim)",
  },
  {
    t: "rububiyah",
    q: "The purpose behind the creation of the jinn and humankind is:",
    opts: [
      "That they should affirm Tawhid ar-rububiyah only",
      "That they should worship Allah Alone (Tawhid al-uluhiyah)",
      "That they should inherit the earth",
      "That they should compete in wealth",
    ],
    ans: 1,
    fb: "adh-Dhariyat 51:56: they were created to worship Allah. Affirming Lordship alone is not the purpose of creation.",
  },
  {
    t: "rububiyah",
    q: "The dispute with the polytheist Arabs of the Jahiliyyah was about affirming Tawhid ar-rububiyah. True or false?",
    opts: [
      "True — they denied that Allah is Lord",
      "False — they affirmed Lordship; they rejected worshipping Allah Alone",
      "True — they denied provision from Allah",
      "False — there was no dispute about Tawhid at all",
    ],
    ans: 1,
    fb: "They had no problem with Lordship. They objected to Tawhid al-uluhiyah — dedicating worship to Allah Alone.",
  },
  {
    t: "ibadah",
    q: "In Islamic terminology, ibadah is:",
    opts: [
      "Affirming that Allah exists, without deeds",
      "Submission and humbling oneself before Allah, as He prescribed, with love and veneration",
      "Any custom that a people inherit",
      "Knowledge after which worship is no longer required",
    ],
    ans: 1,
    fb: "Ibadah is submission and humbling oneself before Allah in the ways He prescribed, with love and veneration.",
  },
  {
    t: "ibadah",
    q: "Ibn Taymiyyah defined ibadah as everything Allah loves and is pleased with of:",
    opts: [
      "Belief in the heart only",
      "Words and deeds, both hidden and visible",
      "Public rituals only",
      "Knowledge of Allah without action",
    ],
    ans: 1,
    fb: "It is a comprehensive term covering words and deeds, hidden and visible, that Allah loves and is pleased with.",
  },
  {
    t: "ibadah",
    q: "In al-Hijr 15:99, “until there comes to you the certainty (yaqeen)” means:",
    opts: [
      "A rank of knowledge after which duties are waived",
      "Death — keep worshipping until you die",
      "The Day of Judgement only for prophets",
      "Certainty that one no longer needs prayer",
    ],
    ans: 1,
    fb: "Allah commanded the Prophet ﷺ to worship until death. The heretical reading that duties fall away after a spiritual rank is false.",
  },
  {
    t: "ibadah",
    q: "Ash-Shinqeeti said that interpreting yaqeen so that worship is waived is:",
    opts: [
      "A valid scholarly difference",
      "Disbelief and heresy beyond the bounds of Islam, by scholarly consensus",
      "Recommended for the elite",
      "Only wrong if one stops fasting",
    ],
    ans: 1,
    fb: "He said it is tantamount to disbelief and heresy, and that this interpretation is toying with the text.",
  },
  {
    t: "ibadah",
    q: "If worship were waived after attaining a high rank, who would be most entitled to that?",
    opts: [
      "The most knowledgeable Sufi shaykh",
      "The Prophet ﷺ — yet he worshipped until the last moment of his life",
      "The angels only",
      "Anyone who memorises the Quran",
    ],
    ans: 1,
    fb: "The Prophet ﷺ is the leader of the devoted worshippers and persisted in worship until he died. Duties are not waived by rank.",
  },
  {
    t: "ibadah",
    q: "Ibadah kawniyyah is:",
    opts: [
      "Praiseworthy worship done by choice",
      "Universal submission to Allah’s decree, covering all creation",
      "Only for the prophets",
      "The same as following the Sunnah",
    ],
    ans: 1,
    fb: "Universal servitude includes believers and disbelievers. No one is exempt. It is not praiseworthy because it is not by choice.",
  },
  {
    t: "ibadah",
    q: "Which type of worship is praiseworthy?",
    opts: [
      "Ibadah kawniyyah, because everyone does it",
      "Ibadah shar‘iyyah, because it is by a person’s choice and action",
      "Neither type",
      "Only the worship of the angels",
    ],
    ans: 1,
    fb: "Religious servitude is by choice and action, so it is praiseworthy. Universal servitude is not.",
  },
  {
    t: "ibadah",
    q: "The two pillars of worship are:",
    opts: [
      "Hope and fear only",
      "Utmost humility and utmost love",
      "Prayer and fasting",
      "Knowledge and wealth",
    ],
    ans: 1,
    fb: "Ibn Taymiyyah: worship combines the utmost love and the utmost humility. The devoted worshipper is loving and obedient.",
  },
  {
    t: "ibadah",
    q: "Aal ‘Imran 3:31 shows that sincere love of Allah requires:",
    opts: [
      "Claiming love on the tongue only",
      "Following the Messenger ﷺ",
      "Abandoning all deeds after knowledge",
      "Loving the creation as one loves Allah",
    ],
    ans: 1,
    fb: "“If you should love Allah, then follow me.” Without following and obedience, the claim of love is a lie.",
  },
  {
    t: "ibadah",
    q: "Worship is not valid without:",
    opts: [
      "Knowing the One Whom you worship, and knowing His religion",
      "A large following",
      "Leaving the prayer when one feels certain",
      "Wealth and status",
    ],
    ans: 0,
    fb: "Without knowing Allah and His religion, a person cannot worship Him correctly and may fall into error and innovation.",
  },
  {
    t: "ibadah",
    q: "Al-Fudayl ibn Iyad said a deed is accepted when it is:",
    opts: [
      "Sincere only, even if it opposes the Sunnah",
      "Correct only, even if done for showing off",
      "Both sincere (for Allah Alone) and correct (according to the Sunnah)",
      "Done in a large gathering",
    ],
    ans: 2,
    fb: "If it is sincere but not correct, or correct but not sincere, it is not accepted. Al-Kahf 18:110 joins righteous work with not associating anyone in worship.",
  },
  {
    t: "asma",
    q: "Tawhid al-asma wa’s-sifat means believing in Allah’s names and attributes:",
    opts: [
      "By likening them to the creation so people can imagine them",
      "As they came in the Book and Sunnah, without distortion, denial, asking how, or likening",
      "By explaining how they are in detail from reason alone",
      "By denying all attributes to avoid resemblance",
    ],
    ans: 1,
    fb: "Ahl as-Sunnah believe in the names and attributes mentioned in the texts, in a manner befitting Allah’s majesty, without tahrif, ta‘til, takyif, or tamthil.",
  },
  {
    t: "asma",
    q: "With regard to affirmation, Ahl as-Sunnah:",
    opts: [
      "Affirm only the names and deny the attributes",
      "Affirm what Allah affirmed for Himself, without distortion, denial, asking how, or likening",
      "Affirm whatever the mind can picture",
      "Wait until scholars agree on how the attributes are",
    ],
    ans: 1,
    fb: "They affirm what Allah affirmed in His Book or on the lips of His Messenger ﷺ, without misinterpreting, denying, discussing how, or likening Him to the creation.",
  },
  {
    t: "asma",
    q: "If a term is neither affirmed nor negated in the Quran and Sunnah, Ahl as-Sunnah:",
    opts: [
      "Use it freely because silence means permission",
      "Always reject the term and its meaning",
      "Refrain from the term, then accept or reject the meaning according to whether it befits Allah",
      "Decide by majority vote",
    ],
    ans: 2,
    fb: "They do not use terms with no textual ruling. They examine the meaning: false and unbefitting is rejected; true and not unbefitting is accepted.",
  },
  {
    t: "asma",
    q: "ash-Shura 42:11, “There is nothing like unto Him, and He is the Hearing, the Seeing,” teaches:",
    opts: [
      "Negation of all attributes",
      "That Allah’s hearing and seeing are like ours",
      "Negation of any resemblance, together with affirmation of hearing and seeing in a manner befitting Allah",
      "That only two attributes may be affirmed",
    ],
    ans: 2,
    fb: "The verse is the basic principle: deny likeness to the creation, and affirm the attributes as they came, befitting His majesty.",
  },
  {
    t: "asma",
    q: "Aisha رضي الله عنها could not hear the woman arguing with the Prophet ﷺ, yet Allah revealed that He heard her. This shows:",
    opts: [
      "Allah hears only what people nearby can hear",
      "Allah’s hearing encompasses all sounds and is not like created hearing",
      "The verse is only about the Prophet’s hearing",
      "Attributes should not be taken as real",
    ],
    ans: 1,
    fb: "She praised Allah Whose hearing encompasses all sounds. al-Mujadilah 58:1 affirms real hearing that is not like ours.",
  },
  {
    t: "asma",
    q: "When Allah negates injustice for Himself, Ahl as-Sunnah understand that:",
    opts: [
      "Only the word “injustice” is avoided, with no further meaning",
      "Injustice is negated, and the opposite — perfect justice — is affirmed",
      "Allah may be unjust in some cases",
      "Justice cannot be affirmed because that would be likening",
    ],
    ans: 1,
    fb: "Whatever Allah negates is an imperfect attribute. The opposite perfect attribute must be affirmed: injustice → justice, weariness → strength, sleep → being the Sustainer.",
  },
];

export function getAqeedah2Lesson(id) {
  return AQEEDAH2_LESSONS.find((lesson) => lesson.id === id);
}

export function aqeedah2CoursePath() {
  return AQEEDAH2_META.path;
}

export function aqeedah2StudyPath(lessonId) {
  const base = `${AQEEDAH2_META.path}/study`;
  return lessonId ? `${base}?lesson=${encodeURIComponent(lessonId)}` : base;
}

export function aqeedah2Banner() {
  return {
    code: "Aqeedah · Self-paced",
    title: AQEEDAH2_META.name,
    subtitle: AQEEDAH2_META.tagline,
    meta: [
      { label: "Units", value: String(AQEEDAH2_META.units) },
      { label: "Lessons", value: String(AQEEDAH2_STUDY_LESSONS.length) },
      { label: "Practice", value: "Flashcards · Quiz" },
    ],
  };
}
