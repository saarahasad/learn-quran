/**
 * Seerah (2) — The Prophet’s Biography · Ash-Shama’il an-Nabawiyah
 * Zad Academy · Semester 2
 *
 * Clever study method: Portrait Path
 *   Build a living mental portrait layer by layer (why → face → hair → beard → manners).
 *   Each lesson: Witness (narrations) → Hold (flashcards) → Apply (rulings & activities).
 *
 * Section types (shared with Aqeedah/Tarbiyah notes):
 *   heading, intro, definition, split, ayah, note, cards, pillars, evidence,
 *   list, roadmap, activities, pair, conditions, qa, comingSoon, spine, quotes, glossary
 */

export const SEERAH2_META = {
  id: "seerah-2",
  name: "The Prophet’s Characteristics",
  nameAr: "الشمائل النبوية",
  tagline: "Seerah (2) · Ash-Shama’il an-Nabawiyah — appearance, manners, and character.",
  description:
    "This semester, we will explore the descriptions and traditions of the Prophet ﷺ. This will cover his physical appearance, including his hair, face, and body, as well as his clothing, how he ﷺ walked, sat, and perspired, his use of perfume, his eating and drinking habits, his humility and tolerance, and the way he spoke, among other aspects. Allah is the Granter of success.",
  path: "/seerah-2",
  category: "Seerah",
  meta: "Zad Academy · Semester 2 · Portrait Path",
  accent: "rose",
  topics: [
    "Importance of the shama’il",
    "Face, hair & beard",
    "Manners & worship",
  ],
  units: 7,
};

const comingSoon = (title) => [
  {
    type: "comingSoon",
    title,
    body: "Notes for this lesson will be added here. Keep the same lesson id so progress is preserved.",
  },
];

export const SEERAH2_UNITS = [
  {
    id: "contents-unit",
    title: "This semester",
    titleAr: "هذا الفصل",
    lessons: [
      {
        id: "contents",
        title: "Contents",
        icon: "✦",
        sections: [
          {
            type: "heading",
            kicker: "Zad Academy · Seerah (2)",
            title: "The Prophet’s Biography — The Prophet’s Characteristics (Ash-Shama’il an-Nabawiyah)",
          },
          {
            type: "intro",
            text: "This semester, we will explore the descriptions and traditions of the Prophet ﷺ. This will cover his physical appearance, including his hair, face, and body, as well as his clothing, how he ﷺ walked, sat, and perspired, his use of perfume, his eating and drinking habits, his humility and tolerance, and the way he spoke, among other aspects. Allah is the Granter of success.",
          },
          {
            type: "heading",
            kicker: "Book of Seerah (2)",
            title: "Contents",
          },
          {
            type: "spine",
            items: [
              {
                left: "Importance of studying the shama’il",
                right: "The physical appearance of the Prophet ﷺ",
                leftId: "importance",
                rightId: "physical-features",
                tone: 1,
              },
              {
                left: "His face, hair and body, and the Seal of Prophethood",
                right: "The clothing of the Prophet ﷺ",
                leftId: "physique",
                rightId: "clothing",
                tone: 2,
              },
              {
                left: "His manner of walking and sitting",
                right: "His sweat and perfume",
                leftId: "walking-sitting",
                rightId: "sweat-perfume",
                tone: 3,
              },
              {
                left: "Names of the Prophet ﷺ",
                right: "His manner of eating and drinking",
                leftId: "names",
                rightId: "eating-drinking",
                tone: 4,
              },
              {
                left: "His manner of speaking, laughing, smiling and joking",
                right: "His manner of sleeping and waking up",
                leftId: "speaking",
                rightId: "sleeping",
                tone: 5,
              },
              {
                left: "His worship, recitation of Quran and weeping",
                right: "His humility, attitude, age, death and legacy",
                leftId: "worship",
                rightId: "humility-legacy",
                tone: 6,
              },
            ],
          },
        ],
      },
      {
        id: "portrait-path",
        title: "How to study (Portrait Path)",
        icon: "◎",
        sections: [
          {
            type: "heading",
            kicker: "Study method",
            title: "Portrait Path — build a living image of him ﷺ",
          },
          {
            type: "intro",
            text: "Do not study this course as a pile of facts. Study it as assembling a portrait. Each lesson adds one layer. By the end of the semester, you should be able to close your eyes and “see” his appearance, manners, and character — then love him more, and follow him more.",
          },
          {
            type: "pillars",
            title: "Three passes for every lesson",
            items: [
              {
                n: 1,
                title: "Witness",
                body: "Read the narrations slowly. Notice who narrated, what they compared him to, and any word the scholars explain (plump, qaza, katam…). Mark one image you will keep.",
              },
              {
                n: 2,
                title: "Hold",
                body: "Use the flashcards the same day. Say the fact out loud in one sentence: “His face shone like the moon,” “He dyed with safflower and saffron,” “Grey hairs came from Hud, al-Waqi‘ah…”",
              },
              {
                n: 3,
                title: "Apply",
                body: "Answer the activity questions in your own words. Where there is a ruling (beard, black dye, qaza, parting), write what you would say if asked — then check against the notes.",
              },
            ],
          },
          {
            type: "heading",
            title: "The layers of the portrait",
          },
          {
            type: "roadmap",
            items: [
              {
                title: "Why we look",
                subtitle: "Importance of the shama’il + voices of admiration → faith, love, following, steadfastness",
              },
              {
                title: "Face",
                subtitle: "Brightness like the moon; somewhat round — not plump, not completely round",
              },
              {
                title: "Hair",
                subtitle: "Thick; wavy; few greys; fringe then parting; dyeing; qaza forbidden",
              },
              {
                title: "Beard",
                subtitle: "Thick and full — and the command: trim the moustache and let the beard grow",
              },
              {
                title: "Physique, skin & seal",
                subtitle: "Average height, broad shoulders, skin colour, and the seal of prophethood",
              },
              {
                title: "Clothing, gait, perfume…",
                subtitle: "Later chapters complete the portrait — manners, worship, humility, legacy",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Mnemonic — the surahs that gave him grey hairs",
            body: "Hud · al-Waqi‘ah · al-Mursalat · an-Naba · at-Takweer. Remember: “Hud Waits; Mursalat; Naba Turns.” These surahs describe the horrors of the Day of Resurrection and the calamities of earlier nations.",
          },
          {
            type: "note",
            tone: "info",
            title: "Mnemonic — grey-hair places",
            body: "Temple · Parting · Soul patch. Remember: “TPS — Temples, Parting, Soul patch.” Oil could hide the few greys on the head.",
          },
          {
            type: "cards",
            items: [
              {
                title: "Portrait Map",
                body: "Open Practice → Portrait Map. Tap hair, face, beard, or a topic chip to see the key facts — then jump into the full chapter when you want depth.",
              },
              {
                title: "Daily micro-goal",
                body: "One lesson + 5 flashcards + one activity sentence. Fifteen focused minutes beat an hour of skimming.",
              },
              {
                title: "Weekly portrait check",
                body: "Without notes: describe face, hair, beard, and one ruling. If you stall, reopen that lesson only.",
              },
              {
                title: "Love goal",
                body: "After each unit, write one sentence of salawat and one concrete sunnah you will practise that week.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "unit-importance",
    num: 1,
    title: "Importance of studying the shama’il",
    titleAr: "أهمية دراسة الشمائل",
    lessons: [
      {
        id: "importance",
        title: "Importance of studying the Shama’il",
        icon: "1",
        sections: [
          {
            type: "heading",
            kicker: "Unit 1",
            title: "Importance of studying the Shama’il",
          },
          {
            type: "figure",
            src: "seerah-book.jpg",
            alt: "Illustration of an open book",
            title: "Study to know him ﷺ",
            caption: "Knowledge of his characteristics strengthens faith and love.",
          },
          {
            type: "intro",
            text: "Knowing the shama’il of the Prophet ﷺ of both types, meaning his character traits, and his physical features, brings many benefits, including the following:",
          },
          {
            type: "evidence",
            items: [
              {
                n: 1,
                lead: "Learning about the Messenger of Allah ﷺ",
                body: "This is required of every Muslim, because the level of faith is commensurate with knowledge. Those who have the greatest knowledge of the Prophet ﷺ have the strongest faith. For that reason, Allah ﷻ chose Prophets for every nation from among themselves, so that they would be familiar with their lineage and character.",
                blocks: [
                  {
                    kind: "ayah",
                    text: "{And to the ‘Aad [We sent] their brother Hud}",
                    ref: "al-A‘raf 7:65",
                  },
                  {
                    kind: "ayah",
                    text: "{And to the Thamud [We sent] their brother Salih}",
                    ref: "al-A‘raf 7:73",
                  },
                ],
              },
              {
                n: 2,
                lead: "Increasing love for the Prophet ﷺ",
                body: "Studying the Seerah and Shama’il increases the Muslim’s love for him ﷺ, longing to be with him in Paradise, and giving him precedence over all things — which are among the main principles of faith. The more one learns of his biography and characteristics, the greater one’s share of love for him.",
              },
              {
                n: 3,
                lead: "Following and emulating him ﷺ",
                body: "Knowing his shama’il helps one follow and emulate him, as the early generations did. By following him they gained Allah’s testimony and pleasure.",
                blocks: [
                  {
                    kind: "ayah",
                    text: "{And the first forerunners [in the faith] among the Muhajireen and the Ansar and those who followed them with good conduct – Allah is pleased with them and they are pleased with Him, and He has prepared for them gardens beneath which rivers flow, wherein they will abide forever. That is the great attainment}",
                    ref: "at-Tawbah 9:100",
                  },
                ],
              },
              {
                n: 4,
                lead: "Remaining steadfast and refuting deniers",
                body: "Knowing these attributes helps believers remain steadfast on the path of the righteous — like rays of the sun that illuminate the way — and helps refute the arguments of deniers. These characteristics caused prominent Christian figures and fair-minded people to acknowledge his virtue.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Goethe (German literary figure)",
            body: "“We Europeans, with all the ideas that we have, have not yet attained what Muhammad attained, and no one will ever surpass him. I searched in the books of history for a sublime example for humanity to follow, and I found that example in the Prophet Muhammad ﷺ.”",
          },
        ],
      },
      {
        id: "western-voices",
        title: "What Westerners and fair-minded writers said",
        icon: "2",
        sections: [
          {
            type: "heading",
            kicker: "Importance of studying the Shama’il",
            title: "Voices of admiration",
          },
          {
            type: "figure",
            src: "seerah-book.jpg",
            alt: "Illustration of an open book",
            title: "What fair-minded writers recorded",
            caption: "Their words show how his character stands out when studied honestly.",
          },
          {
            type: "intro",
            text: "Fair-minded writers — even those who were not Muslim — were moved by the life and character of the Messenger of Allah ﷺ. Their words indicate the power of his example when it is studied honestly.",
          },
          {
            type: "quotes",
            items: [
              {
                author: "Bernard Shaw",
                source: "Muhammad (burned by the British authorities)",
                text: "The world is in the greatest need of a man whose thought is at the level of Muhammad’s thinking. The clergy of the Middle Ages, because of ignorance or fanaticism, depicted the religion of Muhammad in the darkest terms, as they regarded him as an enemy of Christianity. But I have read about this man, and I have found him to be an amazing and extraordinary character. I soon realized that he was not an enemy of Christianity; rather he should be called the saviour of humanity. In my view, if he were to gain authority over the world today, he would succeed in solving all our problems in a manner that would secure the peace and well-being that humanity is seeking.",
              },
              {
                author: "Michael Hart",
                source: "The 100: A Ranking of the Most Influential Persons in History",
                text: "My choice of Muhammad to lead the list of the world’s most influential persons may surprise some readers and may be questioned by others, but he was the only man in history who was supremely successful on both the religious and secular levels. Of humble origins, Muhammad founded and promulgated one of the world’s great religions, and became an immensely effective political leader. Today, thirteen centuries after his death, his influence is still powerful and pervasive.",
              },
              {
                author: "Annie Besant",
                text: "It is impossible for anyone who studies the life and character of the great Prophet of Arabia, who knows how he taught and how he lived, to feel anything but reverence for that mighty Prophet, one of the great messengers of the Supreme.",
              },
              {
                author: "Dr. Nazmi Luqa",
                source: "Muhammad ar-Risalah wa’r-Rasool (Coptic Egyptian scholar; also wrote Muhammad fi Hayatihi al-Khassah)",
                text: "Muhammad ﷺ was not like anyone else in his character and attributes. He is the one who combined the virtues of the messengers and the ambition of the hero. Thus it is incumbent upon any fair-minded person to honour his example and to appreciate his integrity.",
              },
              {
                author: "Dr. Nazmi Luqa",
                source: "On the death of the Prophet’s children",
                text: "Death snatched away the beloved children of the Messenger ﷺ so that this would be a declaration that the human Messenger has no advantage over other humans [with regard to loss and bereavement]. Therefore people have no excuse for failing to follow his example and guidance.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "What this indicates",
            body: "When even non-Muslim observers who studied his life felt reverence, it strengthens the believer’s certainty — and answers deniers — that his ﷺ character and mission stand out in human history.",
          },
        ],
      },
    ],
  },
  {
    id: "unit-physical",
    num: 2,
    title: "Physical appearance",
    titleAr: "صفاته الخَلْقية",
    lessons: [
      {
        id: "physical-features",
        title: "Physical features — khilqah & khuluq",
        icon: "3",
        sections: [
          {
            type: "heading",
            kicker: "Unit 2",
            title: "The physical features of the Messenger of Allah ﷺ",
          },
          {
            type: "figure",
            src: "seerah-physique.jpg",
            alt: "Illustration representing physique study",
            title: "Khilqah — what is noticed first",
            caption: "Outward appearance points toward what is hidden inwardly.",
          },
          {
            type: "split",
            items: [
              {
                label: "Khilqah",
                title: "Physical features",
                body: "Outward appearance — for example tall or short, dark or fair, corpulent or otherwise.",
              },
              {
                label: "Khuluq",
                title: "Character",
                body: "Inward characteristics — for example forbearance, kindness, humility, and knowledge.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Why begin with outward appearance?",
            body: "Inward characteristics have greater merit for salvation. Yet we begin with a description of the Prophet’s physical appearance because outward appearance is the first thing noticed of a person, and because it is like an indication of his hidden characteristics — what appears outwardly is indicative of what is hidden inwardly.",
          },
        ],
      },
      {
        id: "face",
        title: "The face of the Prophet ﷺ",
        icon: "4",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "The face of the Prophet ﷺ",
          },
          {
            type: "figure",
            src: "seerah-moon.jpg",
            alt: "Illustration of a glowing moon",
            title: "Brightness like the moon",
            caption: "Companions compared the light of his face to the moon — never a drawn likeness.",
          },
          {
            type: "intro",
            text: "The description begins with the face because it is the first thing noticed, and it can indicate inward character.",
          },
          {
            type: "heading",
            title: "Brightness of his face",
          },
          {
            type: "list",
            items: [
              {
                title: "On a moonlit night he compared the Messenger of Allah to the moon and…",
                source: "Jabir ibn Samurah رضي الله عنه (at-Tirmidhi)",
                body: "On a moonlit night he compared the Messenger of Allah ﷺ to the moon and found him more beautiful than the moon.",
              },
              {
                title: "When asked if the Prophet’s face shone like a sword, he replied: “No…",
                source: "Al-Bara رضي الله عنه (al-Bukhari)",
                body: "When asked if the Prophet’s face shone like a sword, he replied: “No, [it shone] like the moon.”",
              },
              {
                title: "“When the Messenger of Allah was happy, his face shone like a piece of…",
                source: "Ka‘b ibn Malik رضي الله عنه (al-Bukhari and Muslim)",
                body: "“When the Messenger of Allah ﷺ was happy, his face shone like a piece of the moon.”",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Key takeaway",
            body: "This has to do with the brightness of his face.",
          },
          {
            type: "heading",
            title: "Shape and roundness",
          },
          {
            type: "list",
            items: [
              {
                title: "His face was like the sun and moon, and it was round",
                source: "Jabir ibn Samurah رضي الله عنه (Muslim)",
                body: "His face was like the sun and moon, and it was round.",
              },
              {
                title: "His face was not plump or completely round; rather it was somewhat round",
                source: "Ali رضي الله عنه (at-Tirmidhi)",
                body: "His face was not plump or completely round; rather it was somewhat round.",
              },
            ],
          },
          {
            type: "glossary",
            title: "Terms in Ali’s narration",
            items: [
              {
                term: "Plump",
                body: "A face of which the cheeks stand out.",
              },
              {
                term: "Completely round",
                body: "A face that is very round.",
              },
              {
                term: "Somewhat round",
                body: "Between the two — not plump, not completely round.",
              },
            ],
          },
        ],
      },
      {
        id: "hair",
        title: "The hair of the Prophet ﷺ",
        icon: "5",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "The hair of the Prophet ﷺ",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-comb.jpg",
                alt: "Illustration of a wooden comb",
                title: "Hair",
                caption: "Thick, wavy — not very curly, not very straight.",
              },
              {
                src: "seerah-oil.jpg",
                alt: "Illustration of a hair-oil vial",
                title: "Oil",
                caption: "When he applied oil, the few greys could not be seen.",
              },
            ],
          },
          {
            type: "definition",
            label: "General description",
            body: "The Prophet ﷺ had thick hair that reached halfway down his ears, and at the back it came down to his shoulders. There was no grey in his hair except for a few hairs.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah had hair that was not very curly and not very…",
                source: "Anas رضي الله عنه (al-Bukhari and Muslim)",
                body: "The Messenger of Allah ﷺ had hair that was not very curly and not very straight. By the time of his death, he had no more than twenty white hairs on his head and in his beard.",
              },
              {
                title: "The hair of the Messenger of Allah reached his earlobes but did not…",
                source: "Aisha رضي الله عنها (Abu Dawud; sahih isnad)",
                body: "The hair of the Messenger of Allah ﷺ reached his earlobes but did not reach his shoulders.",
              },
            ],
          },
          {
            type: "glossary",
            title: "Texture clarified",
            items: [
              {
                term: "Very curly",
                body: "Hair twisted like spirals.",
              },
              {
                term: "Very straight",
                body: "Hair that is completely straight.",
              },
              {
                term: "His hair ﷺ",
                body: "Between the two — wavy, neither extreme.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "He had few grey hairs on his head",
            body: "The grey hairs were so few that they would not be visible when he applied oil to his hair. If he did not apply oil, they were visible.",
          },
          {
            type: "list",
            items: [
              {
                title: "When the Prophet applied oil to his hair, no grey hairs could be seen…",
                source: "Jabir ibn Samurah رضي الله عنه (Muslim)",
                body: "When the Prophet ﷺ applied oil to his hair, no grey hairs could be seen; if he did not apply oil, they were visible.",
              },
              {
                title: "He did not dye his hair because there were only a few grey hairs at his…",
                source: "Anas رضي الله عنه (al-Bukhari and Muslim)",
                body: "He did not dye his hair because there were only a few grey hairs at his temple.",
              },
            ],
          },
          {
            type: "heading",
            title: "Where the grey hairs were",
          },
          {
            type: "list",
            items: [
              {
                title: "There were no grey hairs on the head of the Messenger of Allah except a…",
                source: "Jabir ibn Samurah رضي الله عنه (Ahmad)",
                body: "There were no grey hairs on the head of the Messenger of Allah ﷺ except a few hairs in his parting; if he applied oil to his hair, it would cover them.",
              },
              {
                title: "I saw the Prophet , and I saw whitish hairs below his lower lip, in his…",
                source: "Wahb ibn Abi Juhayfah as-Suwa’i رضي الله عنه (al-Bukhari and Muslim)",
                body: "I saw the Prophet ﷺ, and I saw whitish hairs below his lower lip, in his soul patch.",
              },
            ],
          },
          {
            type: "glossary",
            title: "Temple · Parting · Soul patch",
            items: [
              {
                term: "Temple",
                body: "The area between the eye and ear.",
              },
              {
                term: "Parting",
                body: "Where the hair is parted in the middle of the head.",
              },
              {
                term: "Soul patch",
                body: "The hair that grows beneath the lower lip.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "What gave him grey hairs",
            body: "Ibn Abbas رضي الله عنهما narrated that Abu Bakr رضي الله عنه said: “O Messenger of Allah, you have got grey hairs!” He ﷺ said: «What has given me grey hairs is [Surat] Hud, al-Waqi‘ah, al-Mursalat, Amma yatasa’alun [an-Naba] and Idha ash-shamsu kuwwirat [at-Takweer].» Narrated by at-Tirmidhi; classed as sahih by al-Albani. The scholars said: these surahs contain descriptions of the horrors of the Day of Resurrection and the calamities that befell earlier nations — that had an immense impact on him ﷺ, so he developed grey hairs earlier than expected.",
          },
        ],
      },
      {
        id: "hairstyle",
        title: "Hairstyle, shaving & qaza",
        icon: "6",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "The hairstyle of the Prophet ﷺ",
          },
          {
            type: "figure",
            src: "seerah-comb.jpg",
            alt: "Illustration of a wooden comb",
            title: "Fringe, then parting",
            caption: "Both permissible — parting is better and became a marker of the Muslims.",
          },
          {
            type: "intro",
            text: "In the beginning, the Prophet ﷺ preferred to go along with the People of the Book and differ from the polytheists. So he used to have a fringe. Then when the people began to enter the religion of Allah in crowds, and the enmity of the People of the Book became clear, he went back to the custom of the Arabs, which was to have a parting in the hair.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah used to let his hair hang down and the…",
                source: "Ibn Abbas رضي الله عنهما (al-Bukhari and Muslim)",
                body: "The Messenger of Allah ﷺ used to let his hair hang down (fringe) and the polytheists used to part their hair. The People of the Book used to let their hair hang down, and the Messenger of Allah ﷺ liked to go along with the People of the Book in matters concerning which he had received no instructions. Then [later] the Messenger of Allah ﷺ parted his hair.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Both permissible — parting is better",
            body: "Both styles are permissible, but parting is considered better. Shaykh al-Islam Ibn Taymiyyah mentioned that parting the hair became a defining characteristic of Muslims, and ahl adh-dhimmah under Muslim rule were stipulated not to part theirs.",
          },
          {
            type: "heading",
            title: "Shaving his head",
          },
          {
            type: "note",
            tone: "info",
            title: "An-Nawawi",
            body: "After migrating to Madinah, the Prophet ﷺ did not shave his head except on three occasions: the year of al-Hudaybiyyah; the year of the made-up umrah (Umrat al-Qada); and the year of the Farewell Pilgrimage.",
          },
          {
            type: "heading",
            title: "Ruling on shaving part of the head (qaza)",
          },
          {
            type: "definition",
            label: "Qaza",
            body: "Shaving part of the head while leaving hair on other parts. Narrated from Abdullah ibn Umar رضي الله عنهما in as-Sahihayn: the Messenger of Allah ﷺ forbade qaza. This prohibition is in the sense of it being haram.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Shaving parts of the sides of the head.",
              "Shaving the middle and leaving the sides (ascribed to many Christians).",
              "Shaving the sides and leaving the middle (ascribed to “the foolish”).",
              "Shaving the front and leaving the back.",
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Modern styles that fall under qaza",
            body: "Styles that shave or crop part of the head severely while leaving other parts long — such as many undercuts and partial fades — come under the meaning of qaza and are not permitted.",
          },
        ],
      },
      {
        id: "dyeing",
        title: "Dyeing his hair",
        icon: "7",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "Dyeing his hair",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-henna.jpg",
                alt: "Illustration of a bowl of green henna powder",
                title: "Henna & katam",
                caption: "The best way to change grey hair.",
              },
              {
                src: "seerah-saffron.jpg",
                alt: "Illustration of saffron threads",
                title: "Safflower & saffron",
                caption: "He ﷺ dyed his beard with these.",
              },
              {
                src: "seerah-black-dye.jpg",
                alt: "Illustration of black dye marked as prohibited",
                title: "Avoid pure black",
                caption: "«Change this grey hair, but avoid black.»",
              },
            ],
          },
          {
            type: "intro",
            text: "Scholars differed on whether the Prophet ﷺ dyed his hair. Some said he did not, and some said he did. The correct view is that he ﷺ did do that.",
          },
          {
            type: "list",
            items: [
              {
                title: "When asked if the Prophet dyed his hair, he said: “Yes.”",
                source: "Abu Hurayrah رضي الله عنه (at-Tirmidhi in ash-Shama’il; sahih — al-Albani)",
                body: "When asked if the Prophet ﷺ dyed his hair, he said: “Yes.”",
              },
              {
                title: "He visited Umm Salamah, and she showed him one of the hairs of the…",
                source: "Abdullah ibn Mawhab via Umm Salamah رضي الله عنها (al-Bukhari)",
                body: "He visited Umm Salamah, and she showed him one of the hairs of the Prophet ﷺ that had been dyed.",
              },
              {
                title: "The Prophet used to wear sandals made of tanned leather, and he would…",
                source: "Ibn Umar رضي الله عنهما (Abu Dawud and an-Nasai; sahih — al-Albani)",
                body: "The Prophet ﷺ used to wear sandals made of tanned leather, and he would dye his beard with safflower and saffron. Ibn Umar also did this.",
              },
            ],
          },
          {
            type: "heading",
            title: "Discussion — rulings for us",
          },
          {
            type: "cards",
            items: [
              {
                title: "Henna and katam — recommended",
                body: "There is nothing wrong with men dyeing hair with henna. The Prophet ﷺ said: «The best way to change grey hair is to use henna and katam.» (Authors of as-Sunan from Abu Dharr; sahih — al-Albani).",
              },
              {
                title: "Pure black dye — not permissible",
                body: "Changing grey hair with pure black dye is not permissible for men or women. He ﷺ said: «Change this grey hair, but avoid black.» (Muslim). And: «There will be people at the end of time who will dye their hair as black as the crops of pigeons. They will not even smell the fragrance of Paradise.» (Abu Dawud from Ibn Abbas; sahih — al-Albani).",
              },
              {
                title: "Immoral dyes / imitating women",
                body: "Hair dye should be avoided if it is regarded as immoral or an imitation of women. The Prophet ﷺ forbade such imitation and cursed those who do it.",
              },
            ],
          },
        ],
      },
      {
        id: "beard",
        title: "The beard of the Prophet ﷺ",
        icon: "8",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "Letting the beard grow",
          },
          {
            type: "figure",
            src: "seerah-beard.jpg",
            alt: "Illustration of grooming scissors and a comb",
            title: "Trim the moustache, let the beard grow",
            caption: "His beard was thick and full — and this is his command.",
          },
          {
            type: "intro",
            text: "The Prophet ﷺ enjoined letting the beard grow.",
          },
          {
            type: "list",
            items: [
              {
                title: "Trim the moustache and let the beard grow",
                source: "Abdullah ibn Umar رضي الله عنهما (al-Bukhari and Muslim)",
                body: "The Messenger of Allah ﷺ said: «Trim the moustache and let the beard grow.»",
              },
              {
                title: "Be different from the polytheists; trim the moustache and let the…",
                source: "Report in as-Sahihayn",
                body: "«Be different from the polytheists; trim the moustache and let the beard grow.»",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "What is not permissible",
            body: "What some people do — shaving the beard, or cutting it short at the bottom and trimming it on both sides — is not permissible, because it is contrary to the guidance of the Prophet ﷺ and his command to let the beard grow.",
          },
          {
            type: "note",
            tone: "info",
            title: "Shaykh Ibn Baz on Ibn Umar’s handful",
            body: "Whoever quotes as evidence the report that Ibn Umar رضي الله عنه used to cut his beard during Hajj so that it was no longer than a handful — this cannot be taken as evidence, because it was based on Ibn Umar’s own reasoning (ijtihad). What counts as evidence is what he narrated, not his own reasoning.",
          },
          {
            type: "heading",
            title: "The beard of the Prophet ﷺ",
          },
          {
            type: "definition",
            label: "Description",
            body: "The beard of the Prophet ﷺ was thick and full.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah was a man with a thick beard",
                source: "Al-Bara رضي الله عنه (an-Nasai)",
                body: "The Messenger of Allah ﷺ was a man with a thick beard.",
              },
              {
                title: "The Prophet had a large beard",
                source: "Ali ibn Abi Talib رضي الله عنه (Ahmad; sahih — al-Albani)",
                body: "The Prophet ﷺ had a large beard.",
              },
            ],
          },
        ],
      },
      {
        id: "physique",
        title: "The physique of the Prophet ﷺ",
        icon: "9",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "The physique of the Prophet ﷺ",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-physique.jpg",
                alt: "Illustration of a measuring stick and shoulder outline",
                title: "Average height",
                caption: "Neither tall nor short — well-built, of average build.",
              },
              {
                src: "seerah-shoulders.jpg",
                alt: "Illustration of broad shoulders silhouette",
                title: "Broad-shouldered",
                caption: "The top of his back was broad.",
              },
            ],
          },
          {
            type: "intro",
            text: "The Companions described his physique with clear, careful words — height, build, shoulders, hands and feet, and the line of hair on his chest.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah ﷺ was well-built",
                source: "Anas ibn Malik رضي الله عنه (at-Tirmidhi; sahih — al-Albani)",
                body: "Spoke concisely about the physique of the Prophet ﷺ. He said: The Messenger of Allah ﷺ was well-built.",
              },
              {
                title: "“I have never seen anything more handsome than him.”",
                source: "Al-Bara ibn Azib رضي الله عنه (al-Bukhari and Muslim)",
                body: "“I have never seen anything more handsome than him.”",
              },
              {
                title: "The Prophet was neither tall nor short; his fingers and toes were…",
                source: "Ali ibn Abi Talib رضي الله عنه (at-Tirmidhi in ash-Shama’il)",
                body: "The Prophet ﷺ was neither tall nor short; his fingers and toes were thick; he had a large head and his joints were large; he had a line of hair that extended from his chest to his navel.",
              },
              {
                title: "“He was of average height, neither tall nor short.”",
                source: "Anas ibn Malik رضي الله عنه (Agreed upon; version by al-Bukhari)",
                body: "“He was of average height, neither tall nor short.”",
              },
              {
                title: "The Messenger of Allah was a man of average height, and broad-shouldered",
                source: "Al-Bara رضي الله عنه (Agreed upon)",
                body: "The Messenger of Allah ﷺ was a man of average height, and broad-shouldered. The phrase translated here as broad-shouldered means that the top of his back was broad.",
              },
              {
                title: "“There is no one left on the face of the earth who saw him except me",
                source: "Abu’t-Tufayl رضي الله عنه (Muslim)",
                body: "Narrated from al-Jareeri: Abu’t-Tufayl — the last person to have seen the Prophet ﷺ — said: “There is no one left on the face of the earth who saw him except me.” He was asked to describe him, and he said: “He was fair-skinned, good-looking, of average build.”",
              },
            ],
          },
          {
            type: "glossary",
            title: "Key terms",
            items: [
              {
                term: "Of average build",
                body: "Neither fat nor thin, and neither tall nor short.",
              },
              {
                term: "Broad-shouldered",
                body: "The top of his back was broad.",
              },
              {
                term: "Abu’t-Tufayl",
                body: "Aamir ibn Wathilah al-Laythi — the last of the Sahabah to die. Born in the year of Hijrah; died in 110 AH.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Hold this portrait of the physique",
            body: "Well-built · average height (neither tall nor short) · broad-shouldered · large head · large joints · thick fingers and toes · line of hair from chest to navel · fair-skinned and good-looking.",
          },
        ],
      },
      {
        id: "skin-colour",
        title: "The colour of the Prophet’s skin",
        icon: "10",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "Outward and inward beauty — then his skin colour",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-scriptures.jpg",
                alt: "Illustration of scripture scrolls",
                title: "Torah & Gospel",
                caption: "A monk recognised his description and embraced Islam.",
              },
              {
                src: "seerah-skin.jpg",
                alt: "Illustration of fair reddish skin tone swatches",
                title: "Skin colour",
                caption: "Fair with a reddish tint — neither extremely fair nor very dark.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Ibn al-Qayyim رحمه الله",
            body: "Allah عز وجل perfected the Prophet’s beautiful qualities, both outward and inward. He ﷺ was the best of Allah’s creation in both physical appearance and attitude, the most beautiful in outward appearance and character.",
          },
          {
            type: "list",
            items: [
              {
                title: "A Sahabi and a monk",
                body: "It was narrated that one of the Sahabah met a monk, who said: “Describe Muhammad to me as if I can see him, for I have seen his description in the Torah and the Gospel.” The Sahabi began to describe him: he was neither excessively tall nor short… and he mentioned some of his other characteristics. When the monk heard that, he became Muslim.",
              },
            ],
          },
          {
            type: "heading",
            title: "The colour of the Prophet’s skin",
          },
          {
            type: "definition",
            label: "Summary",
            body: "The Prophet ﷺ was fair, with a reddish tint that had a darkish tone.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah was neither extremely fair nor dark-skinned",
                source: "Anas ibn Malik رضي الله عنه (al-Bukhari and Muslim)",
                body: "The Messenger of Allah ﷺ was neither extremely fair nor dark-skinned.",
              },
              {
                title: "The Prophet was white with a reddish tint; he was neither extremely…",
                source: "Another report (al-Bukhari and Muslim)",
                body: "The Prophet ﷺ was white with a reddish tint; he was neither extremely fair nor very dark.",
              },
            ],
          },
        ],
      },
      {
        id: "seal-prophethood",
        title: "The seal of prophethood",
        icon: "11",
        sections: [
          {
            type: "heading",
            kicker: "Physical appearance",
            title: "The seal of prophethood",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-seal-chest.jpg",
                alt: "Illustration of a golden treasure chest",
                title: "A sign of prophethood",
                caption: "One of the clear signs on his blessed body ﷺ.",
              },
              {
                src: "seerah-pigeon-egg.jpg",
                alt: "Illustration of a pigeon egg",
                title: "Size",
                caption: "Like a pigeon’s egg — same colour as his body.",
              },
              {
                src: "seerah-date-palms.jpg",
                alt: "Illustration of date palms",
                title: "Between two lava fields",
                caption: "The land of date palms where he would migrate.",
              },
              {
                src: "seerah-gift.jpg",
                alt: "Illustration of a gift accepted and charity refused",
                title: "Gifts, not charity",
                caption: "He would accept gifts but not charity.",
              },
            ],
          },
          {
            type: "intro",
            text: "The seal of prophethood was one of the signs of prophethood — a physical mark that those who sought the final Prophet were told to look for.",
          },
          {
            type: "list",
            items: [
              {
                title: "A monk told Salman al-Farisi of signs: a prophet appearing in the land…",
                source: "Salman al-Farisi رضي الله عنه and a monk (Ahmad; hasan — al-Albani)",
                body: "A monk told Salman al-Farisi of signs: a prophet appearing in the land of the Arabs; migrating to a land with date palms between two lava fields; accepting gifts but not charity; and having the seal of prophethood between his shoulders.",
              },
              {
                title: "Baheera recognised the Prophet because trees and rocks prostrated to him",
                source: "Baheera the monk (at-Tirmidhi)",
                body: "Baheera recognised the Prophet ﷺ because trees and rocks prostrated to him. He described the seal as being lower than his shoulder blades, like an apple.",
              },
              {
                title: "Described the seal as a red lump of flesh like a pigeon’s egg, between…",
                source: "Jabir ibn Samurah رضي الله عنه (at-Tirmidhi)",
                body: "Described the seal as a red lump of flesh like a pigeon’s egg, between the shoulders.",
              },
              {
                title: "At his shoulder, like a pigeon’s egg, the same colour as his body",
                source: "Report in Muslim",
                body: "At his shoulder, like a pigeon’s egg, the same colour as his body.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "Al-Qurtubi",
            body: "The proven hadiths agree that the seal of prophethood was a prominent feature next to his left shoulder. It was the size of a pigeon’s egg. There is no proof that written on the seal was the name of Allah, or “Muhammad”, or any other words.",
          },
          {
            type: "note",
            tone: "benefit",
            title: "What to remember",
            body: "Location: between / next to the shoulders (left shoulder — al-Qurtubi). Appearance: red lump of flesh / same colour as his body; size of a pigeon’s egg (or like an apple in Baheera’s description). It was a definitive sign of his prophethood — not an inscription.",
          },
        ],
      },
    ],
  },
  {
    id: "unit-later",
    num: 3,
    title: "Manners & later chapters",
    titleAr: "أخلاقه وصفاته",
    lessons: [
      {
        id: "clothing",
        title: "The clothing of the Prophet ﷺ",
        icon: "12",
        sections: [
          {
            type: "heading",
            kicker: "Manners & appearance",
            title: "The clothing of the Prophet ﷺ",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-clothing.jpg",
                alt: "Illustration of folded garments",
                title: "Chemise (qamees)",
                caption: "The garment that the Prophet ﷺ liked best.",
              },
              {
                src: "seerah-white-garment.jpg",
                alt: "Illustration of white garments",
                title: "White garments",
                caption: "The clothes he wore most often.",
              },
              {
                src: "seerah-hullah.jpg",
                alt: "Illustration of a hullah",
                title: "Hullah",
                caption: "A two-piece garment: izar and rida.",
              },
              {
                src: "seerah-hibarah.jpg",
                alt: "Illustration of a hibarah cloak",
                title: "Hibarah / qitri",
                caption: "Yemeni cotton garments he ﷺ wore.",
              },
              {
                src: "seerah-new-garment.jpg",
                alt: "Illustration of a new garment",
                title: "New garment",
                caption: "What is the Sunnah when putting on a new garment?",
              },
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "The garment that the Prophet ﷺ liked best was the chemise (qamees)",
                source: "Umm Salamah رضي الله عنها (Abu Dawud, at-Tirmidhi and an-Nasai; sahih — al-Albani)",
                body: "It was narrated that Umm Salamah (may Allah be pleased with her) said: The garment that the Prophet ﷺ liked best was the chemise (qamees).",
              },
              {
                title: "At the time of the Messenger of Allah , they used to wear the rida and…",
                source: "Shaykh Ibn Uthaymeen رحمه الله",
                body: "At the time of the Messenger of Allah ﷺ, they used to wear the rida (upper garment) and izar (lower garment) sometimes, and sometimes they would wear the chemise. The Prophet ﷺ liked the chemise, because it was more covering, and because it was a single piece of clothing that a person could put on in one go. Therefore it was easier than putting on the izar first, and then the rida.",
              },
              {
                title: "I came to the Messenger of Allah ﷺ with a group from Muzaynah, to…",
                source: "Muawiyah ibn Qurrah from his father (Ahmad and Abu Dawud; sahih — al-Albani)",
                body: "It was narrated from Muawiyah ibn Qurrah that his father said: I came to the Messenger of Allah ﷺ with a group from Muzaynah, to swear allegiance to him. His chemise was not buttoned up – meaning that the buttons were undone.",
              },
              {
                title: "Came out leaning on Usamah, wearing a qitri garment, and led them in prayer",
                source: "Anas ibn Malik رضي الله عنه (Ahmad; sahih — al-Arna’ut)",
                body: "It was narrated from Anas ibn Malik (may Allah be pleased with him) that the Prophet ﷺ came out, leaning on Usamah ibn Zayd (may Allah be pleased with him), wearing a qitri garment that he had wrapped around himself, and he led them in prayer.",
              },
              {
                title: "Qitri garment",
                body: "A qitiri garment is a type of Yemeni garment made of cotton, of a reddish colour and striped; its fabric is a little rough.",
              },
              {
                title: "The garment that the Messenger of Allah ﷺ liked best was the hibarah…",
                source: "Anas ibn Malik رضي الله عنه (Agreed upon)",
                body: "It was narrated that Anas ibn Malik (may Allah be pleased with him) said: The garment that the Messenger of Allah ﷺ liked best was the hibarah – a Yemeni cloak.",
              },
              {
                title: "It is a type of Yemeni cloak, made of cotton",
                source: "Ibn Battal",
                body: "It is a type of Yemeni cloak, made of cotton. It was regarded by them as the noblest and best of garments.",
              },
            ],
          },
          {
            type: "heading",
            title: "What is the Sunnah when putting on a new garment?",
          },
          {
            type: "note",
            tone: "benefit",
            title: "Dua when putting on a new garment",
            source: "Abu Saeed al-Khudri رضي الله عنه (at-Tirmidhi and Abu Dawud; sahih — al-Albani)",
            body: "It was narrated that Abu Saeed al-Khudri (may Allah be pleased with him) said: When the Messenger of Allah ﷺ put on a new garment, he would mention it by name – whether it was a turban, a chemise or an upper garment – then he would say: «Allahumma laka’l-hamdu kama kasawtanihi, as’aluka khayrahu wa khayra ma suni’a lahu wa a’oodhu bika min sharrihi wa sharri ma suni’a lah (O Allah, to You be all praise for You have clothed me with it. I ask You for the good of it and the good for which it was made, and I seek refuge with You from the evil of it and the evil for which it was made).»",
          },
          {
            type: "heading",
            title: "White garments",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah ﷺ said: «You should wear white garments; let…",
                source: "Ibn Abbas رضي الله عنهما (at-Tirmidhi and Abu Dawud; sahih — al-Albani)",
                body: "The clothes that the Messenger of Allah ﷺ wore most often were white, as mentioned in a hadith of Ibn Abbas (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: «You should wear white garments; let your living wear them, and shroud your dead in them, for they are among the best of your garments.»",
              },
            ],
          },
          {
            type: "heading",
            title: "How the Prophet ﷺ dressed",
          },
          {
            type: "intro",
            text: "His garments came to mid-calf, and his sleeves came to his wrists.",
          },
          {
            type: "list",
            items: [
              {
                title: "It is as if I can see the whiteness of his shins",
                source: "Sahih Muslim — Abu Juhayfah",
                body: "In Sahih Muslim, it is narrated that the Prophet ﷺ came out wearing a red hullah (suit). Abu Juhayfah said: It is as if I can see the whiteness of his shins.",
              },
              {
                title: "The sleeves of the Messenger of Allah ﷺ came to the wrist",
                source: "Asma bint Yazid ibn as-Sakan رضي الله عنها (at-Tirmidhi; hasan)",
                body: "It was narrated by at-Tirmidhi, who classed the report as hasan, that Asma bint Yazid ibn as-Sakan said: The sleeves of the Messenger of Allah ﷺ came to the wrist.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "What these hadiths indicate",
            body: "These hadiths indicate that the Prophet ﷺ was very modest in his dress. He liked the chemise, but he would wear other garments too, such as the izar (lower garment). He would wrap a garment over his shoulders sometimes, or wrap a garment around his waist. He did not refrain from wearing good quality clothes, and he liked white garments with stripes of red or another colour.",
          },
          {
            type: "heading",
            title: "Wearing red, and the ruling thereon",
          },
          {
            type: "list",
            items: [
              {
                title: "I saw the Prophet ﷺ wearing a red hullah (suit), and it is as if I…",
                source: "Awn ibn Abi Juhayfah from his father رضي الله عنه (Agreed upon)",
                body: "It was narrated from Awn ibn Abi Juhayfah that his father (may Allah be pleased with him) said: I saw the Prophet ﷺ wearing a red hullah (suit), and it is as if I can see the whiteness of his shins. Sufyan said: I think it was striped.",
              },
              {
                title: "What is a hullah?",
                body: "The scholars of Arabic language said: The hullah is a two-piece garment; it cannot be one piece. It consists of an izar (lower garment) and a rida (upper garment), and the like.",
              },
              {
                title: "Sufyan — striped, not solid red",
                body: "Sufyan said: I think it was striped – in other words, it was not solid red; rather it was striped, meaning that it had red stripes. This is most likely to be correct.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Shaykh Ibn Uthaymeen رحمه الله",
            body: "The Prophet ﷺ forbade wearing red if it is solid red. But if it is red with some whiteness, then there is nothing wrong with it. End quote.",
          },
        ],
      },
      {
        id: "footwear",
        title: "Khuffs, sandals & the Sunnah of shoes",
        icon: "13",
        sections: [
          {
            type: "heading",
            kicker: "Clothing · Footwear",
            title: "The Prophet’s khuffs (footwear that covers the ankles)",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-khuffs.jpg",
                alt: "Illustration of leather khuffs",
                title: "Khuffs",
                caption: "Footwear that covers the ankles.",
              },
              {
                src: "seerah-sandals-pair.jpg",
                alt: "Illustration of sandals with two straps",
                title: "Sandals",
                caption: "They had two straps.",
              },
              {
                src: "seerah-seal-chest.jpg",
                alt: "Illustration of a treasure chest",
                title: "Abdullah ibn Mas‘ud",
                caption: "He looked after the Prophet’s sandals.",
              },
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "Dihyah al-Kalbi gave the Messenger of Allah ﷺ a pair of khuffs as a…",
                source: "Al-Mugheerah ibn Shu‘bah رضي الله عنه (at-Tirmidhi; sahih — al-Albani)",
                body: "Al-Mugheerah ibn Shu‘bah (may Allah be pleased with him) said: Dihyah al-Kalbi gave the Messenger of Allah ﷺ a pair of khuffs as a gift, and he put them on.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s sandals",
          },
          {
            type: "list",
            items: [
              {
                title: "He said: They had two straps",
                source: "Qatadah from Anas رضي الله عنه (al-Bukhari)",
                body: "It was narrated that Qatadah said: I said to Anas ibn Malik (may Allah be pleased with him): What were the sandals of the Messenger of Allah ﷺ like? He said: They had two straps. The word translated here as strap refers to a strap that goes between the two toes.",
              },
              {
                title: "I saw the Messenger of Allah ﷺ wearing sandals on which there was no…",
                source: "Ubayd ibn Jurayj and Ibn Umar رضي الله عنهما (as-Sahihayn)",
                body: "In as-Sahihayn it is narrated from Ubayd ibn Jurayj that he said to Ibn Umar (may Allah be pleased with him): I saw you wearing sibti sandals! He said: I saw the Messenger of Allah ﷺ wearing sandals on which there was no hair, and doing wudu in them, and I like to wear them.",
              },
              {
                title: "Sibti",
                body: "Sibti refers to that on which there is no hair. It comes from the word sibt, which refers to the tanned hide of cattle.",
              },
              {
                title: "I saw the Messenger of Allah ﷺ praying in stitched sandals",
                source: "Amr ibn Hurayth رضي الله عنه (an-Nasai and Ahmad; sahih — al-Albani)",
                body: "It was narrated that Amr ibn Hurayth (may Allah be pleased with him) said: I saw the Messenger of Allah ﷺ praying in stitched sandals.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "His humility ﷺ",
            body: "This is indicative of the humility of the Prophet ﷺ. His humility was as Aisha (may Allah be pleased with her) described it: he would mend his sandals and his clothes, and do tasks around the house as one of you does. Narrated by Ahmad and al-Bukhari in al-Adab al-Mufrad; classed as sahih by al-Albani.",
          },
          {
            type: "heading",
            title: "Walking in one sandal",
          },
          {
            type: "list",
            items: [
              {
                title: "No one of you should walk in one sandal; let him put them both on or…",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari and Muslim)",
                body: "It was narrated from Abu Hurayrah (may Allah be pleased with him) that the Messenger of Allah ﷺ said: «No one of you should walk in one sandal; let him put them both on or take them both off.»",
              },
              {
                title: "Forbade eating with the left hand or walking in one sandal",
                source: "Jabir رضي الله عنه (Muslim)",
                body: "It was narrated from Jabir that the Prophet ﷺ forbade a man to eat with his left hand or to walk wearing one sandal.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Sunnah when putting on sandals is to start on the right",
          },
          {
            type: "list",
            items: [
              {
                title: "When one of you puts on his sandals, let him start on the right, and…",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari and Muslim; this version by al-Bukhari)",
                body: "It was narrated from Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said: «When one of you puts on his sandals, let him start on the right, and when he takes them off, let him start on the left, so that the right foot will be the first to be shod and the last to be unshod.»",
              },
            ],
          },
          {
            type: "heading",
            title: "It is Sunnah to pray wearing sandals in an uncarpeted space",
          },
          {
            type: "list",
            items: [
              {
                title: "He prayed in his sandals",
                source: "Anas ibn Malik رضي الله عنه (as-Sahihayn)",
                body: "In as-Sahihayn, it is narrated that Anas ibn Malik (may Allah be pleased with him) was asked: Did the Prophet ﷺ pray in his sandals? He said: Yes.",
              },
              {
                title: "Be different from the Jews, for they do not pray wearing their shoes…",
                source: "Shaddad ibn Aws رضي الله عنه (Abu Dawud; sahih — al-Albani)",
                body: "In Sunan Abi Dawud it is narrated from Shaddad ibn Aws (may Allah be pleased with him) that the Prophet ﷺ said: «Be different from the Jews, for they do not pray wearing their shoes or their khuffs.»",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "Abdullah ibn Mas‘ud looked after his sandals, siwak, pillow and wudu water",
            source: "Abdullah ibn Mas‘ud رضي الله عنه",
            body: "The biographers narrated that Abdullah ibn Mas‘ud (may Allah be pleased with him) was the one who took care of the Prophet’s sandals. When the Prophet ﷺ stood up, he would put them on him, and when he sat down, he would hold them in his arms. Abu’l-Abbas al-Maqqari said: It is proven that Abdullah ibn Mas‘ud (may Allah be pleased with him) was the one who looked after the Prophet’s sandals, siwak, pillow and wudu water, as is mentioned in as-Sahih.",
          },
        ],
      },
      {
        id: "ring",
        title: "The Prophet’s ring",
        icon: "14",
        sections: [
          {
            type: "heading",
            kicker: "Clothing · Accessories",
            title: "The Prophet’s ring",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-ring.jpg",
                alt: "Illustration of a silver ring",
                title: "Silver ring",
                caption: "Its stone was Ethiopian.",
              },
              {
                src: "seerah-seal-ring.jpg",
                alt: "Illustration of a seal",
                title: "Engraving",
                caption: "Muhammad · Rasool · Allah",
              },
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "The ring of the Prophet ﷺ was silver, and its stone was Ethiopian",
                source: "Anas ibn Malik رضي الله عنه (Muslim)",
                body: "It was narrated that Anas ibn Malik (may Allah be pleased with him) said: The ring of the Prophet ﷺ was silver, and its stone was Ethiopian.",
              },
              {
                title: "The Muslims are unanimously agreed that it is permissible for men to…",
                source: "An-Nawawi",
                body: "An-Nawawi said: The Muslims are unanimously agreed that it is permissible for men to wear silver. Some of the earlier scholars of Syria regarded it as disliked (makruh) for anyone who is not in a position of authority, and they narrated a report concerning that, but this is an odd view and is to be rejected.",
              },
              {
                title: "With regard to wearing a ring of silver, this is what Saeed ibn…",
                source: "Al-Baji رحمه الله",
                body: "Al-Baji (may Allah have mercy on him) said: With regard to wearing a ring of silver, this is what Saeed ibn al-Musayab said concerning that to Sadaqah ibn Yasar: Wear it, and tell the people that I gave you a fatwa allowing you to do that.",
              },
              {
                title: "When the Messenger of Allah ﷺ wanted to write to the non-Arabs, he…",
                source: "Anas ibn Malik رضي الله عنه (Agreed upon)",
                body: "It was narrated that Anas ibn Malik (may Allah be pleased with him) said: When the Messenger of Allah ﷺ wanted to write to the non-Arabs, he was told that the non-Arabs do not accept any letter except one that had a seal. So he had a ring made, and it is as if I can see it shining on his hand.",
              },
            ],
          },
          {
            type: "heading",
            title: "The engraving on the Prophet’s ring",
          },
          {
            type: "list",
            items: [
              {
                title: "The engraving on the ring of the Messenger of Allah ﷺ said: Muhammad…",
                source: "Anas ibn Malik رضي الله عنه (al-Bukhari)",
                body: "It was narrated that Anas ibn Malik (may Allah be pleased with him) said: The engraving on the ring of the Messenger of Allah ﷺ said: Muhammad on one line, Rasool on one line, and Allah on one line.",
              },
              {
                title: "The Messenger of Allah ﷺ acquired a ring made of silver and wore it…",
                source: "Ibn Umar رضي الله عنهما (Agreed upon)",
                body: "It was narrated that Ibn Umar (may Allah be pleased with him) said: The Messenger of Allah ﷺ acquired a ring made of silver and wore it on his hand. Then it was worn by Abu Bakr, then by Umar, then by Uthman, until it fell into the well of Aris later on. Its engraving said: Muhammad Rasoolallah (Muhammad the Messenger of Allah).",
              },
              {
                title: "He wore his ring on his right hand",
                source: "Ali ibn Abi Talib رضي الله عنه (an-Nasai and Ibn Majah; sahih — al-Albani)",
                body: "It was narrated from Ali ibn Abi Talib (may Allah be pleased with him) that the Prophet ﷺ used to wear his ring on his right hand.",
              },
            ],
          },
          {
            type: "qa",
            question: "What is the ruling on wearing a silver ring, for men?",
            answer:
              "The correct view is that it is permissible, but it is not Sunnah. The evidence for that is the fact that the Prophet ﷺ did not wear a ring until he was told that kings would not accept any letter unless it was sealed, so he acquired the ring, as it was narrated in as-Sahihayn from Anas (may Allah be pleased with him) that the Prophet ﷺ wanted to write to Chosroes (Kisra), Caesar and the Negus. It was said to him: They do not accept any letter unless it has a seal. So the Messenger of Allah ﷺ acquired a ring of which the flat part was made of silver, on which were engraved the words: “Muhammad Rasoolallah.” The Prophet ﷺ did not intend the wearing of it as an act of worship to draw closer to Allah, such that it might be said that it is an act which is encouraged (mustahabb). Therefore the correct view is that it is permissible.",
          },
        ],
      },
      {
        id: "turban",
        title: "The Prophet’s turban",
        icon: "15",
        sections: [
          {
            type: "heading",
            kicker: "Clothing",
            title: "The Prophet’s turban",
          },
          {
            type: "figure",
            src: "seerah-turban.jpg",
            alt: "Illustration of a black turban",
            title: "Black turban",
            caption: "He entered Makkah on the day of the conquest wearing a black turban.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Prophet ﷺ entered Makkah on the day of the conquest wearing a…",
                source: "Jabir رضي الله عنه (Muslim)",
                body: "It was narrated that Jabir (may Allah be pleased with him) said: The Prophet ﷺ entered Makkah on the day of the conquest wearing a black turban.",
              },
              {
                title: "Addressed the people wearing a black turban",
                source: "Ja‘far ibn Amr ibn Hurayth from his father (Muslim)",
                body: "It was narrated from Ja’far ibn Amr ibn Hurayth, from his father, that the Prophet ﷺ addressed the people, wearing a black turban.",
              },
              {
                title: "The best of your garments are those which are white",
                source: "An-Nawawi رحمه الله",
                body: "An-Nawawi (may Allah have mercy on him) said: This indicates that it is permissible to wear black clothes, and to wear them when delivering the khutbah, even though white garments are better, as is proven in the sahih hadith: «The best of your garments are those which are white.» Narrated by Abu Dawud and at-Tirmidhi; classed as sahih by al-Albani. End quote.",
              },
              {
                title: "When the Prophet ﷺ wore a turban, he let the end of it hang down…",
                source: "Ibn Umar رضي الله عنهما (hasan — al-Albani)",
                body: "It was narrated that Ibn Umar (may Allah be pleased with him) said: When the Prophet ﷺ wore a turban, he let the end of it hang down between his shoulders.",
              },
            ],
          },
          {
            type: "glossary",
            title: "Term",
            items: [
              {
                term: "Dhu’abah / ‘adhbah",
                body: "The end of the turban which is left hanging down is known as dhu’abah or ‘adhbah.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Not Sunnah as an act of worship",
            body: "It is not Sunnah to wear a turban; rather that was the habit and practice of the Prophet ﷺ, and it was not Sunnah in the sense of being an act of worship. The Prophet ﷺ did not wear a turban as an act of worship, and he did not enjoin his ummah to do that.",
          },
        ],
      },
      {
        id: "izar-isbal",
        title: "Izar and the ruling on isbal",
        icon: "16",
        sections: [
          {
            type: "heading",
            kicker: "Clothing",
            title: "The Prophet’s izar (lower garment)",
          },
          {
            type: "figure",
            src: "seerah-izar.jpg",
            alt: "Illustration of a striped izar",
            title: "Izar",
            caption: "His izar came to mid-calf.",
          },
          {
            type: "list",
            items: [
              {
                title: "Pull up your izar, for that is more pious and makes it last longer",
                source: "Ubayd ibn Khalid al-Muharibi رضي الله عنه (an-Nasai; sahih — al-Albani)",
                body: "It was narrated that Ubayd ibn Khalid al-Muharibi (may Allah be pleased with him) said: Whilst I was walking in Madinah, I heard someone behind me saying: «Pull up your izar, for that is more pious and makes it last longer.» Then I saw that it was the Messenger of Allah ﷺ. I said: O Messenger of Allah, it is no more than a striped malha cloak. He said: «Do you not have an example in me?» I looked, and I saw that his izar came to mid-calf.",
              },
              {
                title: "«for that is more pious»",
                body: "«for that is more pious» means: pulling up the izar so that it will not touch the ground, and will not be regarded as isbal, which is prohibited. This is more pious and more fearing of Allah (Glorified and Exalted be He).",
              },
              {
                title: "“a striped malha cloak”",
                body: "“a striped malha cloak” means: it had black-and-white stripes. This was the clothing of the Bedouin, and was not a high-quality garment.",
              },
              {
                title: "The Messenger of Allah ﷺ took hold of the muscle of my calf, or his…",
                source: "Hudhayfah ibn al-Yaman رضي الله عنه (at-Tirmidhi; sahih)",
                body: "It was narrated that Hudhayfah ibn al-Yaman (may Allah be pleased with him) said: The Messenger of Allah ﷺ took hold of the muscle of my calf, or his calf, and said: «This is how far the izar should reach, and if you insist, it may go lower, but if you insist, you should realize that it is not right for the izar to reach the ankles.»",
              },
            ],
          },
          {
            type: "heading",
            title: "Ruling on isbal (letting a garment come lower than the ankles)",
          },
          {
            type: "definition",
            label: "Isbal",
            body: "Isbal (letting a garment come lower than the ankles) is haram.",
          },
          {
            type: "list",
            items: [
              {
                title: "There are three to whom Allah will not speak, or look at them or…",
                source: "Abu Dharr رضي الله عنه (Muslim)",
                body: "Muslim narrated from Abu Dharr that the Messenger of Allah ﷺ said: «There are three to whom Allah will not speak, or look at them or praise them, on the Day of Resurrection and theirs will be a painful punishment.» When asked who they are, he replied: «The one who lets his garment come lower than his ankles, the one who reminds others of his favours, and the one who sells his product by means of making false oaths.»",
              },
              {
                title: "Whatever of the izar is below the ankles will be in the Fire",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari)",
                body: "Al-Bukhari narrated from Abu Hurayrah that the Messenger of Allah ﷺ said: «Whatever of the izar is below the ankles will be in the Fire.»",
              },
              {
                title: "The Muslim’s izar should come to mid-calf, and there is nothing wrong…",
                source: "Abu Saeed al-Khudri رضي الله عنه (Abu Dawud; sahih — al-Albani)",
                body: "Abu Saeed al-Khudri narrated that the Messenger of Allah ﷺ said: «The Muslim’s izar should come to mid-calf, and there is nothing wrong with the area between that and the ankles, but anything lower than the ankles will be in the Fire.»",
              },
            ],
          },
          {
            type: "glossary",
            title: "The ankles",
            items: [
              {
                term: "The ankles",
                body: "The ankles are the bones that protrude on both sides of the leg.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Showing off or not",
            body: "All kinds of isbal are prohibited, but it is more emphatic if that is done for the purpose of showing off, in which case punishment is increased. Even without showing off, it still incurs punishment. Ibn al-Arabi stated it is not permissible for a man to let a garment go past the ankle, regardless of whether he intends to show off or not, because the wording of the prohibition is explicit.",
          },
        ],
      },
      {
        id: "walking-sitting",
        title: "His manner of walking and sitting",
        icon: "17",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "The Prophet’s manner of walking",
          },
          {
            type: "figure",
            src: "seerah-walking.jpg",
            alt: "Illustration of footprints on a path",
            title: "Manner of walking",
            caption: "As if walking downhill — with energy and speed.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah ﷺ was of average height, neither tall nor…",
                source: "Anas رضي الله عنه (at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated that Anas (may Allah be pleased with him) said: The Messenger of Allah ﷺ was of average height, neither tall nor short… When he walked, he would lean forward.",
              },
              {
                title: "Walked with energy and speed, with no sign of laziness",
                source: "Ibn Abbas رضي الله عنهما (Ahmad; sahih — al-Arna’ut)",
                body: "It was narrated from Ibn Abbas (may Allah be pleased with him) that when the Messenger of Allah ﷺ walked, he walked with energy and speed, with no sign of laziness.",
              },
              {
                title: "When the Messenger of Allah ﷺ walked, it was as if he were walking…",
                source: "Ali رضي الله عنه (Ahmad; sahih — al-Arna’ut)",
                body: "It was narrated by Ahmad that Ali (may Allah be pleased with him) said: When the Messenger of Allah ﷺ walked, it was as if he were walking downhill.",
              },
              {
                title: "What is meant",
                body: "What is meant is that it was as if he was walking down a slope, which is indicative of how fast he walked.",
              },
              {
                title: "Leave my back for the angels",
                source: "Ibn al-Qayyim رحمه الله",
                body: "Ibn al-Qayyim (may Allah have mercy on him) said: There are ten types of gait (manner of walking), the best and most dignified of which is the manner in which the Messenger of Allah ﷺ walked. And he (may Allah have mercy on him) said: When he walked with his Companions, they would walk in front of him, and he would walk behind them. He used to say: «Leave my back for the angels...» And he used to walk both barefoot and in shoes. End quote.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s manner of sitting",
          },
          {
            type: "list",
            items: [
              {
                title: "Sat in the mosque in the manner called qurfasa",
                source: "Qaylah bint Makhramah رضي الله عنها (Abu Dawud; hasan — al-Albani)",
                body: "It was narrated from Qaylah bint Makhramah (may Allah be pleased with her) that she saw the Messenger of Allah ﷺ in the mosque, sitting in the manner called qurfasa.",
              },
              {
                title: "Qurfasa",
                body: "Qurfasa is the same as ihtiba; it means sitting on the buttocks, with the thighs drawn up to the stomach, and the arms wrapped around the shins.",
              },
              {
                title: "Lying on his back with one leg on top of the other",
                source: "Abbad ibn Tamim from his paternal uncle (Agreed upon)",
                body: "It was narrated from Abbad ibn Tamim, from his paternal uncle, that he saw the Messenger of Allah ﷺ lying on his back in the mosque, placing one of his legs on top of the other.",
              },
              {
                title: "No one of you should lie on his back then put one leg on top of the…",
                source: "Jabir ibn Abdullah رضي الله عنه (Muslim)",
                body: "With regard to the report narrated by Muslim from Jabir ibn Abdullah, according to which the Prophet ﷺ said: «No one of you should lie on his back then put one leg on top of the other.»",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "An-Nawawi رحمه الله",
            body: "An-Nawawi (may Allah have mercy on him) said: The scholars said: The hadiths which forbid lying on one’s back with one leg raised over the other may be interpreted as referring to cases in which the awrah, or any part of it, would become visible as a result of that. As for what the Prophet ﷺ did, it was done in such a manner that no part of the awrah appeared. There is nothing wrong with that, and it is not disliked (makruh) if it is done in this manner.",
          },
          {
            type: "heading",
            title: "How the Prophet ﷺ sat whilst eating",
          },
          {
            type: "list",
            items: [
              {
                title: "I saw the Prophet ﷺ sitting in the manner called iqaa, eating dates",
                source: "Anas ibn Malik رضي الله عنه (Muslim)",
                body: "With regard to how one should sit when wanting to eat, Muslim narrated in his Sahih that Anas ibn Malik (may Allah be pleased with him) said: I saw the Prophet ﷺ sitting in the manner called iqaa, eating dates.",
              },
              {
                title: "Iqaa refers to kneeling with the feet held upright, sitting on the heels",
                source: "Shaykh Ibn Uthaymeen رحمه الله",
                body: "Iqaa refers to kneeling with the feet held upright, sitting on the heels. The Prophet ﷺ sat in this manner so that he would not settle into the seated posture and eat too much as a result, because usually when a person sits in this manner, he will not become comfortable, so he will not eat a great deal; if a person becomes too comfortable, he will eat too much; this is what usually happens.",
              },
              {
                title: "What is recommended when sitting to eat is to kneel on the ground…",
                source: "Al-Hafiz رحمه الله",
                body: "Al-Hafiz (may Allah have mercy on him) said: What is recommended when sitting to eat is to kneel on the ground, with the tops of the feet resting flat on the ground, or to kneel resting on the left leg, with the right leg held upright.",
              },
              {
                title: "I do not eat reclining",
                source: "Abu Juhayfah رضي الله عنه (al-Bukhari)",
                body: "It was narrated that Abu Juhayfah (may Allah be pleased with him) said: The Prophet ﷺ said: «I do not eat reclining.»",
              },
              {
                title: "Reclining",
                body: "The word translated here as reclining refers to when a person sits with a cushion underneath him, and is comfortable and firm in his sitting. It was also said that it refers to leaning on one’s side.",
              },
              {
                title: "What is meant is: I do not eat in the manner of one who wishes to eat…",
                source: "An-Nawawi",
                body: "An-Nawawi said: What is meant is: I do not eat in the manner of one who wishes to eat a great deal of food, and sits down comfortably for his meal; rather I sit like one who wants to get up soon, and I eat only a little.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s sitting in the manner that is called ittika",
          },
          {
            type: "intro",
            text: "In Arabic, the word ittika has two meanings:",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Sitting whilst leaning and resting on one side. This is the well-known view. Ibn al-Atheer said: The common folk only know this word as referring to one who leans whilst sitting, resting on one of his two sides.",
              "Sitting comfortably. Examples of this meaning are seen in the verses: {and couches to rest upon (yattaki’oona)} [az-Zukhruf 43:34]; and {and prepared for them a cushioned couch (muttaka’an)} [Yusuf 12:31] – the related words in these verses refer to places in which to sit.",
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "I saw the Prophet ﷺ leaning on a pillow on his left side",
                source: "Jabir ibn Samurah رضي الله عنه (Abu Dawud and at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated that Jabir ibn Samurah (may Allah be pleased with him) said: I saw the Prophet ﷺ leaning on a pillow on his left side.",
              },
              {
                title: "Shall I not tell you of the gravest of major sins?",
                source: "Abd ar-Rahman ibn Abi Bakrah from his father (Agreed upon)",
                body: "It was narrated from Abd ar-Rahman ibn Abi Bakrah, that his father said: The Messenger of Allah ﷺ said: «Shall I not tell you of the gravest of major sins?» They said: Yes, O Messenger of Allah. He said: «Associating others with Allah, and defiant disobedience of parents.» Then the Messenger of Allah ﷺ sat up, as he had been reclining, and said: «And bearing false witness – or false speech.» And the Messenger of Allah ﷺ kept repeating it until we thought: Would that he would stop (out of compassion towards him).",
              },
              {
                title: "Reminder",
                body: "We have quoted above the hadith of Abu Juhayfah (may Allah be pleased with him), according to which the Prophet ﷺ said: «I do not eat reclining.»",
              },
              {
                title: "Allah has made me a noble slave; He has not made me a stubborn tyrant",
                source: "Abdullah ibn Bisr رضي الله عنه (Abu Dawud and Ibn Majah; sahih — al-Albani)",
                body: "It was narrated that Abdullah ibn Bisr said: I gave the Prophet ﷺ a [roast] sheep, and the Messenger of Allah ﷺ knelt on his knees and ate. A Bedouin said: What is this manner of sitting? He said: «Allah has made me a noble slave; He has not made me a stubborn tyrant.»",
              },
            ],
          },
        ],
      },
      {
        id: "sweat-perfume",
        title: "His sweat and perfume",
        icon: "18",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "The sweat of the Prophet ﷺ",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-perfume.jpg",
                alt: "Illustration of a perfume bottle",
                title: "Fragrance",
                caption: "His sweat was more fragrant than musk.",
              },
              {
                src: "seerah-musk.jpg",
                alt: "Illustration of musk perfume",
                title: "Perfume",
                caption: "Of worldly pleasures, women and perfume have been made dear to me.",
              },
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "I have never touched any silk or brocade that was softer than the…",
                source: "Anas رضي الله عنه (al-Bukhari and Muslim)",
                body: "Al-Bukhari and Muslim narrated that Anas (may Allah be pleased with him) said: I have never touched any silk or brocade that was softer than the hand of the Prophet ﷺ, and I have never smelled any fragrance or sweat that was better than the fragrance or sweat of the Prophet ﷺ.",
              },
              {
                title: "The Messenger of Allah ﷺ went out to al-Bat-ha at midday and did…",
                source: "Abu Juhayfah رضي الله عنه (al-Bukhari)",
                body: "Al-Bukhari narrated that Abu Juhayfah (may Allah be pleased with him) said: The Messenger of Allah ﷺ went out to al-Bat-ha at midday and did wudu, then he prayed Zuhr with two rakahs and Asr with two rakahs, with a stick in front of him and people passing beyond it. The people began to take hold of his hands and wipe their faces with them. I took hold of his hand and laid it against my face, and found it to be cooler than snow, and more fragrant than musk.",
              },
              {
                title: "I prayed with the Messenger of Allah ﷺ, then he went out to his…",
                source: "Jabir ibn Samurah رضي الله عنه (Muslim)",
                body: "Muslim narrated that Jabir ibn Samurah (may Allah be pleased with him) said: I prayed with the Messenger of Allah ﷺ, then he went out to his family, and I went out with him. He was met by some boys, and he began to pat their cheeks, one by one. As for me, he patted my cheek, and I found his hand to be cool or fragrant, as if he had brought it out from the vessel of a perfume seller.",
              },
              {
                title: "The vessel of a perfume seller",
                body: "The phrase translated here as the vessel of a perfume seller refers to the container in which the perfume seller prepares his perfume.",
              },
              {
                title: "The Messenger of Allah ﷺ was white with a reddish tint, as if his…",
                source: "Anas رضي الله عنه (Muslim)",
                body: "Muslim narrated that Anas said: The Messenger of Allah ﷺ was white with a reddish tint, as if his sweat was pearls… I have never smelled any musk or amber that was better than the fragrance of the Messenger of Allah ﷺ.",
              },
              {
                title: "In fact, people could tell that the Prophet was approaching by his…",
                source: "Jabir ibn Abdullah رضي الله عنه (ad-Darimi)",
                body: "In fact, people could tell that the Prophet ﷺ was approaching by his fragrance which could be smelled from afar. Ad-Darimi narrated from Jabir ibn Abdillah (may Allah be pleased with him) that the Prophet ﷺ would not walk on any path and be followed by someone, but that person would know that he had passed that way because of the fragrance of his sweat.",
              },
              {
                title: "O Umm Sulaym, what are you doing?",
                source: "Anas ibn Malik رضي الله عنه — Umm Sulaym (Muslim)",
                body: "They used to collect his sweat and use it as a perfume. Muslim narrated that Anas ibn Malik (may Allah be pleased with him) said: The Prophet ﷺ came to visit us and took a siesta in our house. My mother came with a bottle, and started to collect his sweat in it. The Prophet ﷺ woke up and said: «O Umm Sulaym, what are you doing?» She said: [Collecting] your sweat; we put it in our perfume, for it is the most fragrant of perfumes.",
              },
            ],
          },
          {
            type: "heading",
            title: "The perfume of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Of worldly pleasures, women and perfume have been made dear to me…",
                source: "Ahmad and Abu Dawud; sahih — al-Albani",
                body: "The Prophet ﷺ loved perfume so much that he said: «Of worldly pleasures, women and perfume have been made dear to me, and my delight is in prayer.»",
              },
              {
                title: "I have never touched any silk or brocade that was softer than the…",
                source: "Anas ibn Malik رضي الله عنه",
                body: "Having a pleasant fragrance was one of his characteristics, even if he had not put on perfume. It was narrated that Anas ibn Malik (may Allah be pleased with him) said: I have never touched any silk or brocade that was softer than the hand of the Prophet ﷺ, and I have never smelled any fragrance or sweat that was better than the fragrance or sweat of the Prophet ﷺ.",
              },
              {
                title: "If the Messenger of Allah ﷺ passed through one of the streets of…",
                source: "Anas — streets of Madinah (Abu Ya‘la and al-Bazzar; sahih isnad — Ibn Hajar)",
                body: "He could be recognized by his fragrant smell as he came and went. Abu Ya‘la and al-Bazzar narrated – and the isnad was classed as sahih by Ibn Hajar – that Anas said: If the Messenger of Allah ﷺ passed through one of the streets of Madinah, the fragrance of musk could be detected from him, and people would say: The Messenger of Allah ﷺ has passed by. Hence he disliked any unpleasant smell to be noticed from him, to the extent that he would refrain from eating many permissible things, such as garlic, onions, leeks and similar foods that have unpleasant smells.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Not pride",
            body: "The fact that he wore perfume and loved it indicates that wearing perfume does not come under the heading of pride; rather it may be recommended, such as when beautifying oneself for prayer, praying in congregation, and so on. It is good for a woman to wear perfume for her husband, and for a husband to wear perfume for his wife. It is also good for scholars to wear perfume, so that people will develop respect for knowledge, and for other people.",
          },
          {
            type: "note",
            tone: "info",
            title: "Situations in which it is more important to wear perfume",
            body: "It is more important for men to wear perfume on occasions such as Friday, Eid, when entering ihram, when attending prayers in congregation, reading Quran, seeking knowledge and remembering Allah (dhikr). It is more important for both men and women when engaging in marital relations, because it comes under the heading of showing kindness to one another.",
          },
          {
            type: "note",
            tone: "warning",
            title: "Women going out with perfume",
            body: "It is not permissible for a woman to go out wearing perfume in the streets or among men. A stern warning has been narrated concerning that, as the Prophet ﷺ said: «Any woman who puts on perfume and passes by people so that they may smell her fragrance, is a zaniyah (adultress).» Narrated by an-Nasai; classed as hasan by al-Albani.",
          },
        ],
      },
      {
        id: "names",
        title: "Names of the Prophet ﷺ",
        icon: "19",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "The names of the Prophet ﷺ",
          },
          {
            type: "figure",
            src: "seerah-book.jpg",
            alt: "Illustration of an open book",
            title: "Names",
            caption: "Muhammad, Ahmad, al-Mahi, al-Hashir, al-Aqib.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah ﷺ said: «I have several names",
                source: "Jubayr ibn Mut’im رضي الله عنه (Agreed upon)",
                body: "It was narrated that Jubayr ibn Mut’im (may Allah be pleased with him) said: The Messenger of Allah ﷺ said: «I have several names. I am Muhammad, and I am Ahmad, and I am al-Mahi (the eraser) by means of whom Allah erases disbelief, and I am al-Hashir (the gatherer) at whose feet the people will be gathered, and I am al-Aqib (the last) after whom there will be no other.»",
              },
              {
                title: "Muhammad",
                body: "With regard to the name Muhammad (meaning praiseworthy), it is because he has many qualities for which he is praised, and this form is more emphatic than the form Mahmoud (also meaning praiseworthy), by way of emphasizing the meaning.",
              },
              {
                title: "The name Ahmad is also derived from the root al-hamd",
                source: "Ahmad",
                body: "The name Ahmad is also derived from the root al-hamd (praise). Thus the first of these two names, Muhammad, indicates that he is praiseworthy, and the second name, Ahmad, indicates that he is the one who praises his Lord (Glorified and Exalted be He) more than anyone else.",
              },
              {
                title: "Al-Mahi (the eraser)",
                body: "With regard to the name al-Mahi (the eraser), he is the one by means of whom Allah erases disbelief (kufr), for disbelief was never erased by anyone as it was erased by the Prophet ﷺ. He was sent at a time when all the people on earth were disbelievers, except for the remnants of the People of the Book, and they were either idol worshippers, Jews who were subject to divine wrath, Christians who had gone astray, Sabians who acknowledged no Lord and no resurrection, star worshippers, fire worshippers, and others. At that time, Allah (Glorified and Exalted be He) looked at the people of earth and despised them all, Arabs and non-Arabs alike, except for a few remnants who followed what was left of the true religion. By means of him, Allah helped the earth and mankind; by means of him, He dispelled the darkness and revived mankind after they had been (spiritually) dead. By means of him, He guided people and brought them forth from misguidance, taught them knowledge and dispelled their ignorance, and opened blind eyes, deaf ears and sealed hearts, until the religion of Allah prevailed over all other religions, and His religion reached the ends of the earth, travelling to every land on which the sun rises.",
              },
              {
                title: "Al-Hashir (the gatherer)",
                body: "Al-Hashir (the gatherer) means the one who will be gathered before the people, as it is mentioned in another hadith: «I will be the first one for whom the earth [the grave] will be split open.» Narrated by al-Bukhari. What is meant is that they will be gathered after him, or they will follow him.",
              },
              {
                title: "Al-Aqib (the last)",
                body: "Al-Aqib (the last) means the Prophet who came after all the other prophets. So he is the last, the final Prophet, and there will be no prophet after him.",
              },
              {
                title: "I met the Prophet ﷺ in one of the streets of Madinah, and he said: «I…",
                source: "Hudhayfah رضي الله عنه (at-Tirmidhi in ash-Shama’il; hasan — al-Albani)",
                body: "It was narrated that Hudhayfah said: I met the Prophet ﷺ in one of the streets of Madinah, and he said: «I am Muhammad, and I am Ahmad, and I am the Prophet of Mercy and the Prophet of Repentance, and I am al-Muqaffi (the last in succession), and I am al-Hashir (the gatherer), the Prophet of Battles.»",
              },
              {
                title: "The Prophet of Mercy",
                body: "«The Prophet of Mercy»: that is, the one whom Allah sent with mercy. Allah ﷻ says: {And We have not sent you, [O Muhammad], except as a mercy to the worlds} [al-Anbiya 21:107]. Through him, Allah showed mercy to all of creation, thus he was sent as a mercy to his ummah and as a mercy to the worlds.",
              },
              {
                title: "The Prophet of Repentance",
                body: "«The Prophet of Repentance»: that is, the one through whose guidance a person comes to repent and turns to his Lord.",
              },
              {
                title: "Al-Muqaffi (the last in succession)",
                body: "«Al-Muqaffi (the last in succession)», who followed in the footsteps of the prophets who came before him, so he was the last of them and the final Prophet.",
              },
              {
                title: "The Prophet of Battles",
                body: "«The Prophet of Battles», who was sent to strive against the enemies of Allah in jihad and in the unprecedented battles that took place and will take place between his ummah and the disbelievers.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Ta-Ha and Ya-Seen",
            body: "Ta-Ha and Ya-Seen are not among the names of the Prophet ﷺ, and they are not mentioned in any sound report or from any of the early generations (the salaf). The evidence that is given to support this idea is an invalid hadith, “I have ten names before my Lord, among which are Ta-Ha and Ya-Seen.” Ibn al-Qayyim said: With regard to what the common folk say, that Ya-Seen and Ta-Ha are among the names of the Prophet ﷺ, that is not correct. This is not mentioned in any sahih, hasan or mursal hadith, or in any report from a Sahabi. Rather these are letters [that appear at the beginning of some surahs], like Alif-Lam-Meem, or Ha-Meem, or Alif-Lam-Ra, and so on.",
          },
        ],
      },
      {
        id: "eating-drinking",
        title: "His manner of eating and drinking",
        icon: "20",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "How the Prophet ﷺ ate",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-food.jpg",
                alt: "Illustration of dates and a cup of water",
                title: "Eating",
                caption: "One third for food, one third for drink, and one third for breathing.",
              },
              {
                src: "seerah-drink-vessel.jpg",
                alt: "Illustration of a cup and waterskin",
                title: "Drinking",
                caption: "Three draughts; do not breathe into the vessel.",
              },
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah set an important guideline with regard to…",
                source: "Guideline for the stomach (Ahmad; at-Tirmidhi — sahih)",
                body: "The Messenger of Allah ﷺ set an important guideline with regard to eating, which is his words: «The son of Adam fills no vessel worse than his stomach. Sufficient for the son of Adam is a few mouthfuls to keep him standing upright. But if he must do that, then one third for food, one third for drink, and one third for breathing.»",
              },
              {
                title: "The Muslim eats in one stomach whereas the disbeliever eats in seven…",
                source: "Abu Hurayrah رضي الله عنه (Agreed upon)",
                body: "It was narrated that Abu Hurayrah رضي الله عنه said: The Messenger of Allah ﷺ said: «The Muslim eats in one stomach whereas the disbeliever eats in seven stomachs.»",
              },
            ],
          },
          {
            type: "heading",
            title: "Saying Bismillah when beginning to eat and saying Alhamdu Lillah after eating",
          },
          {
            type: "list",
            items: [
              {
                title: "When one of you eats, let him mention the name of Allah, and if he…",
                source: "Aisha رضي الله عنها (Abu Dawud; sahih — al-Albani)",
                body: "It was narrated from Aisha رضي الله عنها that the Messenger of Allah ﷺ said: «When one of you eats, let him mention the name of Allah, and if he forgets to mention the name of Allah in the beginning, then let him say, Bismillahi awwalahu wa aakhirahu (In the name of Allah at the beginning and the end).»",
              },
              {
                title: "Say Bismillah, eat with your right hand, and eat from what is…",
                source: "Umar ibn Abi Salamah رضي الله عنه (Agreed upon)",
                body: "It was narrated that Umar ibn Abi Salamah رضي الله عنه said: I ate with the Prophet ﷺ and he said: «Say Bismillah, eat with your right hand, and eat from what is directly in front of you.»",
              },
              {
                title: "When finishing eating, he would say: «Alhamdu Lillahi katheeran…",
                source: "After eating (al-Bukhari)",
                body: "When finishing eating, he would say: «Alhamdu Lillahi katheeran tayyiban mubarakan fihi ghayra makfiyyin wa laa muwadda‘in wa laa mustaghnan anhu rabbana (Praise be to Allah, much good and blessed praise; no one can do without [His blessings], O our Lord).» Narrated by al-Bukhari. Or he would say: «Alhamdu Lillah alladhi kafana wa arwana ghayra makfiyyin wa laa makfur (Praise be to Allah Who has sufficed us and quenched our thirst. no one can do without [His blessings] or be ungrateful for them).» Narrated by al-Bukhari.",
              },
              {
                title: "Allah is pleased with a slave who eats food then praises Him for it…",
                source: "Anas رضي الله عنه (Muslim)",
                body: "It was narrated from Anas رضي الله عنه that the Prophet ﷺ said: «Allah is pleased with a slave who eats food then praises Him for it, or drinks a drink and praises Him for it.»",
              },
              {
                title: "Right hand",
                body: "It is Sunnah to eat with the right hand, and to eat from what is directly in front of one. It is narrated from the Prophet ﷺ that he said: «When one of you eats, let him eat with his right hand, and when he drinks, let him drink with his right hand, for the Shaytan eats with his left hand and drinks with his left hand.» Narrated by Muslim.",
              },
              {
                title: "When the Prophet ﷺ ate food, he would lick his three fingers",
                source: "Anas ibn Malik رضي الله عنه (Muslim)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: When the Prophet ﷺ ate food, he would lick his three fingers. Narrated by Muslim. We have noted above how the Prophet ﷺ sat whilst eating.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet ﷺ refrained from eating some foods",
          },
          {
            type: "list",
            items: [
              {
                title: "… but it is not found in the land of my people, and I find it…",
                source: "Lizard (Agreed upon)",
                body: "The Prophet ﷺ did not eat lizard, and he gave us the reason for that: «… but it is not found in the land of my people, and I find it off-putting.»",
              },
              {
                title: "No, but I dislike its smell",
                source: "Garlic — Abu Ayub al-Ansari رضي الله عنه (Ahmad; sahih — al-Arna’ut)",
                body: "He ﷺ did not like to eat garlic, because of its smell. It was narrated from Abu Ayub al-Ansari رضي الله عنه that when the Messenger of Allah ﷺ ate food, he would send the leftovers to Abu Ayub. One day, a pot in which there was garlic was brought to him, and he sent it [to Abu Ayub]. Abu Ayub said: O Messenger of Allah, is it haram? He said to him: «No, but I dislike its smell.»",
              },
            ],
          },
          {
            type: "heading",
            title: "What the Prophet ﷺ would do when food was offered to him",
          },
          {
            type: "list",
            items: [
              {
                title: "Did not reject food",
                body: "The Prophet ﷺ did not reject any food that was offered to him. He was not offered any food but he would eat it, unless he found it off-putting, in which case he would refrain from eating it.",
              },
              {
                title: "“The Prophet ﷺ never criticized any food",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari and Muslim)",
                body: "It was narrated from Abu Hurayrah رضي الله عنه that he said: “The Prophet ﷺ never criticized any food. If he liked it, he would eat it, and if he did not like it, he would leave it.”",
              },
            ],
          },
          {
            type: "heading",
            title: "How the Messenger of Allah ﷺ drank",
          },
          {
            type: "figure",
            src: "seerah-drink-vessel.jpg",
            alt: "Illustration of a drinking cup and waterskin",
            title: "How he drank",
            caption: "Drink in three draughts; do not drink from the mouth of the waterskin.",
          },
          {
            type: "list",
            items: [
              {
                title: "It is more quenching, more healthy and more enjoyable",
                source: "Three draughts — Anas ibn Malik رضي الله عنه (al-Bukhari and Muslim)",
                body: "He ﷺ used to drink in three draughts. It was narrated from Anas ibn Malik (may Allah be pleased with him) that the Messenger of Allah ﷺ used to breathe three times whilst drinking. Narrated by al-Bukhari and Muslim. According to a report in Muslim, he said: «It is more quenching, more healthy and more enjoyable.»",
              },
              {
                title: "When one of you drinks, let him not breathe into the vessel",
                source: "Not breathing into the vessel (Agreed upon)",
                body: "He forbade breathing into the vessel, as he said: «When one of you drinks, let him not breathe into the vessel.»",
              },
              {
                title: "What is meant by not breathing into the vessel is moving the cup away…",
                source: "Ibn al-Qayyim رحمه الله",
                body: "Ibn al-Qayyim (may Allah have mercy on him) said: What is meant by not breathing into the vessel is moving the cup away from the mouth, breathing outside the cup, then resuming drinking.",
              },
              {
                title: "The scholars",
                body: "The scholars said: The prohibition on breathing into the vessel is for the sake of good manners, to avoid making the vessel dirty or giving it a bad smell, and to prevent anything falling into it from the mouth or nose, and so on.",
              },
              {
                title: "One of the issues with drinking in one draught is the fear that it…",
                source: "Ibn al-Qayyim — one draught",
                body: "Ibn al-Qayyim said: One of the issues with drinking in one draught is the fear that it may cause choking, if the oesophagus becomes blocked because of too much water coming to it, thus causing the person to choke on it. But if he takes the time to breathe, then drink, he will be safe from that.",
              },
              {
                title: "This is the best and safest way, and is the least likely to cause any…",
                source: "Ibn Hajar",
                body: "Ibn Hajar said: This is the best and safest way, and is the least likely to cause any trouble.",
              },
            ],
          },
          {
            type: "heading",
            title: "Drinking from the mouth of the waterskin",
          },
          {
            type: "list",
            items: [
              {
                title: "Many hadiths forbid it",
                body: "There are also many hadiths which forbid drinking from the mouth of the waterskin; these include the following:",
              },
              {
                title: "The Messenger of Allah ﷺ forbade drinking from the mouth of the…",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari)",
                body: "The report narrated by al-Bukhari from Abu Hurayrah (may Allah be pleased with him), who said: The Messenger of Allah ﷺ forbade drinking from the mouth of the waterskin.",
              },
              {
                title: "The Messenger of Allah ﷺ forbade drinking from the mouths of…",
                source: "Abu Saeed al-Khudri رضي الله عنه (as-Sahihayn)",
                body: "In as-Sahihayn it is narrated that Abu Saeed al-Khudri (may Allah be pleased with him) said: The Messenger of Allah ﷺ forbade drinking from the mouths of waterskins.",
              },
              {
                title: "What may be a valid excuse for doing that is if the waterskin is…",
                source: "Al-Iraqi — excuse",
                body: "Al-Iraqi said: What may be a valid excuse for doing that is if the waterskin is hanging up, and the one who needs to drink cannot find a vessel easily, and it is not possible for him to take the water in his cupped hand. In that case, it is not disliked (makruh). We may interpret the hadiths mentioned in this way.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "Drinking whilst standing",
            body: "The Prophet ﷺ forbade drinking whilst standing, as he said: «No one of you should drink whilst standing.» Narrated by Muslim. But it is also proven that he drank whilst standing. It was narrated that Ibn Abbas (may Allah be pleased with him) said: I brought water to the Messenger of Allah ﷺ and he drank Zamzam whilst standing. The scholars reconciled these reports by noting that the prohibition may be understood as meaning that it is disliked (makruh), and the Prophet ﷺ drank whilst standing to show that it is permissible.",
          },
          {
            type: "qa",
            question:
              "Does this hadith apply to drinking from cans and small bottles that contain juices and various kinds of drinks, or must they be emptied into another vessel?",
            answer:
              "if we look at the reason why drinking from the mouth of the waterskin is not allowed, we will see that this reason is not applicable to these modern containers, because only one person drinks from them, and no one else will drink from the container after him, such that it could be off-putting. The matter of choking, or spilling some of it onto his clothes, is also not applicable in this case, and neither is the issue of finding insects or dirt in the container.",
          },
          {
            type: "heading",
            title: "The reasons for the prohibition on drinking from the mouth of the vessel include the following:",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "There is no guarantee that vermin did not enter the waterskin with the water, and may enter the drinker’s mouth without him realizing.",
              "The one who drinks from the mouth of the waterskin may find that too much water comes out at once, more than he needs, and there is no guarantee that he will not choke.",
            ],
          },
          {
            type: "heading",
            title: "The condiment of the Prophet ﷺ",
          },
          {
            type: "figure",
            src: "seerah-vinegar-oil.jpg",
            alt: "Illustration of vinegar, olive oil and bread",
            title: "Condiment",
            caption: "«What a good condiment vinegar is.» Olive oil from a blessed tree.",
          },
          {
            type: "list",
            items: [
              {
                title: "Idam",
                body: "The Arabic word idam (translated here as condiment) refers to anything that is eaten with bread, no matter what it is.",
              },
              {
                title: "What a good condiment vinegar is",
                source: "Aisha رضي الله عنها (Muslim)",
                body: "It was narrated that Aisha (may Allah be pleased with her) said: The Messenger of Allah ﷺ said: «What a good condiment vinegar is.»",
              },
              {
                title: "Do you have anything to eat?",
                source: "Umm Hani bint Abi Talib رضي الله عنها (at-Tirmidhi — hasan)",
                body: "It was narrated that Umm Hani bint Abi Talib (may Allah be pleased with her) said: The Messenger of Allah ﷺ came in and said: «Do you have anything to eat?» I said: No, except some dry bread and vinegar. The Prophet ﷺ said: «Bring it, for a house in which there is vinegar is not lacking in condiments.»",
              },
              {
                title: "What good condiment vinegar is, what a good condiment vinegar is",
                source: "Jabir رضي الله عنه (Muslim)",
                body: "Muslim narrated from Jabir (may Allah be pleased with him) that the Messenger of Allah ﷺ asked his family for some condiment (to eat with bread), and they said: We have nothing but vinegar. So he called for it, and began to eat it, and said: «What good condiment vinegar is, what a good condiment vinegar is.» Jabir said: I have always liked vinegar since I heard that from the Prophet of Allah ﷺ.",
              },
              {
                title: "Eat olive oil and apply it to your skin and hair, for it comes from a…",
                source: "Abu Usayd رضي الله عنه (at-Tirmidhi; hasan — al-Albani)",
                body: "It was narrated that Abu Usayd (may Allah be pleased with him) said: The Prophet ﷺ said: «Eat olive oil and apply it to your skin and hair, for it comes from a blessed tree.»",
              },
              {
                title: "A tailor invited the Messenger of Allah ﷺ to a meal that he had made",
                source: "Anas ibn Malik رضي الله عنه — squash (Agreed upon)",
                body: "It was narrated that Anas ibn Malik (may Allah be pleased with him) said: A tailor invited the Messenger of Allah ﷺ to a meal that he had made. Anas said: I went with the Messenger of Allah ﷺ to that meal, and the man offered the Messenger of Allah ﷺ barley bread and a broth in which there was squash and dried, salted meat. Anas said: I saw the Prophet ﷺ seeking out the pieces of squash in the dish, and I have always liked squash since that day.",
              },
            ],
          },
          {
            type: "heading",
            title: "Fruit eaten by the Prophet ﷺ",
          },
          {
            type: "figureRow",
            items: [
              {
                src: "seerah-dates-fruit.jpg",
                alt: "Illustration of dates, cucumber and melon",
                title: "Fruit",
                caption: "Cucumber and melon with fresh dates.",
              },
              {
                src: "seerah-date-palms.jpg",
                alt: "Illustration of date palms",
                title: "Dates",
                caption: "Fresh dates balanced with cool fruits.",
              },
            ],
          },
          {
            type: "list",
            items: [
              {
                title: "The Prophet ﷺ used to eat cucumber with fresh dates",
                source: "Abdullah ibn Ja’far رضي الله عنه (Agreed upon)",
                body: "It was narrated that Abdullah ibn Ja’far رضي الله عنه said: The Prophet ﷺ used to eat cucumber with fresh dates.",
              },
              {
                title: "What is meant",
                body: "What is meant by his eating cucumber with fresh dates is that he used to eat them together, at the same time.",
              },
              {
                title: "Used to eat melon with fresh dates",
                source: "Aisha رضي الله عنها (Abu Dawud and at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated from Aisha رضي الله عنها that the Prophet ﷺ used to eat melon with fresh dates.",
              },
              {
                title: "We balance the heat of this with the cold of this, and we balance the…",
                source: "Balancing heat and cold (Abu Dawud; sahih — al-Albani)",
                body: "A report narrated by Abu Dawud explains that by noting that the Prophet ﷺ said: «We balance the heat of this with the cold of this, and we balance the cold of this with the heat of this.»",
              },
            ],
          },
          {
            type: "heading",
            title: "The drink of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "The drinks that the Messenger of Allah ﷺ liked best were those that…",
                source: "Aisha رضي الله عنها (Ahmad and an-Nasai in al-Kubra; sahih — al-Albani)",
                body: "It was narrated that Aisha رضي الله عنها said: The drinks that the Messenger of Allah ﷺ liked best were those that were sweet and cold.",
              },
              {
                title: "Sweet",
                body: "“Sweet” refers to water mixed with something else, such as raisins and honey.",
              },
              {
                title: "As for the drink that combines two characteristics, sweetness and…",
                source: "Ibn al-Qayyim رحمه الله",
                body: "Ibn al-Qayyim رحمه الله said: As for the drink that combines two characteristics, sweetness and coolness, that is the most beneficial for the body and is one of the main ways of maintaining good health. It is good for well-being and physical strength, and for the liver and the heart. If it combines these two characteristics, it will provide nourishment and will reach everywhere in the body.",
              },
            ],
          },
        ],
      },
      {
        id: "speaking",
        title: "Speaking, laughing, smiling and joking",
        icon: "21",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "The speech of the Prophet ﷺ",
          },
          {
            type: "figure",
            src: "seerah-book.jpg",
            alt: "Illustration of an open book",
            title: "Speech & poetry",
            caption: "He spoke clearly, making each word distinct.",
          },
          {
            type: "list",
            items: [
              {
                title: "The Messenger of Allah ﷺ did not speak as fast as you do; rather he…",
                source: "Aisha رضي الله عنها (at-Tirmidhi — sahih)",
                body: "It was narrated that Aisha رضي الله عنها said: The Messenger of Allah ﷺ did not speak as fast as you do; rather he would speak clearly, making each word so distinct that the one who was sitting with him would be able to memorize his words.",
              },
              {
                title: "What is meant",
                body: "He did not speak quickly, meaning that he did not speak hastily, with one word running into another, as many people do. The purpose behind that was to be deliberate in speech and ensure that others understood; because he spoke so slowly, the one who sat with him or listened to him could memorize what he said, because his words were so few and so clear.",
              },
              {
                title: "The Messenger of Allah ﷺ would repeat his words three times, so that…",
                source: "Anas ibn Malik رضي الله عنه (at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: The Messenger of Allah ﷺ would repeat his words three times, so that they would be understood. This was his way when greeting people, seeking permission to enter, and in other situations.",
              },
            ],
          },
          {
            type: "heading",
            title: "What the Prophet ﷺ quoted of poetry",
          },
          {
            type: "list",
            items: [
              {
                title: "The one you did not ask for news will bring you news",
                source: "Aisha رضي الله عنها — Ibn Rawahah (at-Tirmidhi — sahih)",
                body: "It was narrated from al-Miqdam ibn Shurayh, from his father, from Aisha رضي الله عنها: It was said to her: Did the Messenger of Allah ﷺ quote any poetry? She said: He used to quote the poetry of Ibn Rawahah; he quoted his words: «The one you did not ask for news will bring you news.»",
              },
              {
                title: "It – meaning poetry – was not in his nature, and he was not good at it",
                source: "Ibn Katheer رحمه الله — Ya-Seen 36:69",
                body: "With regard to the verse, {And We did not give Prophet Muhammad, knowledge of poetry, nor is it befitting for him} [Ya-Seen 36:69], Ibn Katheer رحمه الله said: It – meaning poetry – was not in his nature, and he was not good at it.",
              },
              {
                title: "The truest word ever spoken by a poet is the words of Labeed…",
                source: "Abu Hurayrah رضي الله عنه — Labeed (Agreed upon)",
                body: "It was narrated that Abu Hurayrah رضي الله عنه said: The Messenger of Allah ﷺ said: «The truest word ever spoken by a poet is the words of Labeed: ‘Everything except Allah is false.’»",
              },
              {
                title: "Labeed",
                body: "Labeed was Labeed ibn Rabeeah al-Aamiri. He came to the Prophet ﷺ with the delegation of his people. He was a man of dignity and prominence during the Jahiliyyah and after Islam came. He settled in Kufah and died in 41 AH. He was one of the most eloquent of the Arabs, and one of their poets.",
              },
              {
                title: "Tell me more,",
                source: "Umayyah ibn Abi’s-Salt (Muslim)",
                body: "It was narrated from Amr ibn ash-Shareed that his father said: I was riding behind the Prophet ﷺ and I recited for him one hundred lines of the poetry of Umayyah ibn Abi’s-Salt ath-Thaqafi. Every time I recited a line, the Prophet ﷺ said: «Tell me more,» until I recited one hundred lines for him. And the Prophet ﷺ said: «He was almost a Muslim.»",
              },
              {
                title: "Umayyah",
                body: "The poet Umayyah lived to see the battle of Badr, and he eulogized those of the disbelievers who were killed in that battle. Later on, he died in 9 AH. He did not become Muslim.",
              },
              {
                title: "You are no more than a finger that bled; it was in Allah’s cause that…",
                source: "Jundub ibn Sufyan al-Bajali رضي الله عنه (al-Bukhari and Muslim)",
                body: "Al-Bukhari and Muslim narrated that Jundub ibn Sufyan al-Bajali رضي الله عنه said: A stone struck the finger of the Messenger of Allah ﷺ and it bled, then he said [in verse]: «You are no more than a finger that bled; it was in Allah’s cause that you suffered what you suffered.»",
              },
              {
                title: "I am the Prophet and no lie; I am the son of Abd al-Muttalib",
                source: "Al-Bara ibn Azib رضي الله عنه (as-Sahihayn)",
                body: "In as-Sahihayn it is narrated that al-Bara ibn Azib رضي الله عنه said: A man said to him: Did you flee from around the Messenger of Allah ﷺ, O Abu Umarah? He said: No, by Allah, the Messenger of Allah ﷺ never fled; rather the vanguard fled. Hawazin shot arrows at them when the Messenger of Allah ﷺ was on his mule, and Abu Sufyan ibn al-Harith ibn Abd al-Muttalib was holding onto its reins, whilst the Messenger of Allah ﷺ was saying (in verse): «I am the Prophet and no lie; I am the son of Abd al-Muttalib.»",
              },
              {
                title: "With regard to the Prophet describing himself as the son of Abd…",
                source: "Son of Abd al-Muttalib",
                body: "With regard to the Prophet ﷺ describing himself as the son of Abd al-Muttalib in this line of verse, that was because prior to that, it was widely known among the people that there would emerge from the progeny of Abd al-Muttalib a man who would call the people to Allah; Allah would guide people at his hands, and he would be the last of the prophets. Therefore he described himself as the son of Abd al-Muttalib so that those who were aware of the matter would remember it, as it was so well known among them.",
              },
              {
                title: "Let him be, O Umar, for these words will have a greater and swifter…",
                source: "Ibn Rawahah — Umrat al-Qada (at-Tirmidhi — sahih)",
                body: "It was narrated from Anas رضي الله عنه that the Prophet ﷺ entered Makkah during the made-up umrah (Umrat al-Qada), with Ibn Rawahah رضي الله عنه walking ahead of him, saying: “Get out of his way, O tribe of disbelievers! Today we fight you in defence of His revelation, Striking blows that will separate heads from bodies And make a friend forget about his close friend.” Umar said to him: O Ibn Rawahah, are you saying poetry in front of the Messenger of Allah ﷺ and in the sanctuary of Allah?! But the Prophet ﷺ said: «Let him be, O Umar, for these words will have a greater and swifter impact on them than shooting arrows.»",
              },
              {
                title: "Poetry as a weapon",
                body: "This story demonstrates that poetry is a powerful weapon in calling people to Allah, if it is used properly.",
              },
              {
                title: "I was present in a gathering with the Prophet ﷺ more than one hundred…",
                source: "Jabir ibn Samurah رضي الله عنه (at-Tirmidhi — sahih)",
                body: "It was narrated that Jabir ibn Samurah رضي الله عنه said: I was present in a gathering with the Prophet ﷺ more than one hundred times; his Companions would quote poetry, reminiscing about things that happened during the Jahiliyyah, whilst he remained silent, and sometimes he would smile with them.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Kinds of jihad in the modern era",
            body: "Kinds of jihad in the modern era include jihad in the form of words, articles, fatwas, spreading knowledge, spreading Tawhid (affirmation of Allah’s oneness), spreading sound understanding of Islam, defending the Messenger of Allah ﷺ, and telling people about him and about the Book of Allah.",
          },
          {
            type: "heading",
            title: "The laughter and smile of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Smiling at your brother is an act of charity",
                source: "Smiling is charity (at-Tirmidhi — hasan)",
                body: "The Prophet ﷺ enjoined smiling, and described it as one of the means of increasing reward. He ﷺ said: «Smiling at your brother is an act of charity.»",
              },
              {
                title: "Do not think little of any act of kindness, even if it is meeting…",
                source: "Abu Dharr رضي الله عنه (Muslim)",
                body: "It was narrated that Abu Dharr رضي الله عنه said: The Prophet ﷺ said: «Do not think little of any act of kindness, even if it is meeting your brother with a cheerful face.»",
              },
              {
                title: "I have never seen anyone who smiled more than the Messenger of Allah ﷺ",
                source: "Abdullah ibn al-Harith ibn Jaz رضي الله عنه (Ahmad and at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated from Abdullah ibn al-Harith ibn Jaz رضي الله عنه that he said: I have never seen anyone who smiled more than the Messenger of Allah ﷺ.",
              },
              {
                title: "The laugh of the Messenger of Allah ﷺ was no more than a smile",
                source: "Abdullah ibn al-Harith رضي الله عنه (Ahmad and at-Tirmidhi — sahih)",
                body: "It was narrated that Abdullah ibn al-Harith رضي الله عنه said: The laugh of the Messenger of Allah ﷺ was no more than a smile.",
              },
              {
                title: "The Messenger of Allah ﷺ never prevented me from entering, when I…",
                source: "Jareer رضي الله عنه (Agreed upon)",
                body: "It was narrated that Jareer said: The Messenger of Allah ﷺ never prevented me from entering, when I asked permission to enter, and every time he saw me, from the time I became Muslim, he smiled.",
              },
              {
                title: "Yes, he would remain silent for a long time, and his Companions would…",
                source: "Jabir ibn Samurah رضي الله عنه (Ahmad; sahih — al-Albani)",
                body: "Ahmad narrated from Jabir ibn Samurah رضي الله عنه that he was asked: Did you sit with the Messenger of Allah ﷺ? He said: Yes, he would remain silent for a long time, and his Companions would be quoting poetry and reminiscing about things that happened during the Jahiliyyah. They would laugh, and the Messenger of Allah ﷺ would smile when they laughed.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "Ibn Hajar",
            body: "Ibn Hajar said: What appears to be the case from many hadiths is that in most cases, the Prophet ﷺ would do no more than smile, but sometimes he would do more than that and laugh. What is disliked in terms of laughing is to do it a great deal or to go to extremes in laughing, because that detracts from dignity.",
          },
          {
            type: "heading",
            title: "The Prophet ﷺ would smile even at those who behaved badly with him",
          },
          {
            type: "list",
            items: [
              {
                title: "I was walking with the Messenger of Allah ﷺ and he was wearing a…",
                source: "Anas ibn Malik رضي الله عنه (al-Bukhari and Muslim)",
                body: "Al-Bukhari and Muslim narrated that Anas ibn Malik (may Allah be pleased with him) said: I was walking with the Messenger of Allah ﷺ and he was wearing a Najrani cloak with a thick border. A Bedouin caught up with him and grabbed him roughly by his cloak, and I could see the marks left on the neck of the Messenger of Allah ﷺ by the border of his cloak, because of the rough manner in which he grabbed him. Then he said: O Muhammad! Order that I be given some of the wealth of Allah that is with you! The Messenger of Allah ﷺ turned to him and smiled, then he ordered that he be given something.",
              },
            ],
          },
          {
            type: "heading",
            title: "The joking of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Joking",
                body: "The word translated here as joking refers to saying lighthearted things to someone else, without offending him.",
              },
              {
                title: "Yes, but I only say that which is true",
                source: "Abu Hurayrah رضي الله عنه (at-Tirmidhi in ash-Shama’il — sahih)",
                body: "The Prophet ﷺ used to joke with his Companions, but he would never say anything except the truth. It was narrated that Abu Hurayrah (may Allah be pleased with him) said: They said: O Messenger of Allah, you joke with us! He said: «Yes, but I only say that which is true.»",
              },
              {
                title: "O Abu Umayr, what happened to the nughayr?",
                source: "Anas ibn Malik رضي الله عنه — Abu Umayr (Agreed upon)",
                body: "It was narrated that Anas ibn Malik (may Allah be pleased with him) said: The Messenger of Allah ﷺ used to joke with us and say lighthearted things, to the extent that he would say to a little brother of mine: «O Abu Umayr, what happened to the nughayr?» The nughayr was a small bird like a sparrow [that the child kept as a pet].",
              },
              {
                title: "Zahir is our man in the desert, and we are his people in the city",
                source: "Zahir (Ahmad; isnad sahih — al-Arna’ut)",
                body: "It was also narrated from Anas (may Allah be pleased with him) that there was a man from the desert, whose name was Zahir; he used to bring gifts from the desert to the Prophet ﷺ, and the Prophet ﷺ would equip him if he wanted to go out on a campaign. The Prophet ﷺ said: «Zahir is our man in the desert, and we are his people in the city.» The Prophet ﷺ loved him, and he was an ugly man. One day the Prophet ﷺ came to him when he was selling his wares. He embraced him from behind, and he could not see him, so he said Who is this? Let me go! Then he turned around and recognized the Prophet ﷺ and he did not mind that his back was touching the Prophet’s chest, once he recognized him. The Prophet ﷺ started saying [jokingly]: «Who will buy this slave?» Zahir said: O Messenger of Allah, then by Allah you will find me unsellable! But the Prophet ﷺ said: «But with Allah you are not unsellable.» or he said: «With Allah you are valuable.»",
              },
              {
                title: "O Mother of So-and-so, no old woman will enter Paradise",
                source: "Old woman — al-Hasan (hasan — al-Albani in Mukhtasar ash-Shama’il)",
                body: "It was narrated that al-Hasan said: An old woman came to the Prophet ﷺ and said: O Messenger of Allah, pray to Allah to admit me to Paradise. He said: «O Mother of So-and-so, no old woman will enter Paradise.» She turned away weeping, so he said: «Tell her that she will not enter it as an old woman, for Allah (The Exalted) says: {Indeed, We have produced the women of Paradise in a [new] creation, And made them virgins, Devoted [to their husbands] and of equal age} [al-Waqi‘ah 56:35-37].»",
              },
              {
                title: "Urub",
                body: "The word urub (translated here as devoted to their husbands) refers to one who endears herself to her husband.",
              },
              {
                title: "Atrab",
                body: "The word atrab (translated here as of equal age) refers to those who are of the same age, namely thirty-three years.",
              },
              {
                title: "The Companions of the Messenger of Allah ﷺ were not idle or lazy",
                source: "Boundaries of joking — Abu Salamah (al-Bukhari in al-Adab al-Mufrad; hasan — al-Albani)",
                body: "Joking and lightheartedness are important, because they offer a kind of relaxation that reduces the pressures of life, but that is subject to the condition that this joking does not involve lying, scaring people or mocking religion, as Abu Salamah ibn Abd ar-Rahman said: The Companions of the Messenger of Allah ﷺ were not idle or lazy. They used to quote poetry and reminisce about things that happened during the Jahiliyyah, but if one of them was challenged or forced to compromise about some matter of his religion, his eyes would grow round and he would stare in anger.",
              },
              {
                title: "Yes, and the faith in their hearts was greater than a mountain",
                source: "Ibn Umar رضي الله عنه (Abd ar-Razzaq in al-Musannaf)",
                body: "Ibn Umar (may Allah be pleased with him) was asked: Did the Companions of the Messenger of Allah ﷺ laugh? He said: Yes, and the faith in their hearts was greater than a mountain.",
              },
              {
                title: "I saw them laughing together, but when night came they were like monks",
                source: "Bilal ibn Sa’d (Ibn Abi Shaybah in his Musannaf)",
                body: "Bilal ibn Sa’d said: I saw them laughing together, but when night came they were like monks.",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Lying in order to make people laugh",
            body: "It is not permissible to tell lies for the purpose of making people laugh, as is very common nowadays. The Prophet ﷺ said: «Woe to the one who speaks and lies in order to make people laugh; woe to him, woe to him, woe to him.» Narrated by Ahmad and Abu Dawud; classed as hasan by al-Albani.",
          },
        ],
      },
      {
        id: "sleeping",
        title: "Sleeping and waking up",
        icon: "22",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "How the Prophet ﷺ slept",
          },
          {
            type: "figure",
            src: "seerah-sleep.jpg",
            alt: "Illustration of a pillow and blanket",
            title: "Sleeping & waking",
            caption: "Right side; adhkar; siwak when waking.",
          },
          {
            type: "list",
            items: [
              {
                title: "What he slept on",
                keys: ["leather mat", "palm fibres"],
                body: "The Prophet ﷺ used to sleep on a leather mat sometimes, and sometimes on a mattress, or on a reed mat, or on the ground, or on a bed. His mattress was made of leather – which is tanned hide – stuffed with palm fibres. His pillow was also made of leather stuffed with palm fibres.",
              },
              {
                title: "As much sleep as he needed — no more",
                body: "He did not sleep more than he needed to, but he did not prevent himself from sleeping as much as he needed.",
              },
              {
                title: "They would not wake him",
                body: "When he slept, they would not wake him up until he was the one who woke up himself.",
              },
              {
                title: "Right hand under right cheek — bedtime dua",
                source: "Al-Bara ibn Azib رضي الله عنه (at-Tirmidhi — sahih)",
                keys: ["right hand", "right cheek"],
                body: "It was narrated from al-Bara ibn Azib رضي الله عنه that when the Prophet ﷺ went to bed, he would place his right hand under his right cheek and say: «Rabbiy qini adhaabaka yawma tab’athu ibadaka (My Lord, protect me from Your punishment on the Day You resurrect Your slaves).» According to another report: «… yawma tajma’u ibadaka (… On the Day You gather Your slaves).»",
              },
              {
                title: "At night vs just before dawn",
                source: "Abu Qatadah رضي الله عنه (Muslim)",
                keys: ["right side", "halted"],
                body: "It was narrated from Abu Qatadah رضي الله عنه that when the Prophet ﷺ halted at night, he would lie down on his right side, and when he halted just before dawn, he would set up his arm and rest his head on his hand.",
              },
              {
                title: "What “halted” means",
                keys: ["halted"],
                body: "The word translated above as halted refers to when one who is travelling by night stops to rest.",
              },
              {
                title: "Dua when going to bed and when waking",
                source: "Hudhayfah رضي الله عنه (Agreed upon)",
                body: "It was narrated that Hudhayfah رضي الله عنه said: When the Prophet ﷺ went to bed, he said: «Allahumma bismika amootu wa ahya (O Allah, in Your name I die and I live).» And when he woke up, he said: «Alhamdu Lillah alladhi ahyaanaa ba’da ma amaatanaa wa ilayhi in-nushur (Praise be to Allah who has brought us back to life after causing us to die, and to Him is the resurrection).»",
              },
              {
                title: "Praise for food, drink, sufficiency and shelter",
                source: "Anas ibn Malik رضي الله عنه",
                body: "It was narrated from Anas ibn Malik رضي الله عنه that when the Messenger of Allah ﷺ went to bed, he said: «Alhamdu Lillah alladhi at’amana wa saqaana wa kafana wa aawaana fakam mimman laa kafiya lahu wa laa mu’wi (Praise be to Allah, Who fed us and gave us to drink, and Who has sufficed us and has sheltered us, for how many have none to suffice them or shelter them).»",
              },
              {
                title: "The last three surahs before sleep",
                source: "Aisha رضي الله عنها (al-Bukhari)",
                keys: ["three times"],
                body: "It was narrated that Aisha رضي الله عنها said: When the Messenger of Allah ﷺ went to bed every night, he would put his cupped hands together, then blow into them, then recite into them Qul Huwa Allahu ahad, Qul a’oodhu bi Rabb il-Falaq and Qul a’oodhu bi Rabb in-Nas [i.e., the last three surahs of the Quran], then he would wipe his hands over as much of his body as he could, starting with his head and face, and the front part of his body. He would do that three times.",
              },
              {
                title: "Slept so soundly that he breathed deeply — then prayed without wudu",
                source: "Ibn Abbas رضي الله عنهما (Agreed upon)",
                keys: ["wudu"],
                body: "It was narrated from Ibn Abbas رضي الله عنهما that the Messenger of Allah ﷺ slept so soundly that he began to breathe deeply – and when he slept, he would breathe deeply. Then Bilal came to him and told him it was time to pray, so he got up and prayed, and did not do wudu.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "An-Nawawi رحمه الله",
            body: "An-Nawawi (may Allah have mercy on him) said: This was one of the characteristics of the Prophet ﷺ: when he slept lying down, that did not invalidate his wudu, because although his eyes slept, his heart did not sleep, so if his wudu had been invalidated, he would have felt it, unlike other people.",
          },
          {
            type: "note",
            tone: "info",
            title: "Sufyan ibn Uyaynah رحمه الله",
            body: "Sufyan ibn Uyaynah (may Allah have mercy on him) said: This was only for the Prophet ﷺ, because it was narrated to us that his eyes slept, but his heart did not sleep.",
          },
          {
            type: "heading",
            title: "Sleeping on one’s right side",
          },
          {
            type: "list",
            items: [
              {
                title: "Modern medicine and the right side",
                keys: ["right side"],
                body: "Modern medicine has proven that sleeping on the right side is best, because it is healthier and more comfortable, and enables the sleeper to rest properly.",
              },
              {
                title: "Why the right side is the correct position",
                keys: ["right side", "heart", "liver", "stomach"],
                body: "Sleeping on the right side is the correct position for sleep, because the left lung is smaller than the right, so [sleeping on the right side] is lighter for the heart, and the liver will be resting on something and will not be suspended, and the stomach will be resting comfortably on the liver. This makes it easier for the stomach to be emptied of digested food. Sleeping on the right side is also regarded as one of the most brilliant of medical procedures which makes the bronchial tubes more able to quickly expel mucous.",
              },
              {
                title: "Easier on the heart and blood flow",
                keys: ["right side", "heart"],
                body: "Sleeping on the right side also helps the blood to flow from the left ventricle of the heart to all parts of the body via the aorta in a manner that is easier on the heart, because all parts of the body will be lower than the heart or level with it.",
              },
            ],
          },
          {
            type: "heading",
            title: "The etiquette of sleep",
          },
          {
            type: "list",
            items: [
              {
                title: "Brushing off the bed before sleeping",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari and Muslim)",
                keys: ["izar", "Bismika Rabbiy"],
                body: "Brushing off the bed before sleeping, because of the hadith of Abu Hurayrah رضي الله عنه, who said: The Prophet ﷺ said: «When one of you goes to his bed, let him brush off his bed with the inside of his izar (lower garment), for he does not know what came onto it after he left it. Then let him say: ‘Bismika Rabbiy wada’tu janbi wa bika arfa’uhu, in amsakta nafsi farhamha wa in arsaltaha fahfazha bima tahfazu bihi ibadaka as-saliheen (In Your name, my Lord, I lie down, and in Your name I rise. If You should take my soul then have mercy on it, and if You should return my soul then protect it as You protect Your righteous slaves)’.»",
              },
              {
                title: "At-Teebi — what may have fallen onto the bed",
                source: "At-Teebi",
                body: "At-Teebi said: He does not know what may have fallen onto his bed after he left it, such as dust, dirt or vermin.",
              },
              {
                title: "Doing wudu before sleeping is recommended (mustahabb)",
                source: "Al-Bara ibn Azib رضي الله عنه (al-Bukhari and Muslim)",
                keys: ["mustahabb", "wudu"],
                body: "Doing wudu before sleeping is recommended (mustahabb) because the Messenger ﷺ said to al-Bara ibn Azib (may Allah be pleased with him): «When you go to your bed, do wudu as you do for prayer.»",
              },
              {
                title: "Sleeping on one’s right side, using the right arm as a pillow",
                keys: ["right side"],
                body: "Sleeping on one’s right side, using the right arm as a pillow, as mentioned above.",
              },
              {
                title: "Not lying on one’s stomach whilst sleeping",
                source: "Ibn Majah; sahih — al-Albani / Ahmad; hasan — al-Arna’ut",
                keys: ["stomach"],
                body: "Not lying on one’s stomach whilst sleeping, by night or by day, because of the report that the Prophet ﷺ said: «It is how the people of Hell lie down.» Narrated by Ibn Majah; classed as sahih by al-Albani. And he said: «It is a manner of lying down that Allah (Glorified and Exalted be He) despises.» Narrated by Ahmad. Al-Arna’ut said: It is hasan because of corroborating evidence.",
              },
              {
                title: "Reciting the adhkar for sleep before going to sleep",
                keys: ["adhkar"],
                body: "Reciting the adhkar for sleep before going to sleep. Some of them have been mentioned above; other adhkar that may be said when going to sleep include the following:",
              },
              {
                title: "Tasbeeh, tahmeed and takbeer — better than a servant",
                source: "Ali and Fatima رضي الله عنهما (Muslim)",
                keys: ["Tasbeeh", "tahmeed", "takbeer"],
                body: "Tasbeeh (saying SubhanAllah [Glory be to Allah]), tahmeed (saying Alhamdulillah [praise be to Allah]) and takbeer (saying Allahu akbar [Allah is Most Great]). The Prophet ﷺ said: to Ali and Fatima (may Allah be pleased with them), when they asked him for a servant to help them in the house: «Shall I not tell you of something that is better than what you asked for? When you go to your bed, then glorify Allah thirty-three times, praise Allah thirty-three times, and magnify Allah thirty-four times. That is better for you than a servant.»",
              },
              {
                title: "Surat al-Kafirun before sleep — a disavowal of shirk",
                source: "Farwah ibn Nawfal (Ahmad and at-Tirmidhi; sahih — al-Albani)",
                keys: ["Surat al-Kafirun", "shirk"],
                body: "It is also narrated that one should recite Surat al-Kafirun before going to sleep. It was narrated from Farwah ibn Nawfal that he came to the Prophet ﷺ and said: O Messenger of Allah, teach me something that I can say when I go to my bed. He said: «Recite {Qul yaa ayyuha’l-kaafiroon} [i.e., Surat al-Kafirun], for it is a disavowal of shirk.»",
              },
              {
                title: "As-Sajdah and al-Mulk before sleep",
                source: "Jabir (Ahmad and at-Tirmidhi; sahih — al-Albani)",
                keys: ["Surat al-Mulk"],
                body: "It was narrated from Jabir that the Prophet ﷺ would not sleep until he had recited {Alif-Laam-Meem tanzeel} [Surat as-Sajdah] and {Tabaarak alladhi bi yadihi’l-mulk} [Surat al-Mulk].",
              },
              {
                title: "If one wakes up in a state of alarm",
                source: "Ahmad and at-Tirmidhi — hasan",
                body: "If one wakes up in a state of alarm, the Sunnah is to say «A’oodhu bi kalimaat-illah il-taammati min ghadabihi wa iqabihi wa sharri ibadihi wa min hamazaat al-shayateeni wa an yahdurun (I seek refuge in the perfect words of Allah from His wrath and punishment, and the evil of His slaves and from the evil promptings of the devils and from their presence).»",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "The virtue of Surat al-Mulk",
            body: "At-Tirmidhi narrated, and classed the report as hasan, from Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said: «There is a surah in the Quran, thirty verses, which interceded for a man until he was forgiven. It is the surah {Tabaarak alladhi bi yadihi’l-mulk (Blessed is He in Whose Hand is dominion)} [i.e., Surat al-Mulk].»",
          },
          {
            type: "heading",
            title: "How the Prophet ﷺ woke up",
          },
          {
            type: "list",
            items: [
              {
                title: "Ibn al-Qayyim — the best of sleep and waking",
                source: "Ibn al-Qayyim رحمه الله",
                keys: ["siwak", "wudu"],
                body: "Ibn al-Qayyim رحمه الله said: The one who reflects on how the Prophet ﷺ slept and woke up will find that it is the best of sleep and the most beneficial for the body, limbs and faculties, for he used to sleep at the beginning of the night, then wake up at the beginning of the second half of the night. He would get up, clean his teeth with the siwak, do wudu and pray as much as Allah decreed for him. Thus his body, limbs and faculties would have their share of sleep and rest, and their share of physical exercise, in addition to abundant reward. This is in the best interests of both the heart and the body, in this world and the Hereafter. End quote.",
              },
              {
                title: "Dua when one wakes up",
                source: "Abu Hurayrah رضي الله عنه (at-Tirmidhi — hasan)",
                body: "It was narrated by at-Tirmidhi, who classed it as hasan, from Abu Hurayrah رضي الله عنه: «When one wakes up, let him say: ‘Alhamdu Lillah alladhi aafani fi jasadi wa radda alayya ruhi, wa adhina li bi dhikrihi (Praise be to Allah Who has granted me physical well-being, restored my soul to me, and permitted me to remember Him).’»",
              },
              {
                title: "Cleaning the teeth with the siwak",
                source: "Hudhayfah رضي الله عنه (al-Bukhari and Muslim)",
                keys: ["siwak"],
                body: "Cleaning the teeth with the siwak. It was narrated that Hudhayfah رضي الله عنه said: When the Prophet ﷺ got up during the night, he would clean his mouth with the siwak.",
              },
              {
                title: "Washing the hands and rinsing the nose three times",
                source: "Abu Hurayrah رضي الله عنه (Agreed upon)",
                keys: ["wudu", "Shaytan"],
                body: "Washing the hands and rinsing the nose three times. It was narrated from Abu Hurayrah رضي الله عنه that the Messenger of Allah ﷺ said: «When one of you wakes up from his sleep, let him wash his hand before putting it into his wudu water, for one of you does not know where his hand spent the night.» Agreed upon. And he ﷺ said: «When one of you wakes up from his sleep, let him rinse his nose three times, for the Shaytan spends the night on his nose.» Agreed upon.",
              },
              {
                title: "Wiping the traces of sleep and the last ten verses of Aal Imran",
                source: "Ibn Abbas رضي الله عنهما (al-Bukhari and Muslim)",
                keys: ["Aal Imran"],
                body: "Wiping the traces of sleep from the face with one’s hand and reciting the last ten verses of Aal Imran, especially for one who wakes up during the night. That is because of the hadith of Ibn Abbas رضي الله عنهما who said: He – meaning the Prophet ﷺ – woke up, then he wiped the [traces of] sleep from his face, then he recited ten verses from Aal Imran – meaning the last ten verses of it.",
              },
            ],
          },
        ],
      },
      {
        id: "worship",
        title: "Worship, Quran and weeping",
        icon: "23",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "The Prophet’s worship",
          },
          {
            type: "figure",
            src: "seerah-worship.jpg",
            alt: "Illustration of a prayer rug and beads",
            title: "Worship & Quran",
            caption: "Moderation; persist; tarteel; seek forgiveness.",
          },
          {
            type: "list",
            items: [
              {
                title: "The greatest characteristic ascribed to him",
                keys: ["servitude", "worship", "moderation"],
                body: "The Prophet’s servitude to his Lord is the greatest characteristic that was ascribed to him and for which he received the greatest praise. He attained the highest level of servitude, for he ﷺ was the greatest of people in obedience and worship of Allah, and his character and conduct were perfect, for he neither fell short nor went to extremes. Thus he fulfilled in the most perfect manner the purpose mentioned in the verse in which Allah says: {And I did not create the jinn and mankind except to worship Me} [adh-Dhariyat 51:56]. No moment of his life was devoid of worship of Allah, whether he was awake or asleep, sitting or standing, or joking and smiling; and his anger was only for the sake of Allah. Thus he fulfilled his duties towards Allah at every moment. All of that was in moderation, paying attention to the rights of all.",
              },
              {
                title: "He would fast until we thought he would never not fast",
                source: "Aisha رضي الله عنها (al-Bukhari and Muslim)",
                keys: ["fast"],
                body: "Aisha رضي الله عنها said: The Messenger of Allah ﷺ would fast until we thought that he would never not fast, and he would not fast until we thought that he would never fast.",
              },
              {
                title: "Praying at night and sleeping — as expected",
                source: "Aisha رضي الله عنها (al-Bukhari)",
                body: "And it was narrated from her رضي الله عنها that whenever you would expect him to be praying at night, you would see him praying, and whenever you would expect him to be sleeping, he would be sleeping.",
              },
              {
                title: "I fast and I do not fast; I pray and I sleep",
                source: "Al-Bukhari and Muslim",
                keys: ["Sunnah"],
                body: "According to another hadith: «… But I fast and I do not fast, I pray and I sleep, and I marry women. Whoever turns away from my Sunnah is not of me.»",
              },
              {
                title: "Moderation in worship",
                keys: ["moderation"],
                body: "This is moderation in worship, fulfilling one’s duty towards Allah in the most perfect manner, whilst also fulfilling one’s duty towards anyone who has a right over one.",
              },
            ],
          },
          {
            type: "heading",
            title: "Persisting in doing an action, and making up anything that was missed",
          },
          {
            type: "list",
            items: [
              {
                title: "His actions were constant — no particular day singled out",
                source: "Aisha رضي الله عنها (al-Bukhari and Muslim)",
                keys: ["constant"],
                body: "The Prophet ﷺ would persist in worship. Aisha رضي الله عنها was asked: What was the practice [in worship] of the Messenger of Allah ﷺ? Did he single out any particular day for worship? She said: No; his actions were constant, and who among you can do what the Messenger of Allah ﷺ could do?",
              },
              {
                title: "If he missed a supererogatory prayer, he would make it up",
                keys: ["supererogatory"],
                body: "He would persist in doing an act of worship, to the extent that if he missed any supererogatory prayer, he would make it up.",
              },
              {
                title: "Twelve rakahs during the day if night prayer was missed",
                source: "Aisha رضي الله عنها (Muslim)",
                body: "It was narrated from Aisha رضي الله عنها that if the Prophet ﷺ did not pray at night, having been prevented from doing so by sleep or not being able to wake up, he would pray twelve rakahs during the day.",
              },
              {
                title: "Missing a portion of Quran — make it up between Fajr and Zuhr",
                source: "Ibn Umar رضي الله عنهما (Muslim)",
                body: "It was narrated that Ibn Umar (may Allah be pleased with him) said: The Prophet ﷺ said: «Whoever sleeps and misses his portion of Quran or part of it, then recites it between Fajr prayer and Zuhr prayer, it will be recorded for him as if he recited it at night.»",
              },
              {
                title: "Only do what you are able — Allah does not get tired, but you get tired",
                source: "Aisha رضي الله عنها (Agreed upon)",
                keys: ["persist"],
                body: "It was narrated that Aisha (may Allah be pleased with her) said: The Messenger of Allah ﷺ came in whilst there was a woman with me. He said: «Who is this?» I said: So-and-so; she does not sleep at night. The Messenger of Allah ﷺ said: «You should only do what you are able to do, for by Allah, Allah does not get tired but you get tired.» And the dearest of that to the Messenger of Allah ﷺ was that which the doer persists in doing.",
              },
              {
                title: "Dearest deed: that which one persists in, even if little",
                source: "Aisha and Umm Salamah رضي الله عنهما (at-Tirmidhi — sahih)",
                keys: ["persist"],
                body: "Aisha and Umm Salamah (may Allah be pleased with them) were asked: What deed was dearest to the Messenger of Allah ﷺ? They said: That which one persists in doing, even if it is little.",
              },
            ],
          },
          {
            type: "heading",
            title: "Standing for a long time in prayer",
          },
          {
            type: "list",
            items: [
              {
                title: "Reciting al-Baqarah — pausing for mercy and punishment",
                source: "Awf ibn Malik رضي الله عنه (an-Nasai; sahih — al-Albani)",
                keys: ["siwak", "wudu"],
                body: "The Prophet ﷺ used to stand for a long time in prayer. It was narrated from Awf ibn Malik (may Allah be pleased with him): I got up with the Messenger of Allah ﷺ. He began by cleaning his teeth with the siwak and doing wudu, then he stood and prayed. He began to recite al-Baqarah, and he did not come to any verse that mentions mercy but he paused and asked for mercy, and he did not come to any verse that mentions punishment, but he paused and sought refuge with Allah. Then he bowed and remained bowing for as long as he had stood, saying whilst bowing: «Subhana Dhi’l-jabaruti wa’l-malakuti wa’l-kibriya’i wa’l-azamah (Glory be to the Possessor of might, sovereignty, pride and greatness).» Then he prostrated for as long as he had bowed, saying whilst prostrating: «Subhana Dhi’l-jabaruti wa’l-malakuti wa’l-kibriya’i wa’l-azamah (Glory be to the Possessor of might, sovereignty, pride and greatness).» Then he recited Aal Imran and another surah, and another surah, and continued like that.",
              },
              {
                title: "Prayed until his feet became swollen — a grateful slave",
                source: "Al-Mugheerah ibn Shu’bah رضي الله عنه (Agreed upon)",
                body: "It was narrated that al-Mugheerah ibn Shu’bah said: The Messenger of Allah ﷺ prayed until his feet became swollen. It was said to him: Will you burden yourself to this extent, when Allah has forgiven you your previous and future sins? He said: «Should I not be a grateful slave?»",
              },
              {
                title: "Eleven rakahs in Ramadan and at other times",
                source: "Aisha رضي الله عنها (Agreed upon)",
                keys: ["Witr"],
                body: "It was narrated from Abu Salamah ibn Abd ar-Rahman that he asked Aisha (may Allah be pleased with her): How did the Messenger of Allah ﷺ pray in Ramadan? She said: The Messenger of Allah ﷺ did not do more, in Ramadan or at any other time, than pray eleven rakahs. He would pray four [rakahs], and do not ask how beautiful and long they were. Then he would pray four [rakahs], and do not ask how beautiful and long they were. Then he would pray three [rakahs]. Aisha said: I said: O Messenger of Allah, do you sleep before you pray Witr? He said: «O Aisha, my eyes sleep, but my heart does not sleep.»",
              },
              {
                title: "I thought of sitting down and leaving the Prophet ﷺ",
                source: "Abdullah ibn Mas’ud رضي الله عنه (Agreed upon)",
                body: "It was narrated that Abdullah ibn Mas’ud رضي الله عنه said: I prayed one night with the Messenger of Allah ﷺ, and he remained standing for so long – meaning that he stood for a very long time – that I thought of doing something wrong. It was said to him: What did you think of doing? He said: I thought of sitting down and leaving the Prophet ﷺ.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "Imam an-Nawawi رحمه الله",
            body: "Imam an-Nawawi رحمه الله said: The scholars are agreed that if it is too difficult for one who is following an imam in an obligatory or supererogatory prayer to remain standing, it is permissible for him to sit. The only reason why Ibn Mas’ud رضي الله عنه did not sit was out of politeness to the Prophet ﷺ.",
          },
          {
            type: "heading",
            title: "The Prophet ﷺ sat in prayer when he grew old",
          },
          {
            type: "list",
            items: [
              {
                title: "Never saw him praying at night sitting until he grew old",
                source: "Aisha رضي الله عنها (al-Bukhari)",
                body: "The Prophet ﷺ prayed sitting at the end of his life, after he grew old. Al-Bukhari narrated from Aisha رضي الله عنها that she never saw the Messenger of Allah ﷺ praying at night sitting, until he grew old.",
              },
              {
                title: "When he grew old and tired, he mostly prayed sitting",
                source: "Aisha رضي الله عنها (Muslim)",
                body: "Muslim narrated that Aisha رضي الله عنها said: When the Messenger of Allah ﷺ grew old and tired, he mostly prayed sitting.",
              },
              {
                title: "Supererogatory prayers sitting — one year before he died",
                source: "Hafsah رضي الله عنها (Muslim)",
                keys: ["supererogatory"],
                body: "It was narrated from Hafsah رضي الله عنها that she said: I never saw the Messenger of Allah ﷺ offer any supererogatory prayer sitting until one year before he died, then he began to offer supererogatory prayers sitting.",
              },
              {
                title: "Any manner of sitting is good enough",
                keys: ["ihtiba", "tarabbu", "tawarruk", "iqaa"],
                body: "There is no specific manner for sitting when praying; rather any manner of sitting is good enough, whether it is ihtiba, tarabbu or tawarruk, apart from that concerning which it has been narrated that it is not allowed, such as the iqaa of a dog.",
              },
              {
                title: "The best is tarabbu",
                source: "Al-Qadi Abd al-Wahhab",
                keys: ["tarabbu"],
                body: "Al-Qadi Abd al-Wahhab said: The best of them is tarabbu (sitting cross-legged), because it is the most dignified.",
              },
              {
                title: "Standing, sitting, or lying down — reward compared",
                source: "Imran ibn Husayn رضي الله عنه (al-Bukhari)",
                body: "It was narrated by al-Bukhari that Imran ibn Husayn رضي الله عنه said: The Messenger of Allah ﷺ said: «Whoever prays standing, that is better; whoever prays sitting will have half the reward of the one who prays standing; and whoever prays laying down will have half the reward of the one who prays sitting.»",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "Supererogatory vs obligatory",
            body: "This hadith is to be understood as referring to supererogatory prayers. In a supererogatory prayer, the worshipper may pray sitting, even if he is able to stand, and he will have half the reward in that case. In the case of obligatory prayers, however, it is not permissible to sit unless one is unable to stand, and in that case he will have the reward in full.",
          },
          {
            type: "heading",
            title: "The fasting of the Messenger of Allah ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Never an entire month except Ramadan",
                source: "Aisha رضي الله عنها via Abdullah ibn Shaqeeq (Muslim)",
                keys: ["Ramadan"],
                body: "It was narrated from Abdullah ibn Shaqeeq that Aisha رضي الله عنها said: I never saw the Messenger of Allah ﷺ fast an entire month, since the time he came to Madinah, except Ramadan.",
              },
              {
                title: "Sometimes so much fasting, sometimes so little",
                source: "Anas ibn Malik رضي الله عنه",
                body: "It was narrated from Anas ibn Malik رضي الله عنه that he was asked about the fasting of the Prophet ﷺ and he said: He used to fast so much during a month that we would think that he did not want to fast any part of it, and he would not fast so much during a month that we would think that he did not want to fast any part of it. Whenever you expected to see him praying at night, you would see him praying, and whenever you expected to see him sleeping, you would see him sleeping. Quoted above.",
              },
              {
                title: "Never fasted in any month more than in Shaban",
                source: "Aisha رضي الله عنها (al-Bukhari and Muslim)",
                keys: ["Shaban"],
                body: "It was narrated that Aisha رضي الله عنها said: The Messenger of Allah ﷺ never fasted in any month more than he fasted in Shaban.",
              },
              {
                title: "Three days at the beginning of every month",
                source: "Abdullah ibn Mas’ud رضي الله عنه (at-Tirmidhi — hasan)",
                body: "It was narrated that Abdullah ibn Mas’ud رضي الله عنه said: The Messenger of Allah ﷺ used to fast three days at the beginning of every month.",
              },
              {
                title: "Three days every month — he did not mind which days",
                source: "Muadhah from Aisha رضي الله عنها (Muslim)",
                body: "It was narrated that Muadhah said: I said to Aisha رضي الله عنها: Did the Messenger of Allah ﷺ fast three days of every month? She said: Yes. I said: In what part of the month did he fast? She said: He did not mind on which days of the month he fasted.",
              },
              {
                title: "Saturday–Monday in one month; Tuesday–Thursday in another",
                source: "Aisha رضي الله عنها (hasan — al-Albani)",
                body: "It was narrated that Aisha رضي الله عنها said: The Prophet ﷺ used to fast Saturday, Sunday and Monday in one month; and Tuesday, Wednesday and Thursday in another month.",
              },
              {
                title: "Recommended to vary in fasting",
                keys: ["recommended"],
                body: "This hadith indicates that it is recommended to vary in fasting, so a person should vary his fasts by fasting on some days and not on others.",
              },
              {
                title: "Fasting three days of every month is encouraged",
                source: "Ibn Qudamah",
                body: "Ibn Qudamah said: To sum up, fasting three days of every month is encouraged, and we do not know of any difference of scholarly opinion concerning that.",
              },
              {
                title: "Abu Hurayrah’s three pieces of advice",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari and Muslim)",
                keys: ["Duha", "Witr"],
                body: "This is the advice of the Messenger of Allah ﷺ. It was narrated that Abu Hurayrah رضي الله عنه said: My close friend advised me to do three things: to fast three days every month, to pray two rakahs of Duha, and to pray Witr before going to sleep.",
              },
              {
                title: "Three days out of every month — like fasting for a lifetime",
                source: "Abdullah ibn Amr رضي الله عنهما (Agreed upon)",
                body: "It was narrated from Abdullah ibn Amr رضي الله عنهما that the Prophet ﷺ said to him: «Fast for three days out of every month, for each good deed brings a tenfold reward, and that is like fasting for a lifetime.»",
              },
              {
                title: "He would make sure to fast on Mondays and Thursdays",
                source: "Aisha رضي الله عنها (at-Tirmidhi — hasan)",
                body: "It was narrated that Aisha رضي الله عنها said: The Prophet ﷺ would make sure to fast on Mondays and Thursdays.",
              },
              {
                title: "Refrain from false speech whilst fasting",
                source: "At-Tirmidhi",
                keys: ["obligatory"],
                body: "It is obligatory for the fasting person to refrain, whilst fasting, from telling lies, backbiting and slandering others. Ahmad said: The fasting person should take care of his fast lest it be damaged by his tongue (that is, by what he says); he should not argue, and he should guard his fast. When they fasted, they would stay in the mosques and they would say: We are guarding our fast. And he should not backbite anyone, or do any deed that could undermine his fast. The Messenger of Allah ﷺ said: «Whoever does not refrain from false speech and acting upon it, Allah has no need of his giving up his food and drink.»",
              },
            ],
          },
          {
            type: "heading",
            title: "How the Prophet ﷺ humbled himself before his Lord, when doing acts of worship",
          },
          {
            type: "list",
            items: [
              {
                title: "I ask Allah for forgiveness more than one hundred times a day",
                source: "Al-Agharr al-Muzani رضي الله عنه (Muslim)",
                body: "Muslim narrated in his Sahih from al-Agharr al-Muzani رضي الله عنه that the Prophet ﷺ said: «I feel like a cloud is surrounding my heart and I ask Allah for forgiveness more than one hundred times a day.»",
              },
              {
                title: "Constant remembrance — hastening to seek forgiveness",
                body: "The Prophet ﷺ constantly remembered Allah and sought to draw close to Him, and was always aware that Allah was watching him. If he got distracted from any of that or forgot it, he would regard that as a sin, so he would hasten to seek forgiveness.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s recitation of Quran",
          },
          {
            type: "list",
            items: [
              {
                title: "He used to pause at the end of each verse",
                source: "Umm Salamah رضي الله عنها (at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated that Umm Salamah رضي الله عنها said: The Prophet ﷺ used to pause at the end of each verse. He would say: «[Al-hamdu Lillahi Rabbi l-`aalameen]» then pause; then he would say: «[ar-Rahmaan ar-Raheem]» then pause; then he would say: «[Maaliki yawm id-deen].»",
              },
              {
                title: "Verse by verse",
                source: "Ahmad; sahih — al-Arna’ut",
                keys: ["verse by verse"],
                body: "According to a report narrated by Ahmad, which was classed as sahih by al-Arna’ut, the Prophet ﷺ recited “verse by verse”, meaning that he paused after each verse.",
              },
              {
                title: "Sometimes quietly, sometimes out loud",
                source: "Abdullah ibn Abi Qays from Aisha رضي الله عنها (at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated that Abdullah ibn Abi Qays said: I asked Aisha about the recitation of the Prophet ﷺ: did he recite quietly or out loud? She said: He did both. Sometimes he recited quietly and sometimes he recited out loud. I said: Praise be to Allah Who has made this matter flexible.",
              },
              {
                title: "Heard at night from the bed",
                source: "Umm Hani رضي الله عنها (Ahmad and an-Nasai; sahih — al-Albani)",
                body: "It was narrated that Umm Hani رضي الله عنها said: I used to hear the recitation of the Prophet ﷺ at night, when I was in my bed.",
              },
              {
                title: "Heard from the courtyard when he was inside",
                source: "Ibn Abbas رضي الله عنهما (Ahmad and Abu Dawud; sahih — al-Albani)",
                body: "It was narrated that Ibn Abbas رضي الله عنهما said: The recitation of the Prophet ﷺ could sometimes be heard by one who was in the courtyard of the house when he was inside the house.",
              },
              {
                title: "Moderate in volume — not very loud and not very quiet",
                source: "Ibn Hajar",
                body: "Ibn Hajar said: What is meant is that his recitation was moderate in volume, not very loud and not very quiet.",
              },
              {
                title: "Not extremely loud, and not so quiet that no one could hear it",
                body: "This hadith indicates that the recitation of the Prophet ﷺ was not extremely loud, and was not so quiet that no one could hear it. That was in accordance with the words of Allah: {And do not recite [too] loudly in your prayer or [too] quietly but seek between that an [intermediate] way} [al-Isra 17:110].",
              },
              {
                title: "Recite out loud and quietly — with tarteel",
                keys: ["tarteel"],
                body: "So we should follow the example of the Messenger of Allah ﷺ by reciting Quran both out loud and quietly, reciting it in a slow and clear manner (tarteel), because the Quran was only revealed so that we might reflect upon it and act in accordance with it, as Allah says: {[This is] a blessed Book which We have revealed to you, [O Muhammad], that they might reflect upon its verses and that those of understanding would be reminded} [Saad 38:29].",
              },
              {
                title: "Reflection needs deliberation — scholars agreed on tarteel",
                keys: ["tarteel", "recommended"],
                body: "Reflection cannot be achieved if one recites too quickly; rather one should recite with deliberation, in a slow and clear manner. The scholars are unanimously agreed that it is recommended to recite in a slow and clear manner (tarteel), based on the sahih hadiths that have been narrated concerning that, and on the fact that the recitation of the Prophet ﷺ was slow and clear.",
              },
              {
                title: "Al-Baqarah in one night with reflection is dearer",
                source: "Ibn Abbas رضي الله عنهما (al-Bayhaqi)",
                body: "A man came to Ibn Abbas رضي الله عنهما and said: I recite quickly, and I recite [the entire Quran] in three days. He said: To recite al-Baqarah in one night and reflect upon it, reciting it slowly and clearly, is dearer to me than reciting in the manner you describe.",
              },
              {
                title: "A short time reflecting is dearer than much without reflection",
                source: "Al-Ajurri",
                body: "Al-Ajurri said: A short time spent studying the Quran whilst thinking about it and reflecting upon it is dearer to me than reciting a great deal of Quran without reflecting upon it or contemplating it. The apparent meaning of some verses of the Quran, the Sunnah and the views of the leading scholars of the Muslims confirm that.",
              },
              {
                title: "Reciting in a wavering tone on the day of the conquest of Makkah",
                source: "Abdullah ibn Mughaffal رضي الله عنه (al-Bukhari)",
                keys: ["wavering tone"],
                body: "It was narrated that Muawiyah ibn Qurrah said: I heard Abdullah ibn Mughaffal رضي الله عنه say: I saw the Prophet ﷺ on his she-camel on the day of the conquest of Makkah, reciting the words: {Indeed, We have given you, [O Muhammad], a clear conquest, That Allah may forgive for you what preceded of your sin and what will follow} [al-Fath 48:1-2]. He said: He recited in a wavering tone. Then Muawiyah recited, demonstrating how Ibn Mughaffal recited, and said: Were it not that people would gather around you in your place, I would have recited it in a wavering tone as Ibn Mughaffal did, imitating the recitation of the Prophet ﷺ. I said to Muawiyah: What did his recitation in a wavering tone sound like? He said: Aaa, aaa, aaa – three times.",
              },
              {
                title: "What is meant by a wavering tone",
                keys: ["wavering tone"],
                body: "What is meant by a wavering tone is making the voice vibrate whilst reciting.",
              },
              {
                title: "Beautify the voice when reciting — following the Sunnah",
                keys: ["Sunnah"],
                body: "So the one who recites the Quran should do his utmost to beautify his voice when reciting it, and make that his habit, following the Sunnah of the Prophet ﷺ and in accordance with his command.",
              },
              {
                title: "Beautifying — not making it like singing",
                source: "Ibn Abi Jamrah",
                keys: ["khushu"],
                body: "Ibn Abi Jamrah said: What is meant by reciting in a wavering tone is beautifying the recitation; it does not mean making the recitation like singing, because reciting in a wavering tone that is like singing is contrary to the khushu (proper focus and humility) that is the purpose of recitation.",
              },
              {
                title: "Abu Musa — If I had known you were listening",
                source: "Al-Qari",
                body: "Al-Qari said: What supports this view is the fact that the Prophet ﷺ listened to the recitation of Abu Musa al-Ash’ari رضي الله عنه and when he told him about that, Abu Musa said: If I had known that you were listening, I would have beautified it very much for you….. As for putting extra effort into the matter and going out of one’s way to learn and imitate the methods used by singers and the tones and modulations that are particular to singing, this is something that the early generations and the pious among the later generations disliked.",
              },
              {
                title: "Ibn al-Qayyim’s summary of his recitation",
                source: "Ibn al-Qayyim رحمه الله",
                keys: ["tarteel", "wudu", "janabah"],
                body: "Ibn al-Qayyim رحمه الله summed up all of that when he said: The Prophet ﷺ had a portion [of Quran] that he never omitted to recite every day. His recitation was slow and clear (tarteel), never rushed or hasty; rather it was a clear recitation in which every letter was pronounced distinctly, and he used to pause at the end of each verse, elongating the long vowels (huroof al-madd) in words such as ar-Rahman and ar-Raheem. He would seek refuge with Allah from the accursed Shaytan before he began to recite, saying «A’oodhu Billahi min ash-Shaytan ir-rajeem (I seek refuge with Allah from the accursed Shaytan).» Sometimes he would say: «Allahumma inni a’oodhu bika min ash-shaytan ir-rajeemi min hamzihi wa nafkhihi wa nafthihi (O Allah, indeed I seek refuge with You from the accursed Shaytan, from his whisper, his arrogance and his poetry).» He would seek refuge with Allah before reciting. He also liked to hear the Quran from others. He instructed Abdullah ibn Mas’ud to recite to him whilst he listened, and he ﷺ was so moved when he heard the Quran from him that tears fell from his eyes. He would recite the Quran standing, sitting and lying down, with and without wudu; nothing prevented him from reciting it except janabah. He ﷺ recited it in a melodious manner, making his voice waver sometimes, as on the day of the conquest of Makkah, when he made his voice waver whilst reciting the words: {Indeed, We have given you, [O Muhammad], a clear conquest} [al-Fath 48:1]. End quote.",
              },
            ],
          },
          {
            type: "heading",
            title: "The weeping of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Tenderhearted and forbearing — deeply moved by sad situations",
                keys: ["weep"],
                body: "Despite what has been narrated about the Messenger of Allah ﷺ and his fortitude, strength, gravitas and steadfastness, he was very tenderhearted and forbearing, and he would be deeply moved by any sad situation. He ﷺ would weep and cause those around him to weep too. Those sad situations included the following:",
              },
            ],
          },
          {
            type: "heading",
            title: "His weeping in prayer",
          },
          {
            type: "list",
            items: [
              {
                title: "A sound like boiling water in a pot",
                source: "Abdullah ibn ash-Shikhkheer رضي الله عنه (Ahmad and Abu Dawud; sahih — al-Albani)",
                keys: ["weeping"],
                body: "It was narrated that Abdullah ibn ash-Shikhkheer رضي الله عنه said: I came to the Messenger of Allah ﷺ when he was praying, and there was a sound coming from him like the sound of boiling water in a pot, because of his weeping.",
              },
              {
                title: "Weeping in prayer is permissible — it does not invalidate the prayer",
                keys: ["permissible"],
                body: "This hadith indicates that it is permissible to weep in prayer, and that it does not invalidate the prayer according to the correct scholarly view, especially if it happens because of the mention of Paradise and Hell.",
              },
              {
                title: "Praying and weeping until morning at Badr",
                source: "Ali رضي الله عنه (Ahmad; sahih — al-Arna’ut)",
                body: "It was narrated that Ali رضي الله عنه said: No one among us had a horse on the day of Badr except al-Miqdad. I remember that there was no one among us who was not sleeping, except the Messenger of Allah ﷺ, he was beneath a tree, praying and weeping until morning came.",
              },
            ],
          },
          {
            type: "heading",
            title: "His weeping when he heard the Quran",
          },
          {
            type: "list",
            items: [
              {
                title: "Recite Quran to me — I love to hear it from others",
                source: "Abdullah ibn Mas‘ud رضي الله عنه (Agreed upon)",
                keys: ["an-Nisa 4:41"],
                body: "It was narrated that Abdullah ibn Mas‘ud رضي الله عنه said: The Messenger of Allah ﷺ said to me: «Recite Quran to me.» I said: O Messenger of Allah, should I recite to you, when it is to you that it was revealed? He said: «I love to hear it from others.» So I recited Surat an-Nisa until, when I reached the verse, {and we bring you, [O Muhammad] against these [people] as a witness} [an-Nisa 4:41], he said: «That’s enough.» I turned to him, and saw his eyes flowing with tears.",
              },
              {
                title: "Ibn Battal — horrors of the Day of Resurrection",
                source: "Ibn Battal",
                body: "Ibn Battal said: He ﷺ only wept when this verse was recited because he thought to himself of the horrors of the Day of Resurrection, and the intense situation that will require his testimony that his ummah believed, and will require his intercession for the people who are standing. This is something that deserves lengthy weeping. End quote.",
              },
              {
                title: "Ibn Hajar — compassion for his ummah",
                source: "Ibn Hajar",
                keys: ["compassion"],
                body: "Ibn Hajar said: What appears to be the case is that he wept out of compassion for his ummah, because he knew that he will inevitably have to testify concerning their deeds, and their deeds may not be sufficient, which may lead to their being punished.",
              },
            ],
          },
          {
            type: "heading",
            title: "His weeping at the death of loved ones",
          },
          {
            type: "list",
            items: [
              {
                title: "Allah only shows mercy to those of His slaves who are merciful",
                source: "Usamah ibn Zayd رضي الله عنه (al-Bukhari and Muslim)",
                keys: ["merciful"],
                body: "It was narrated that Usamah ibn Zayd رضي الله عنه said: A son of one of the daughters of the Prophet ﷺ was dying, so she sent for him, asking him to come to her. He sent word to her, saying: «To Allah belongs what He has taken, and to Him belongs what He has given, and everything has an appointed time. Let her be patient and seek reward with Allah.» She sent word to him again, swearing by Allah that he should come, so the Messenger of Allah ﷺ got up, and I got up and went with him, as did Muadh ibn Jabal, Ubay ibn Ka‘b and Ubadah ibn as-Samit. When we came in, they handed the child to the Messenger of Allah ﷺ, and his soul was rattling in his chest. The Messenger of Allah ﷺ wept, and Sa‘d ibn Ubadah said: Are you weeping? He said: «Allah only shows mercy to those of His slaves who are merciful.»",
              },
              {
                title: "Eyes flowing with tears at the graveside of his daughter",
                source: "Anas ibn Malik رضي الله عنه (al-Bukhari)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: We were present at the burial of the daughter of the Messenger of Allah ﷺ when the Messenger of Allah was sitting at the graveside, and I saw his eyes flowing with tears.",
              },
              {
                title: "Visited the grave of his mother — visit the graves",
                source: "Abu Hurayrah رضي الله عنه (Muslim)",
                keys: ["graves", "death"],
                body: "It was narrated that Abu Hurayrah رضي الله عنه said: The Prophet ﷺ visited the grave of his mother and wept, and made those around him weep. He said: «I asked my Lord for permission to pray for forgiveness for her, and He did not grant me permission; I asked Him for permission to visit her grave, and He gave me permission. So visit the graves, for they remind you of death.»",
              },
            ],
          },
          {
            type: "note",
            tone: "warning",
            title: "His mother and the claim about the fatrah",
            body: "This hadith indicates that the mother of the Prophet ﷺ died as a polytheist, and that she is not one of the people of the fatrah [interval between the sending of Prophets] who will be tested on the Day of Resurrection. There is no proof that Allah عز وجل brought the parents of the Prophet ﷺ back to life, and they believed in him, then they died. All of that is overstepping the mark and exaggerating about the Messenger of Allah ﷺ and his family.",
          },
          {
            type: "list",
            items: [
              {
                title: "Wept at a funeral until the soil became wet",
                source: "Al-Bara رضي الله عنه (Ahmad and Ibn Majah; hasan — al-Albani)",
                body: "It was narrated that al-Bara رضي الله عنه said: We were with the Messenger of Allah ﷺ at a funeral. He sat at the edge of the grave and wept until the soil beneath him became wet, then he said: «O my brothers, for such as this prepare yourselves.»",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s weeping at the death of his Companions",
          },
          {
            type: "list",
            items: [
              {
                title: "Kissed Uthman ibn Maz‘un after he died, weeping",
                source: "Aisha رضي الله عنها (Ahmad; sahih — al-Albani)",
                body: "It was narrated from Aisha رضي الله عنها that the Messenger of Allah ﷺ kissed Uthman ibn Maz‘un رضي الله عنه after he died, weeping — or he said: with his eyes flowing with tears.",
              },
              {
                title: "Foster-brother — compassionate and emotional",
                keys: ["compassionate"],
                body: "Uthman ibn Maz‘un رضي الله عنه was the foster-brother of the Messenger of Allah ﷺ. This indicates that the Prophet ﷺ was compassionate and emotional, and he would weep at the loss of his children and Companions رضي الله عنهم.",
              },
            ],
          },
          {
            type: "heading",
            title: "His weeping did not stem from panic and impatience; rather it stemmed from compassion",
          },
          {
            type: "list",
            items: [
              {
                title: "I am not weeping; rather it is compassion",
                source: "Ibn Abbas رضي الله عنهما (at-Tirmidhi in ash-Shama’il; sahih — al-Albani)",
                keys: ["compassion"],
                body: "It was narrated that Ibn Abbas رضي الله عنهما said: The Messenger of Allah ﷺ embraced a daughter of his who was dying; he embraced her and took her in his arms, and she died in his arms. Umm Ayman رضي الله عنها screamed, and the Prophet ﷺ said: «Are you weeping in the presence of the Messenger of Allah?» She said: Do I not see you weeping? He said: «I am not weeping; rather it is compassion. The believer is in a good state regardless of his situation, for even his soul is taken from his body whilst he is praising Allah عز وجل.»",
              },
              {
                title: "Rebuke for screaming — weeping from compassion is not forbidden",
                source: "Ahmad; sahih — al-Albani",
                keys: ["compassion"],
                body: "He spoke these words to Umm Ayman رضي الله عنها because her weeping was accompanied by screaming and raising the voice, as well as showing panic. So he rebuked her for that, then he said: «I am not weeping» — meaning: I am not weeping out of panic and impatience, for I do not do anything that Allah has forbidden, such as bursting into loud laments, screaming, and the like; «rather it is compassion» — that is: it is only weeping that stems from compassion.",
              },
            ],
          },
        ],
      },
      {
        id: "humility-legacy",
        title: "Humility, age, death and legacy",
        icon: "24",
        sections: [
          {
            type: "heading",
            kicker: "Manners",
            title: "The humility of the Prophet ﷺ",
          },
          {
            type: "figure",
            src: "seerah-book.jpg",
            alt: "Illustration of an open book",
            title: "Humility",
            caption: "A prophet-slave; sit among them; serve the family.",
          },
          {
            type: "list",
            items: [
              {
                title: "Extremely humble — no designated seat",
                keys: ["humble"],
                body: "The Messenger of Allah ﷺ was extremely humble; feelings of pride and conceit never occurred to him, despite his sublime status. He would lower his wing (in compassion) to the believers and did not look down on them. He would sit among them like one of them, and he did not have a designated seat among his Companions, because he would sit wherever he found a space in the gathering. He would sit among them, and a stranger would not know which of them he was until he asked about him.",
              },
              {
                title: "Al-Qadi Iyad — the furthest removed from pride",
                source: "Al-Qadi Iyad رحمه الله",
                body: "Al-Qadi Iyad رحمه الله said: With regard to the Prophet’s humility, despite his sublime status, he was the most humble of people and the furthest removed from pride and arrogance.",
              },
              {
                title: "He chose to be a prophet-slave, not a prophet-king",
                keys: ["prophet-slave"],
                body: "It is sufficient for you to know that he was given the choice between being a prophet-king or a prophet-slave, and he chose to be a prophet-slave.",
              },
              {
                title: "Take it easy! I am not a king",
                source: "Ibn Majah; sahih — al-Albani",
                body: "A man came to meet him and began to tremble with awe. The Prophet ﷺ said to him: «Take it easy! I am not a king; I am only the son of a woman of Quraysh, who used to eat dried, salted meat.»",
              },
              {
                title: "Examples of his humility include the following",
                body: "Examples of his humility include the following:",
              },
            ],
          },
          {
            type: "heading",
            title: "His bedding",
          },
          {
            type: "list",
            items: [
              {
                title: "Mattress of leather stuffed with palm fibres",
                source: "Aisha رضي الله عنها (Agreed upon)",
                keys: ["leather", "palm fibres"],
                body: "It was narrated that Aisha رضي الله عنها said: The mattress of the Messenger of Allah ﷺ, on which he slept, was made of leather, stuffed with palm fibres.",
              },
              {
                title: "What “leather” means",
                body: "The word translated here as leather refers to tanned hide.",
              },
              {
                title: "Pillow of leather stuffed with palm fibres",
                source: "Aisha رضي الله عنها (Abu Dawud; sahih — al-Albani)",
                body: "It was also narrated that she رضي الله عنها said: The pillow of the Messenger of Allah ﷺ on which he slept at night was made of leather, stuffed with palm fibres.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "An-Nawawi رحمه الله",
            body: "An-Nawawi رحمه الله said: This hadith indicates that it is permissible to use a mattress and pillow to sleep on, and to make them comfortable.",
          },
          {
            type: "note",
            tone: "benefit",
            title: "Al-Qari — recommended for rest and energy for worship",
            body: "Al-Qari said: What is most likely to be the case is that it was deemed to be recommended (mustahabb) because the Prophet ﷺ always did that, and because that is more comfortable for rest, which is the purpose of sleep, so that one will be able to get up and have energy for worship.",
          },
          {
            type: "list",
            items: [
              {
                title: "Reed mat that left marks on his side",
                source: "Abdullah ibn Mas‘ud رضي الله عنه (Ahmad; sahih — al-Arna’ut)",
                body: "It was narrated that Abdullah ibn Mas‘ud رضي الله عنه said: The Messenger of Allah ﷺ slept on a reed mat that left marks on his side. When he woke up, I started to wipe his side and I said: O Messenger of Allah, why don’t you let us spread something over this reed mat for you? The Messenger of Allah ﷺ said: «What have I to do with worldly comforts? The likeness of me and this world is that of a rider who halts beneath a tree, but soon moves on and leaves it behind.»",
              },
              {
                title: "Ibn al-Qayyim — the variety of what he slept on",
                source: "Ibn al-Qayyim رحمه الله",
                body: "Ibn al-Qayyim said: He used to sleep on a mattress sometimes, on a leather mat sometimes, on a reed mat sometimes, on the ground sometimes, on a bed sometimes, and on a black blanket sometimes.",
              },
            ],
          },
          {
            type: "heading",
            title: "His humility in gatherings",
          },
          {
            type: "list",
            items: [
              {
                title: "A stranger would not know which of them he was",
                source: "Abu Dharr and Abu Hurayrah رضي الله عنهما (Abu Dawud; sahih — al-Albani)",
                body: "It was narrated that Abu Dharr and Abu Hurayrah رضي الله عنهما said: The Messenger of Allah ﷺ used to sit among his Companions, and a stranger would come and not know which of them he was until he asked. We asked the Messenger of Allah ﷺ to let us make him a seat so that a stranger would recognize him when he came to him. So we built a seat for him to sit on, made of clay, and he sat on it, and we would sit around it on both sides.",
              },
            ],
          },
          {
            type: "heading",
            title: "His dislike of people standing for him",
          },
          {
            type: "list",
            items: [
              {
                title: "They did not stand up — they knew he disliked that",
                source: "Anas ibn Malik رضي الله عنه (at-Tirmidhi; sahih — al-Albani)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: No one was more beloved to them than the Messenger of Allah ﷺ, but when they saw him they did not stand up, because they knew that he disliked that.",
              },
              {
                title: "Three categories of standing for people",
                source: "Shaykh Ibn Uthaymeen رحمه الله",
                body: "Shaykh Ibn Uthaymeen رحمه الله stated that standing up for people may be divided into three categories: Standing up for someone, standing over him, and standing to greet him.",
              },
              {
                title: "Standing up for someone — out of respect",
                keys: ["permissible"],
                body: "Standing up for someone means that when he comes in, you stand up out of respect, to honour him. There is nothing wrong with that.",
              },
              {
                title: "Standing up to greet someone — take a few steps",
                source: "Sa‘d ibn Muadh رضي الله عنه (al-Bukhari and Muslim)",
                keys: ["permissible"],
                body: "Standing up to greet someone means that you move towards the newcomer by taking a few steps. This is permissible. When Sa‘d ibn Muadh رضي الله عنه came to issue his verdict, the Prophet ﷺ said: «Stand up for your leader.» Thus he instructed them to stand up for him, by way of honouring him.",
              },
              {
                title: "Standing over someone is not permissible",
                source: "Abu Dawud; da‘eef — al-Albani",
                keys: ["not permissible"],
                body: "Standing over someone is not permissible, unless it is done to annoy the polytheists, because the Prophet ﷺ forbade his Companions to stand over others as the Persians did with their kings.",
              },
              {
                title: "Sit in prayer behind him — and al-Hudaybiyyah",
                source: "Al-Mugheerah ibn Shu‘bah رضي الله عنه",
                body: "In fact, when the Prophet ﷺ prayed sitting, and the people prayed standing behind him, he instructed them to sit down, so that it would not look like they were standing over him even in prayer. But if that will annoy the polytheists, then there is nothing wrong with it, as al-Mugheerah ibn Shu‘bah رضي الله عنه did, when he stood over the Messenger of Allah ﷺ during the negotiations with Quraysh at the treaty of al-Hudaybiyyah.",
              },
              {
                title: "Demonstrating respect to the disbelievers",
                body: "This is undoubtedly a praiseworthy action which is aimed at demonstrating to the disbelievers that the Muslims respect their leaders and prominent figures.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s prohibition on exaggerating about him",
          },
          {
            type: "list",
            items: [
              {
                title: "Do not exaggerate about me as the Christians did",
                source: "Umar ibn al-Khattab رضي الله عنه (al-Bukhari)",
                keys: ["exaggeration", "slave"],
                body: "It was narrated that Umar ibn al-Khattab رضي الله عنه said: The Messenger of Allah ﷺ said: «Do not exaggerate about me as the Christians exaggerated about the son of Maryam; rather I am a slave, so say: The slave of Allah and His Messenger.»",
              },
              {
                title: "What exaggeration means",
                keys: ["exaggeration"],
                body: "What is meant by exaggeration here is going to extremes in praise and overstepping the mark. It was said that it refers to praising him in words that are not true and telling lies when praising him.",
              },
              {
                title: "As the Christians exaggerated about the son of Maryam",
                body: "«as the Christians exaggerated about the son of Maryam» that is because they went to extremes in praising him and overstepped the mark, to the extent that they described him as a son of God (exalted is Allah far above that).",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s humility in accepting invitations",
          },
          {
            type: "list",
            items: [
              {
                title: "Barley bread and rancid fat — and he would accept",
                source: "Anas ibn Malik رضي الله عنه (at-Tirmidhi in ash-Shama’il; sahih — al-Albani)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: The Prophet ﷺ would be invited to a meal of barley bread and rancid fat, and he would accept.",
              },
              {
                title: "What “rancid fat” means",
                body: "The phrase translated here as rancid fat refers to solid animal fat of which the smell has changed because it has been stored too long.",
              },
              {
                title: "If I were given a sheep’s foot as a gift, I would accept it",
                source: "Anas ibn Malik رضي الله عنه (al-Bukhari)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: The Messenger of Allah ﷺ said: «If I were to be given a sheep’s foot as a gift, I would accept it, and if I were to be invited to a meal of the same, I would respond.»",
              },
              {
                title: "Good attitude — even if the meal is very little",
                body: "This hadith is indicative of the good attitude and humility of the Prophet ﷺ, and demonstrates how he would console people, accept gifts and accept a man’s invitation to his house, even if he knew that the meal to which he was being invited was very little.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s humility at home",
          },
          {
            type: "list",
            items: [
              {
                title: "Just a human being — check his garment, milk his sheep",
                source: "Amrah from Aisha رضي الله عنها (Ahmad; sahih — al-Arna’ut)",
                body: "It was narrated that Amrah said: It was said to Aisha رضي الله عنها: What did the Messenger of Allah ﷺ do at home? She said: He was just a human being like any other: he would check his garment, milk his sheep, and take care of himself.",
              },
              {
                title: "What “checking his garment” means",
                body: "What is meant by checking his garment is inspecting it in order to pick out any thorns and the like that had attached themselves to it.",
              },
              {
                title: "He used to serve his family",
                source: "Al-Aswad from Aisha رضي الله عنها (al-Bukhari)",
                body: "Al-Bukhari narrated that al-Aswad said: I asked Aisha رضي الله عنها: What did the Prophet ﷺ do at home? She said: He used to serve his family, then when the time for prayer came, he would go out to pray.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s humility toward children",
          },
          {
            type: "list",
            items: [
              {
                title: "Greeted boys with salam",
                source: "Anas رضي الله عنه (al-Bukhari and Muslim)",
                body: "Al-Bukhari and Muslim narrated from Anas رضي الله عنه that he passed by some boys and greeted them with salam, and he said: The Prophet ﷺ used to do that.",
              },
              {
                title: "Visited the Ansar — greeted boys and patted their heads",
                source: "Anas رضي الله عنه (Ibn Hibban; sahih — al-Albani)",
                body: "It was narrated that Anas رضي الله عنه said: The Prophet ﷺ used to visit the Ansar; he would greet their boys with salam and pat their heads.",
              },
              {
                title: "O Abu Umayr, what happened to the nughayr?",
                source: "Anas رضي الله عنه (al-Bukhari and Muslim)",
                body: "And it was narrated that Anas رضي الله عنه said: The Messenger of Allah ﷺ used to mix with us, to the extent that he would say to a little brother of mine, «O Abu Umayr, what happened to the nughayr [a small bird like a sparrow that the child kept as a pet]?»",
              },
              {
                title: "Humility without humiliation",
                keys: ["humility", "compassion"],
                body: "The Prophet ﷺ showed humility without humiliation; he showed generosity without being extravagant; he was soft-hearted and compassionate towards every Muslim, and would lower the wing of compassion towards the believers; he was gentle and kind to them.",
              },
            ],
          },
          {
            type: "heading",
            title: "The attitude and manners of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "What khuluq means",
                keys: ["khuluq"],
                body: "The Arabic word khuluq (attitude, manners) refers to a person’s character, nature and integrity. What it refers to is a person’s inward, hidden character.",
              },
              {
                title: "What is meant by a good attitude",
                keys: ["good attitude"],
                body: "What is meant by a good attitude is attaining virtuous characteristics and refraining from bad characteristics.",
              },
              {
                title: "His character was the Quran",
                source: "Aisha رضي الله عنها (Muslim)",
                keys: ["Quran"],
                body: "Aisha رضي الله عنها was asked about the character and attitude of the Messenger of Allah ﷺ and she said: “His character was the Quran.” He ﷺ had all the praiseworthy characteristics mentioned in the Quran, and he avoided all the blameworthy characteristics that the Quran warns against. Allah ﷻ spoke the truth when He said of him: {And indeed, you are of a great moral character} [al-Qalam 68:4].",
              },
              {
                title: "Ibn Katheer — complying with the Quran became second nature",
                source: "Ibn Katheer رحمه الله",
                body: "Ibn Katheer said: What this means is that complying with the Quran became second nature to him ﷺ and an integral part of his character. Hence whatever the Quran enjoined, he did it, and whatever it forbade, he refrained from it. This is what Allah instilled in him of the greatest character and attitudes, such as modesty, generosity, courage, forgiveness, forbearance and every beautiful quality. End quote.",
              },
              {
                title: "Not foul-mouthed — overlook and forgive",
                source: "Aisha رضي الله عنها (at-Tirmidhi; sahih — al-Albani)",
                body: "Aisha رضي الله عنها said: The Messenger of Allah ﷺ was not foul-mouthed or given to rudeness, he did not make noise in the marketplace and did not repay evil with evil; rather he would overlook and forgive.",
              },
            ],
          },
          {
            type: "note",
            tone: "benefit",
            title: "Shaykh Ibn Uthaymeen رحمه الله — good attitude with Allah and with people",
            body: "Shaykh Ibn Uthaymeen رحمه الله said: Having a good attitude means: having a good attitude with Allah and having a good attitude with the slaves of Allah. As for having a good attitude with Allah, it means complying with His shar‘i rulings with willing submission, having no objection or resentment in your heart and not feeling constricted by them. Thus when Allah commands you to pray, give zakat, fast and so on, you respond gladly. As for having a good attitude with people, it means refraining from harming and annoying them, bearing their annoyance with patience, showing a cheerful face, and so on.",
          },
          {
            type: "heading",
            title: "Good attitude toward servants",
          },
          {
            type: "list",
            items: [
              {
                title: "Ten years — he never said Uff",
                source: "Anas ibn Malik رضي الله عنه (Agreed upon; at-Tirmidhi)",
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: I served the Messenger of Allah ﷺ for ten years, and he never said to me “Uff” (the mildest expression of displeasure). He never said to me concerning something that I had done, “Why did you do that?” or for something that I omitted to do, “Why did you not do that?”",
              },
              {
                title: "One of the best of people in attitude",
                source: "Anas رضي الله عنه (Agreed upon)",
                body: "It was narrated from Anas رضي الله عنه that the Messenger of Allah ﷺ was one of the best of people in attitude. [Anas said:] I never touched any brocade or silk, or anything else, that was softer than the hand of the Messenger of Allah ﷺ, and I never smelled any musk or perfume that was more fragrant than the sweat of the Messenger of Allah ﷺ.",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s gentleness and refraining from violence",
          },
          {
            type: "list",
            items: [
              {
                title: "Allah loves gentleness in all matters",
                source: "Aisha رضي الله عنها (al-Bukhari and Muslim)",
                keys: ["gentleness"],
                body: "It was narrated that Aisha رضي الله عنها said: The Jews used to greet the Prophet ﷺ by saying, “As-saam alayka (death be upon you).” Aisha realized what they were saying: so she said: “Alaykum as-saam wa’l-la‘nah (upon you be death and curses).” The Prophet ﷺ said: «Take it easy, O Aisha, for Allah loves gentleness in all matters.» She said: O Prophet of Allah, did you not hear what they are saying? He said: «Did you not hear how I respond to them? I say: “Wa alaykum (and also upon you).”»",
              },
              {
                title: "Never struck anyone with his hand — except in Allah’s cause",
                source: "Aisha رضي الله عنها (Muslim)",
                body: "It was also narrated that she رضي الله عنها said: The Messenger of Allah ﷺ never struck anyone with his hand, unless he was fighting in Allah’s cause; he never struck any servant or woman.",
              },
              {
                title: "Never sought vengeance for himself",
                source: "Aisha رضي الله عنها (al-Bukhari)",
                body: "And it was narrated that she رضي الله عنها said: … The Prophet ﷺ never sought vengeance for himself, unless one of the sacred limits of Allah was transgressed, in which case he would seek vengeance for the sake of Allah.",
              },
              {
                title: "Bedouin in the mosque — make things easy",
                source: "Abu Hurayrah رضي الله عنه (al-Bukhari)",
                body: "It was narrated from Abu Hurayrah رضي الله عنه that a Bedouin urinated in the mosque, and the people leapt up to hit him. But the Messenger of Allah ﷺ said: «Let him be, and pour a bucket of water over his urine, for you have only been sent to make things easy, and you have not been sent to make things difficult.»",
              },
            ],
          },
          {
            type: "heading",
            title: "The Prophet’s generosity",
          },
          {
            type: "list",
            items: [
              {
                title: "Never asked for anything and said no",
                source: "Jabir ibn Abdillah رضي الله عنه (Agreed upon)",
                body: "It was narrated that Muhammad ibn al-Munkadir said: I heard Jabir ibn Abdillah رضي الله عنه say: The Messenger of Allah ﷺ was never asked for anything and said no.",
              },
              {
                title: "Most generous in Ramadan — more generous than the wind",
                source: "Ibn Abbas رضي الله عنهما (Agreed upon)",
                keys: ["Ramadan", "generosity"],
                body: "It was narrated that Ibn Abbas رضي الله عنهما said: The Messenger of Allah ﷺ was the most generous of people in doing good, and he was at his most generous in Ramadan, until it ended. Jibreel would come to him and review the Quran with him, and when Jibreel came to him, he was more generous than the wind.",
              },
              {
                title: "Abundant generosity",
                body: "This highlights the great extent of his abundant generosity.",
              },
              {
                title: "Did not save anything for tomorrow",
                source: "Anas ibn Malik رضي الله عنه (at-Tirmidhi; sahih — al-Albani)",
                keys: ["trust"],
                body: "It was narrated that Anas ibn Malik رضي الله عنه said: The Prophet ﷺ did not save anything for tomorrow. This is indicative of how great his trust in Allah ﷻ was.",
              },
            ],
          },
          {
            type: "note",
            tone: "info",
            title: "Ibn Hajar — storing a year’s worth of food",
            body: "With regard to the report in as-Sahihayn which states that the Prophet ﷺ used to store a year’s worth of food for his family, Ibn Hajar said: That was dictated by circumstances, because what he stored for the year was that which could only be obtained at a certain time of year, because it was either dates or barley. If we assume that it was something that could be stored, and could only be obtained once every two years, then circumstances would dictate that it is permissible to store it, for that reason. And Allah knows best.",
          },
          {
            type: "heading",
            title: "The hayaa (shyness, modesty) of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "More shy than a virgin in her seclusion",
                source: "Abu Saeed al-Khudri رضي الله عنه (Agreed upon)",
                keys: ["hayaa"],
                body: "It was narrated that Abu Saeed al-Khudri رضي الله عنه said: The Prophet ﷺ was more shy than a virgin in her seclusion, and if he disliked something it could be seen in his face.",
              },
              {
                title: "What “seen in his face” means",
                body: "“and if he disliked something it could be seen in his face” means: his expression would change, and his Companions would realize that he disliked that thing.",
              },
              {
                title: "Al-Qari — the simile of a girl in seclusion",
                source: "Al-Qari",
                body: "Al-Qari said: This is how a girl in seclusion is, for she will usually not speak in the presence of people; rather whether she likes a thing or dislikes it will be seen in her expression. Hence we see the connection between this simile and what came before it.",
              },
              {
                title: "Marriage to Zaynab — too shy to dismiss the guests",
                source: "Anas رضي الله عنه (as-Sahihayn)",
                keys: ["shyness"],
                body: "In as-Sahihayn, there is a report from Anas رضي الله عنه about the story of the Prophet’s marriage to Zaynab bint Jahsh رضي الله عنها. After the Sahabah had eaten and departed, three of them remained in the house, chatting, and the Prophet ﷺ wanted them to leave. Anas رضي الله عنه said: But the Prophet ﷺ was very shy. According to another report: The Prophet ﷺ was too shy to say anything to them.",
              },
              {
                title: "Al-Ahzab 33:53 — Allah is not shy of the truth",
                keys: ["shyness"],
                body: "This hadith is one of the greatest proofs of the great shyness of the Prophet ﷺ. Shyness caused him not to confront his Companions and tell them to leave, until Allah mentioned that in the Quran and pointed it out to the people because of the great rights of His Prophet ﷺ. Allah ﷻ said: {O you who have believed, do not enter the houses of the Prophet except when you are permitted for a meal, without awaiting its readiness. But when you are invited, then enter; and when you have eaten, disperse without seeking to remain for conversation. Indeed, that [behavior] was troubling the Prophet, and he is shy of [dismissing] you. But Allah is not shy of the truth} [al-Ahzab 33:53].",
              },
            ],
          },
          {
            type: "heading",
            title: "The age of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Thirteen years in Makkah, ten in Madinah — sixty-three years old",
                source: "Ibn Abbas رضي الله عنهما (Agreed upon)",
                keys: ["sixty-three"],
                body: "It was narrated that Ibn Abbas رضي الله عنهما said: “The Prophet ﷺ remained in Makkah for thirteen years, receiving revelation, and in Madinah for ten years, and he died when he was sixty-three years old.”",
              },
            ],
          },
          {
            type: "heading",
            title: "The death of the Prophet ﷺ",
          },
          {
            type: "list",
            items: [
              {
                title: "Hints during the Farewell Pilgrimage",
                source: "Muslim",
                body: "Because people naturally dislike death, due to what it entails of pain and anguish, none of the Prophets died except when he was in a state of total submission and total acceptance of that, longing to join those on high. Towards the end of his life, the Prophet ﷺ often gave hints that his death was approaching. He said to the people during the Farewell Pilgrimage: «You should surely learn your rituals, for I do not know, perhaps I will not do Hajj again after this Hajj of mine.»",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "unit-activities",
    num: 4,
    title: "Activities",
    titleAr: "التدريبات",
    lessons: [
      {
        id: "activities",
        title: "Activities — Face, hair & beard",
        icon: "✎",
        sections: [
          {
            type: "heading",
            kicker: "Check your understanding",
            title: "Activities",
          },
          {
            type: "intro",
            text: "Answer in your own words first. Then open flashcards or the quiz to tighten what you missed. This is Pass 3 of the Portrait Path: Apply.",
          },
          {
            type: "activities",
            title: "Write your answers",
            items: [
              "Write briefly about the importance of studying the Prophetic shama’il (characteristics of the Prophet ﷺ).",
              "How did the Westerners write about their views of the Messenger of Allah ﷺ? What does that indicate?",
              "Write a precise description of the face, hair and beard of the Messenger of Allah ﷺ.",
              "Did the Messenger of Allah ﷺ dye his hair? Quote evidence for that. What is the ruling on dyeing the hair black?",
              "Based on your study of this chapter, discuss the prohibition on imitating the disbelievers.",
              "How would you respond to one who says that letting the beard grow is not obligatory?",
            ],
          },
        ],
      },
      {
        id: "activities-physique-clothing",
        title: "Activities — Physique & clothing",
        icon: "✎",
        sections: [
          {
            type: "heading",
            kicker: "Check your understanding",
            title: "Activities",
          },
          {
            type: "intro",
            text: "Cover physique, the seal, clothing, footwear, ring, turban, and isbal. Write first, then check against the notes.",
          },
          {
            type: "activities",
            title: "Write your answers",
            items: [
              "Write a detailed description of the physique of the Messenger of Allah ﷺ.",
              "What is meant by the seal of prophethood? How was it described, where was it located, and what is the evidence for that?",
              "What is the Sunnah when putting on new clothes and what is the evidence for that?",
              "What is the ruling on wearing solid red clothes? What are the colours of clothes recommended in the religious texts?",
              "What is the ruling on walking in one sandal? Based on your own reading, write the reason for this prohibition.",
              "Write an essay about the ruling on wearing a ring of silver or gold, for men, and what is the guideline on wearing a turban?",
              "Write the evidence for the prohibition on isbal (letting one’s garment come lower than the ankles), and discuss the view of those who say that it is permissible.",
            ],
          },
        ],
      },
      {
        id: "activities-manners-names",
        title: "Activities — Walking, sitting & names",
        icon: "✎",
        sections: [
          {
            type: "heading",
            kicker: "Check your understanding",
            title: "Activities",
          },
          {
            type: "intro",
            text: "Cover walking, sitting, and the names of the Prophet ﷺ. Write first, then check against the notes.",
          },
          {
            type: "activities",
            title: "Write your answers",
            items: [
              "Write a detailed description of the manner in which the Messenger of Allah ﷺ walked and sat, with a discussion on manners of sitting that are prohibited.",
              "What is meant by ittika? Give a description of this manner of sitting, with evidence.",
              "Write an essay about seeking blessing (barakah) from the grave of the Prophet ﷺ that is prohibited, and the ruling on seeking blessing (barakah) from the righteous, with evidence.",
              "Mention five of the names of the Prophet ﷺ with an explanation of their meanings. What is the mistake that many ordinary Muslims fall into in this regard?",
            ],
          },
        ],
      },
      {
        id: "activities-eating-speech",
        title: "Activities — Eating, drinking & speech",
        icon: "✎",
        sections: [
          {
            type: "heading",
            kicker: "Check your understanding",
            title: "Activities",
          },
          {
            type: "intro",
            text: "Cover eating, drinking, condiments, fruit, drinks, speech and poetry. Write first, then check against the notes.",
          },
          {
            type: "activities",
            title: "Write your answers",
            items: [
              "Write briefly about the etiquette and sunnahs of eating and drinking.",
              "What is the ruling on eating with the left hand? Quote evidence for what you say.",
              "What is the ruling on eating lizard? What is the Sunnah if you do not want to eat a certain type of food?",
              "What is the ruling on drinking from the mouth of the vessel? Does this apply to drinking from cans and bottles that are filled mechanically?",
              "Write briefly about the condiments, fruits and drinks of the Messenger of Allah ﷺ.",
              "What was the Prophet’s attitude regarding poetry?",
              "With the prevalence of the Internet, computers and satellite channels, how can these kinds of media be used to call people to Allah in the modern age?",
            ],
          },
        ],
      },
      {
        id: "activities-speech-sleep",
        title: "Activities — Speech, joking & sleep",
        icon: "✎",
        sections: [
          {
            type: "heading",
            kicker: "Check your understanding",
            title: "Activities",
          },
          {
            type: "intro",
            text: "Cover laughing, smiling, joking, and the etiquette of sleeping and waking up. Write first, then check against the notes.",
          },
          {
            type: "activities",
            title: "Write your answers",
            items: [
              "What is the Islamic ruling on laughing? What is the impact of smiling at your brother?",
              "Give examples of the Prophet’s joking. How was that in harmony with what is right and proper?",
              "There are some groups of Muslims who go out to make jokes and entertain people. What is the ruling on that? What advice can you give them?",
              "Write briefly about the etiquette of sleeping and waking up, and explain the ruling on sleeping on one’s stomach.",
            ],
          },
        ],
      },
      {
        id: "activities-worship-weeping",
        title: "Activities — Worship, Quran & weeping",
        icon: "✎",
        sections: [
          {
            type: "heading",
            kicker: "Check your understanding",
            title: "Activities",
          },
          {
            type: "intro",
            text: "Cover worship, Witr, sitting in prayer, Quran recitation, and weeping. Write first, then check against the notes.",
          },
          {
            type: "activities",
            title: "Write your answers",
            items: [
              "How did the Prophet ﷺ worship Allah? What reason did he give for doing so many acts of worship?",
              "From a fiqhi point of view, what is the ruling on one who sleeps before praying Witr? What is the ruling on praying sitting when one is able to stand?",
              "What was the usual practice of the Prophet ﷺ when reciting Quran? How can you make yourself be able to reflect on the meaning of what you are reciting?",
              "Mention some examples of the Prophet’s weeping. What is the ruling on weeping in prayer? Does it invalidate the prayer?",
              "How would you respond to those who exaggerate about the parents of the Prophet ﷺ?",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "practice",
    title: "Practice",
    titleAr: "التدريب",
    lessons: [
      {
        id: "portrait",
        title: "Portrait Map",
        icon: "◎",
        kind: "tool",
        badge: "Explore",
      },
      {
        id: "flashcards",
        title: "Flashcards",
        icon: "◈",
        kind: "tool",
        badge: "Practice",
      },
      {
        id: "quiz",
        title: "Knowledge Quiz",
        icon: "?",
        kind: "tool",
        badge: "Practice",
      },
    ],
  },
];

export const SEERAH2_LESSONS = SEERAH2_UNITS.flatMap((unit) =>
  unit.lessons.map((lesson) => ({
    ...lesson,
    unitId: unit.id,
    unitNum: unit.num,
    unitTitle: unit.title,
    unitTitleAr: unit.titleAr,
  })),
);

export const SEERAH2_STUDY_UNITS = SEERAH2_UNITS.filter((unit) => unit.id !== "practice");
export const SEERAH2_STUDY_LESSONS = SEERAH2_LESSONS.filter((lesson) => lesson.kind !== "tool");

export const SEERAH2_TOPICS = [
  { id: "all", label: "All topics" },
  { id: "method", label: "Portrait Path" },
  { id: "importance", label: "Importance of the shama’il" },
  { id: "face", label: "Face" },
  { id: "hair", label: "Hair & hairstyle" },
  { id: "dye", label: "Dyeing hair" },
  { id: "beard", label: "Beard" },
  { id: "physique", label: "Physique & skin" },
  { id: "seal", label: "Seal of prophethood" },
  { id: "clothing", label: "Clothing & footwear" },
  { id: "ring", label: "Ring" },
  { id: "turban", label: "Turban & izar" },
  { id: "rulings", label: "Rulings & imitation" },
];

export const SEERAH2_FLASHCARDS = [
  {
    t: "method",
    q: "What are the three passes of the Portrait Path?",
    a: "Witness (read narrations) → Hold (flashcards / one-sentence recall) → Apply (activities and rulings).",
  },
  {
    t: "method",
    q: "Mnemonic for the surahs that gave the Prophet ﷺ grey hairs?",
    a: "Hud · al-Waqi‘ah · al-Mursalat · an-Naba · at-Takweer. (“Hud Waits; Mursalat; Naba Turns.”)",
  },
  {
    t: "method",
    q: "Mnemonic for where his few grey hairs were?",
    a: "TPS — Temple, Parting, Soul patch.",
  },
  {
    t: "importance",
    q: "What two types of shama’il are studied?",
    a: "Character traits (khuluq) and physical features (khilqah).",
  },
  {
    t: "importance",
    q: "Name the four benefits of studying the shama’il.",
    a: "1) Learning about the Messenger ﷺ (faith grows with knowledge). 2) Increasing love for him. 3) Following and emulating him. 4) Remaining steadfast and refuting deniers.",
  },
  {
    t: "importance",
    q: "Why did Allah send Prophets from among their own people?",
    a: "So that their people would be familiar with their lineage and character — e.g. Hud as brother of ‘Aad, Salih as brother of Thamud (al-A‘raf 7:65, 7:73).",
  },
  {
    t: "importance",
    q: "What did Michael Hart say made Muhammad ﷺ unique among the most influential?",
    a: "He was the only man in history supremely successful on both the religious and secular levels.",
  },
  {
    t: "importance",
    q: "What did Dr. Nazmi Luqa conclude from the death of the Prophet’s children?",
    a: "That the human Messenger has no advantage over other humans in loss and bereavement — so people have no excuse for failing to follow his example.",
  },
  {
    t: "face",
    q: "What is khilqah vs khuluq?",
    a: "Khilqah = outward physical features. Khuluq = inward character (forbearance, kindness, humility, knowledge…).",
  },
  {
    t: "face",
    q: "Why begin with physical appearance if character has greater merit?",
    a: "Outward appearance is noticed first, and what appears outwardly indicates what is hidden inwardly.",
  },
  {
    t: "face",
    q: "How did Companions describe the brightness of his face?",
    a: "More beautiful than the moon (Jabir); shone like the moon, not a sword (al-Bara); when happy, shone like a piece of the moon (Ka‘b).",
  },
  {
    t: "face",
    q: "How did Ali رضي الله عنه describe the shape of his face?",
    a: "Not plump or completely round; rather somewhat round.",
  },
  {
    t: "hair",
    q: "Describe the hair of the Prophet ﷺ (texture and length).",
    a: "Thick; not very curly and not very straight. Reached halfway down the ears / earlobes; at the back toward the shoulders (with a narration that it did not reach the shoulders).",
  },
  {
    t: "hair",
    q: "How many white hairs by the time of his death?",
    a: "No more than twenty white hairs on his head and in his beard (Anas).",
  },
  {
    t: "hair",
    q: "What happened to grey hairs when he applied oil?",
    a: "They could not be seen; without oil they were visible.",
  },
  {
    t: "hair",
    q: "What gave the Prophet ﷺ grey hairs, according to the hadith?",
    a: "Surat Hud, al-Waqi‘ah, al-Mursalat, an-Naba, and at-Takweer — because of the horrors of the Last Day and calamities of earlier nations.",
  },
  {
    t: "hair",
    q: "Fringe then parting — what changed?",
    a: "At first he followed the People of the Book (fringe) against polytheists; later, when enmity of the People of the Book became clear, he parted his hair like the Arabs. Both permissible; parting better.",
  },
  {
    t: "hair",
    q: "When did he ﷺ shave his head after the Hijrah (per an-Nawawi)?",
    a: "Only three times: al-Hudaybiyyah, Umrat al-Qada, and the Farewell Pilgrimage.",
  },
  {
    t: "rulings",
    q: "What is qaza, and what is its ruling?",
    a: "Shaving part of the head and leaving hair on other parts. Forbidden (haram).",
  },
  {
    t: "dye",
    q: "Did the Messenger of Allah ﷺ dye his hair? Evidence?",
    a: "Yes — the correct view. Abu Hurayrah said yes; Umm Salamah showed a dyed hair; Ibn Umar: he dyed his beard with safflower and saffron.",
  },
  {
    t: "dye",
    q: "Best way to change grey hair? Ruling on pure black?",
    a: "Henna and katam are best. Pure black dye is not permissible for men or women — “Change this grey hair, but avoid black.”",
  },
  {
    t: "beard",
    q: "What did the Prophet ﷺ command regarding moustache and beard?",
    a: "«Trim the moustache and let the beard grow» — and «Be different from the polytheists…»",
  },
  {
    t: "beard",
    q: "Describe the beard of the Prophet ﷺ.",
    a: "Thick and full (al-Bara); large (Ali).",
  },
  {
    t: "beard",
    q: "How to answer someone who cites Ibn Umar’s “handful” to shorten the beard?",
    a: "That was Ibn Umar’s ijtihad. Evidence is what he narrated from the Prophet ﷺ, not his own reasoning (Ibn Baz).",
  },
  {
    t: "physique",
    q: "Describe the physique of the Prophet ﷺ in one sentence.",
    a: "Well-built, of average height (neither tall nor short), broad-shouldered, with a large head and joints, thick fingers and toes, and a line of hair from chest to navel.",
  },
  {
    t: "physique",
    q: "What does “broad-shouldered” mean in al-Bara’s narration?",
    a: "The top of his back was broad.",
  },
  {
    t: "physique",
    q: "Who was Abu’t-Tufayl, and how did he describe him ﷺ?",
    a: "The last Sahabi to see him (and last to die — 110 AH). He said he was fair-skinned, good-looking, of average build.",
  },
  {
    t: "physique",
    q: "What did Ibn al-Qayyim say Allah perfected in the Prophet ﷺ?",
    a: "His beautiful qualities both outward and inward — best of creation in appearance and attitude.",
  },
  {
    t: "physique",
    q: "Describe the colour of his skin ﷺ.",
    a: "Fair with a reddish tint (darkish tone); neither extremely fair nor very dark / dark-skinned. Also: white with a reddish tint.",
  },
  {
    t: "seal",
    q: "Where was the seal of prophethood, and how big was it?",
    a: "Between / next to the shoulders — proven next to the left shoulder (al-Qurtubi). Size of a pigeon’s egg (also described like an apple).",
  },
  {
    t: "seal",
    q: "Was anything written on the seal of prophethood?",
    a: "No. Al-Qurtubi: there is no proof that Allah’s name, “Muhammad”, or any other words were written on it.",
  },
  {
    t: "seal",
    q: "What signs did the monk give Salman al-Farisi?",
    a: "Prophet in the land of the Arabs; migrate to date palms between two lava fields; accept gifts not charity; seal of prophethood between his shoulders.",
  },
  {
    t: "clothing",
    q: "Which garment did he ﷺ like best, and why?",
    a: "The qamees (chemise) — a single piece and more covering (Umm Salamah).",
  },
  {
    t: "clothing",
    q: "What did he say about white garments?",
    a: "Wear white; let the living wear them and shroud the dead in them — they are among the best of your garments.",
  },
  {
    t: "clothing",
    q: "What is a hullah, and what is the ruling on red?",
    a: "Hullah = izar + rida. Solid red forbidden; red with white stripes permissible (as he wore).",
  },
  {
    t: "clothing",
    q: "Sunnah when putting on / taking off sandals?",
    a: "Put on starting with the right; take off starting with the left — right first to be shod, last to be unshod.",
  },
  {
    t: "clothing",
    q: "May one walk in a single sandal?",
    a: "No — put both on or take both off (Abu Hurayrah / Jabir).",
  },
  {
    t: "ring",
    q: "Describe the Prophet’s ring ﷺ.",
    a: "Silver, Ethiopian stone; worn on the right hand; engraved Muhammad / Rasool / Allah on three lines; made to seal letters.",
  },
  {
    t: "ring",
    q: "Ruling on a silver ring for men?",
    a: "Permissible (consensus). Not a religious Sunnah of worship — he wore it to seal letters to kings.",
  },
  {
    t: "turban",
    q: "What is dhu’abah, and is the turban an act of worship?",
    a: "The hanging end of the turban (between the shoulders). Wearing a turban was his habit — not Sunnah as an enjoined act of worship.",
  },
  {
    t: "turban",
    q: "How long should the izar be, and what is isbal?",
    a: "To the mid-calf / calf muscle — not the ankles. Isbal is letting the garment hang below the ankles; it is prohibited.",
  },
  {
    t: "rulings",
    q: "Name ways this chapter shows prohibition of imitating disbelievers.",
    a: "Differing from polytheists in beard/moustache; later parting hair as Muslims’ marker; forbidding qaza; avoiding black dye / imitating women; praying in sandals/khuffs unlike those who remove them.",
  },
];

export const SEERAH2_QUIZ = [
  {
    t: "importance",
    q: "Studying the shama’il includes which two types?",
    opts: [
      "Only his battles and treaties",
      "Character traits and physical features",
      "Only his clothing and perfume",
      "Only the names of his Companions",
    ],
    ans: 1,
    fb: "Both khuluq (character) and khilqah (physical features) are part of the shama’il.",
  },
  {
    t: "importance",
    q: "Why is learning about the Messenger ﷺ required of every Muslim?",
    opts: [
      "Because faith is unrelated to knowledge",
      "Because the level of faith is commensurate with knowledge",
      "Because only scholars need seerah",
      "Because it replaces the prayer",
    ],
    ans: 1,
    fb: "Those with the greatest knowledge of him ﷺ have the strongest faith.",
  },
  {
    t: "importance",
    q: "Which ayah pair is cited to show Prophets were sent from among their own people?",
    opts: [
      "al-Fatihah 1:1–2",
      "al-A‘raf 7:65 and 7:73 (Hud and Salih as “their brother”)",
      "at-Tawbah 9:1–2",
      "Yasin 36:1–2",
    ],
    ans: 1,
    fb: "Hud to ‘Aad and Salih to Thamud — “their brother” — so people knew their lineage and character.",
  },
  {
    t: "importance",
    q: "Michael Hart ranked Muhammad ﷺ first among influential persons because…",
    opts: [
      "He only succeeded religiously",
      "He only succeeded politically",
      "He was supremely successful on both religious and secular levels",
      "He wrote the most books",
    ],
    ans: 2,
    fb: "Hart stressed unique success in both spheres, with lasting influence centuries later.",
  },
  {
    t: "face",
    q: "Al-Bara was asked if his face shone like a sword. He said:",
    opts: [
      "Yes, like a sword",
      "No, like the moon",
      "Like the sun only",
      "Like lightning",
    ],
    ans: 1,
    fb: "Brightness of the face — like the moon (al-Bukhari).",
  },
  {
    t: "face",
    q: "Ali’s description of the face was:",
    opts: [
      "Completely round and plump",
      "Square and flat",
      "Not plump or completely round; somewhat round",
      "Long and narrow only",
    ],
    ans: 2,
    fb: "Somewhat round — cheeks not protruding; not very round.",
  },
  {
    t: "hair",
    q: "His hair was:",
    opts: [
      "Very curly",
      "Very straight",
      "Not very curly and not very straight",
      "Always shaved",
    ],
    ans: 2,
    fb: "Wavy — between spiral-curly and completely straight (Anas).",
  },
  {
    t: "hair",
    q: "By his death, white hairs on head and beard were:",
    opts: [
      "More than a hundred",
      "No more than twenty",
      "None at all",
      "Only in the beard, hundreds",
    ],
    ans: 1,
    fb: "Anas: no more than twenty white hairs on head and beard.",
  },
  {
    t: "hair",
    q: "Which surahs gave him grey hairs?",
    opts: [
      "al-Kawthar and al-Ikhlas only",
      "Hud, al-Waqi‘ah, al-Mursalat, an-Naba, at-Takweer",
      "Only al-Baqarah",
      "Only Juz ‘Amma in full",
    ],
    ans: 1,
    fb: "Because of Resurrection horrors and nations’ calamities in those surahs.",
  },
  {
    t: "hair",
    q: "Grey hairs were found at:",
    opts: [
      "Only the crown",
      "Temple, parting, and soul patch",
      "Only the moustache",
      "Nowhere — he had none",
    ],
    ans: 1,
    fb: "TPS: temple, parting, soul patch (under the lower lip).",
  },
  {
    t: "hair",
    q: "After Hijrah, he shaved his head (an-Nawawi) at:",
    opts: [
      "Every Friday",
      "Hudaybiyyah, Umrat al-Qada, Farewell Pilgrimage",
      "Only in Makkah before Hijrah",
      "Never",
    ],
    ans: 1,
    fb: "Only those three occasions after migrating to Madinah.",
  },
  {
    t: "rulings",
    q: "Qaza is:",
    opts: [
      "Dyeing with henna",
      "Parting the hair",
      "Shaving part of the head and leaving hair elsewhere — haram",
      "Letting the beard grow",
    ],
    ans: 2,
    fb: "Forbidden in as-Sahihayn from Ibn Umar.",
  },
  {
    t: "dye",
    q: "The correct view on whether he ﷺ dyed his hair:",
    opts: [
      "He never dyed",
      "He did dye — e.g. Abu Hurayrah, Umm Salamah’s dyed hair, safflower and saffron",
      "Only Companions dyed",
      "Dyeing was invented later",
    ],
    ans: 1,
    fb: "Scholars differed; the correct view is that he did.",
  },
  {
    t: "dye",
    q: "Ruling on pure black dye for grey hair:",
    opts: [
      "Recommended for everyone",
      "Not permissible for men or women",
      "Only haram for women",
      "Obligatory in Ramadan",
    ],
    ans: 1,
    fb: "«Change this grey hair, but avoid black» (Muslim).",
  },
  {
    t: "dye",
    q: "Best way to change grey hair?",
    opts: [
      "Pure black",
      "Henna and katam",
      "Shaving the head always",
      "Leaving it with no option mentioned",
    ],
    ans: 1,
    fb: "Hadith of Abu Dharr — henna and katam.",
  },
  {
    t: "beard",
    q: "The Prophetic command is:",
    opts: [
      "Shave the beard and grow the moustache",
      "Trim the moustache and let the beard grow",
      "Trim both equally short",
      "No command about facial hair",
    ],
    ans: 1,
    fb: "Bukhari and Muslim — and differ from the polytheists.",
  },
  {
    t: "beard",
    q: "Ibn Umar cutting to a handful in Hajj is:",
    opts: [
      "A Prophetic command binding on all",
      "His ijtihad — evidence is what he narrated, not his reasoning",
      "Proof that shaving is allowed",
      "Unrelated to the beard",
    ],
    ans: 1,
    fb: "Ibn Baz: what he narrated is evidence; his own cutting is not.",
  },
  {
    t: "beard",
    q: "His beard was described as:",
    opts: [
      "Sparse and patchy",
      "Thick and full / large",
      "Always shaved",
      "Only a soul patch",
    ],
    ans: 1,
    fb: "Al-Bara: thick beard; Ali: large beard.",
  },
  {
    t: "rulings",
    q: "Parting the hair became:",
    opts: [
      "Forbidden always",
      "A defining characteristic of Muslims (Ibn Taymiyyah)",
      "Only for women",
      "Only for pilgrimage",
    ],
    ans: 1,
    fb: "Both fringe and parting permissible; parting better and became a Muslim marker.",
  },
  {
    t: "method",
    q: "Best weekly check for this course?",
    opts: [
      "Reread every page silently once a year",
      "Without notes: describe face, hair, beard, and one ruling",
      "Only watch videos",
      "Skip activities",
    ],
    ans: 1,
    fb: "Portrait Path weekly check — then reopen only the weak layer.",
  },
  {
    t: "physique",
    q: "Ali’s description of the physique included:",
    opts: [
      "Extremely tall and thin",
      "Neither tall nor short; thick fingers and toes; large head and joints; hair from chest to navel",
      "Only that he was short",
      "No description of hands or feet",
    ],
    ans: 1,
    fb: "at-Tirmidhi in ash-Shama’il — full physique details from Ali رضي الله عنه.",
  },
  {
    t: "physique",
    q: "“Broad-shouldered” means:",
    opts: [
      "He was fat",
      "The top of his back was broad",
      "He had no shoulders",
      "Only his arms were long",
    ],
    ans: 1,
    fb: "Clarified with al-Bara’s narration (Agreed upon).",
  },
  {
    t: "physique",
    q: "His skin colour was:",
    opts: [
      "Extremely fair with no tint",
      "Very dark",
      "Fair / white with a reddish tint — neither extreme",
      "Greenish",
    ],
    ans: 2,
    fb: "Anas in the Sahihayn — neither extremely fair nor dark; white with a reddish tint.",
  },
  {
    t: "seal",
    q: "Al-Qurtubi said the seal was:",
    opts: [
      "Written with “Muhammad” in gold",
      "A prominent feature next to his left shoulder, size of a pigeon’s egg, with no proven writing",
      "On his forehead",
      "Invisible",
    ],
    ans: 1,
    fb: "Proven hadiths agree on location and size; no proof of any inscription.",
  },
  {
    t: "seal",
    q: "Salman’s monk mentioned all except:",
    opts: [
      "Land of the Arabs",
      "Date palms between two lava fields",
      "Accepting charity but refusing gifts",
      "Seal between the shoulders",
    ],
    ans: 2,
    fb: "He would accept gifts but not charity — the opposite of that option.",
  },
  {
    t: "ring",
    q: "Why did he ﷺ have a ring made?",
    opts: [
      "Only as decoration",
      "Non-Arabs would not accept letters without a seal",
      "Gold was required",
      "Abu Bakr ordered it",
    ],
    ans: 1,
    fb: "Anas — for sealing letters to non-Arabs.",
  },
  {
    t: "clothing",
    q: "Isbal means:",
    opts: [
      "Wearing white only",
      "Letting a garment hang lower than the ankles",
      "Wearing a turban",
      "Walking in two sandals",
    ],
    ans: 1,
    fb: "Prohibited in clear narrations — mid-calf is the guideline for the izar.",
  },
  {
    t: "turban",
    q: "Wearing a turban is:",
    opts: [
      "An obligatory act of worship for every man",
      "His ﷺ habit/practice — not enjoined as worship on the Ummah",
      "Forbidden in black",
      "Only for Hajj",
    ],
    ans: 1,
    fb: "Habit and practice — not Sunnah as a prescribed act of worship.",
  },
];

export function seerah2CoursePath() {
  return SEERAH2_META.path;
}

export function seerah2StudyPath(lessonId) {
  const base = `${SEERAH2_META.path}/study`;
  return lessonId ? `${base}?lesson=${encodeURIComponent(lessonId)}` : base;
}

export function seerah2Banner() {
  return {
    code: "Zad Academy · Seerah (2) · Semester 2",
    title: SEERAH2_META.name,
    subtitle: SEERAH2_META.tagline,
    meta: [
      { label: "Units", value: String(SEERAH2_META.units) },
      { label: "Lessons", value: String(SEERAH2_STUDY_LESSONS.length) },
      { label: "Practice", value: "Map · Cards · Quiz" },
    ],
  };
}
