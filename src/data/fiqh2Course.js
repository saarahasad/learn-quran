/**
 * Fiqh 2 — Completion of the Book of Prayer.
 * Notes are the textbook wording. Section types:
 *   band    { tone, title }
 *   prose   { text }
 *   niche   { text, source? }   narration, full paragraph
 *   rule    { tone: "sunnah"|"mustahabb"|"makruh"|"plain", text }
 *   thread  { items: [{ n, tone, text }] }
 *   halves  { items: [{ n, text }] }
 *   strip   { items: [{ prayer, count }] }
 *   ring    { items: FIQH2_RING }
 *   soon    { title, body }
 */

export const FIQH2_META = {
  id: "fiqh-2",
  name: "Fiqh 2",
  nameAr: "كتاب الصلاة",
  tagline: "Completion of the Book of Prayer.",
  description:
    "We will study this semester the optional prayer and its categories and then the prayer of Kusuf (solar eclipse) and al-Istisqa (rain-seeking); the times when it is forbidden to pray; the prostration of forgetfulness, recitation and thankfulness; the Jumuah prayer; the rulings of the congregational and the Eid prayers; the issue of leading the prayer as an Imam and the rulings pertaining to it; the prayer of people with excuses and funeral prayer and its rulings. Allah is the Granter of success.",
  path: "/fiqh-2",
  category: "Fiqh",
  meta: "17 lessons · Notes, flashcards & quiz",
  accent: "clay",
  topics: ["Voluntary prayers", "Witr and Duha", "Eclipse prayer", "Jumuah, Eid, and the funeral"],
  units: 6,
};

const soon = (title) => [
  {
    type: "soon",
    title,
    body: "The notes for this chapter are not on the pages added so far. The lesson stays in the contents so Fiqh 2 keeps the order of the book.",
  },
];

export const FIQH2_RING = [
  { id: "istisqa", label: "Prayer for rain (istisqa)", tone: "teal", draft: true },
  { id: "eclipse", label: "Eclipse prayer", tone: "rose" },
  { id: "eid", label: "Eid prayer", tone: "sage", draft: true },
  { id: "excuses", label: "Prayers of those who have excuses", tone: "sky", draft: true },
  { id: "imam", label: "Leading the prayer", tone: "lime", draft: true },
  {
    id: "jumuah",
    label: "Prayers in congregation and Jumuah (Friday) prayer",
    tone: "gold",
    draft: true,
  },
  { id: "forbidden", label: "Times when it is forbidden to pray", tone: "peach", draft: true },
  { id: "duha", label: "Duha prayer", tone: "red" },
  { id: "witr", label: "Witr prayer", tone: "cyan" },
  { id: "voluntary", label: "Voluntary prayers and rulings thereon", tone: "plum" },
  {
    id: "sujud",
    label:
      "Prostration of forgetfulness (sujud as-sahw), prostration of recitation (sujud at-tilawah), and prostration of gratitude (sujud ash-shukr)",
    tone: "blue",
    draft: true,
  },
  { id: "funerals", label: "Funerals and rulings thereon", tone: "navy", draft: true },
];

export const FIQH2_UNITS = [
  {
    id: "opening",
    title: "This semester",
    titleAr: "هذا الفصل",
    lessons: [
      {
        id: "semester",
        title: "Opening & contents",
        heading: "Completion of the Book of Prayer",
        icon: "١",
        sections: [
          {
            type: "prose",
            keys: [
              "optional prayer and its categories",
              "Kusuf (solar eclipse)",
              "al-Istisqa (rain-seeking)",
              "times when it is forbidden to pray",
              "prostration of forgetfulness, recitation and thankfulness",
              "Jumuah prayer",
              "congregational and the Eid prayers",
              "leading the prayer as an Imam",
              "prayer of people with excuses",
              "funeral prayer",
            ],
            text: "We will study this semester the optional prayer and its categories and then the prayer of Kusuf (solar eclipse) and al-Istisqa (rain-seeking); the times when it is forbidden to pray; the prostration of forgetfulness, recitation and thankfulness; the Jumuah prayer; the rulings of the congregational and the Eid prayers; the issue of leading the prayer as an Imam and the rulings pertaining to it; the prayer of people with excuses and funeral prayer and its rulings. Allah is the Granter of success.",
          },
          { type: "band", tone: "clay", title: "Contents" },
          { type: "ring", items: FIQH2_RING },
        ],
      },
    ],
  },
  {
    id: "voluntary-unit",
    title: "Voluntary prayers",
    titleAr: "صلاة التطوع",
    lessons: [
      {
        id: "voluntary",
        title: "Voluntary prayers",
        icon: "٢",
        sections: [
          { type: "band", tone: "rose", title: "Voluntary prayers" },
          {
            type: "prose",
            keys: ["not obligatory or mandatory"],
            text: "The word voluntary refers to doing something that is not obligatory or mandatory. For example, Allah ﷻ says: [But whoever volunteers to give more, it is better for them] [al-Baqarah 2:184].",
          },
          {
            type: "prose",
            keys: ["taking it upon oneself to do an act of worship"],
            text: "Thus it means taking it upon oneself to do an act of worship.",
          },
          {
            type: "prose",
            keys: ["non-obligatory prayers", "Sunnah or mustahabb (recommended)"],
            text: "With regard to prayers, in Islamic terminology, it refers to offering non-obligatory prayers. Such prayers may also be called Sunnah or mustahabb (recommended).",
          },
          { type: "band", tone: "gold", title: "The virtue of voluntary prayers" },
          {
            type: "niche",
            keys: [
              "religious duties that I have enjoined upon him",
              "nafil (supererogatory) acts of worship until I love him",
            ],
            text: "The Prophet ﷺ always offered voluntary prayers and urged others to do them, on more than one occasion, the most famous of which is that which is mentioned in the hadith of Abu Hurayrah رضي الله عنه, who said: The Messenger of Allah ﷺ said: «Allah ﷻ said: 'Whoever shows enmity to a close friend of Mine, then I have declared war against him. And My slave does not draw near to Me with anything more beloved to Me than the religious duties that I have enjoined upon him. And My slave continues to draw near to Me with nafil (supererogatory) acts of worship until I love him. …'» Narrated by al-Bukhari and Muslim.",
          },
          { type: "band", tone: "clay", title: "Standing in voluntary prayers" },
          {
            type: "prose",
            keys: ["essential part (rukn, lit. a pillar)", "his prayer is invalid"],
            text: "Standing is an essential part (rukn, lit. a pillar) of obligatory prayers, and whoever does not do it when he is able to do it, his prayer is invalid.",
          },
          {
            type: "prose",
            keys: [
              "permissible to pray standing or sitting",
              "half the reward of one who prays standing",
              "unable to stand, he will have a reward like that of one who prays standing",
            ],
            text: "In the case of supererogatory prayers, however, it is permissible to pray standing or sitting, although standing is better when one is able to do it. If someone prays sitting when he is able to stand, he will have half the reward of one who prays standing. Whoever prays sitting when he is unable to stand, he will have a reward like that of one who prays standing.",
          },
          {
            type: "niche",
            keys: [
              "Whoever prays standing, that is better",
              "half the reward of the one who prays standing",
              "lying down will have half the reward of one who prays sitting",
            ],
            text: "It was narrated that Imran ibn Husayn رضي الله عنه said: I asked the Prophet ﷺ about a man's praying whilst sitting. He said: «Whoever prays standing, that is better, and whoever prays sitting will have half the reward of the one who prays standing. Whoever prays lying down will have half the reward of one who prays sitting.» Narrated by al-Bukhari.",
          },
          {
            type: "rule",
            tone: "sunnah",
            keys: ["sit cross-legged (tarabbu)"],
            text: "The Sunnah for one who prays sitting is to sit cross-legged (tarabbu).",
          },
          {
            type: "niche",
            text: "It was narrated that Aisha رضي الله عنها said: I saw the Prophet ﷺ praying, sitting cross-legged. Narrated by an-Nasai; classed as sahih by al-Albani.",
          },
        ],
      },
      {
        id: "wisdom",
        title: "Wisdom and the two types",
        icon: "٣",
        sections: [
          {
            type: "band",
            tone: "rose",
            title: "The wisdom behind the prescription of voluntary prayer:",
          },
          {
            type: "prose",
            text: "There are several reasons why voluntary prayer is prescribed:",
          },
          {
            type: "thread",
            items: [
              {
                n: "1",
                tone: "navy",
                keys: [
                  "raise the believer in status",
                  "increase his good deeds, and erase his bad deeds",
                  "raise you in status one degree",
                  "erase one bad deed",
                ],
                text: "To raise the believer in status, increase his good deeds, and erase his bad deeds. It was narrated from Thawban رضي الله عنه that he was asked which deed is most beloved to Allah. He said: I asked the Messenger of Allah ﷺ about that, and he said: «You should prostrate a great deal, for you will not do one prostration but Allah will raise you in status one degree thereby, and erase one bad deed from your record thereby.» Narrated by Muslim.",
              },
              {
                n: "2",
                tone: "rose",
                keys: ["attaining admittance to Paradise", "prostrating a great deal"],
                text: "Offering a lot of supererogatory prayers is one of the greatest means of attaining admittance to Paradise. It was narrated that Rabeeah ibn Ka'b al-Aslami رضي الله عنه said: I stayed overnight with the Messenger of Allah ﷺ, and I brought him water for wudu and other purposes. He said to me: «Ask (whatever you wish).» I said: I ask you to let me be with you in Paradise. He said: «Is there anything else?» I said: That is all. He said: «Then help me so that you may attain that by prostrating a great deal.» Narrated by Muslim.",
              },
              {
                n: "3",
                tone: "sky",
                keys: [
                  "Completing what is lacking of obligatory prayers",
                  "obligatory prayers will be completed with his voluntary prayers",
                ],
                text: "Completing what is lacking of obligatory prayers, and making up for that on the Day of Resurrection, as mentioned in the hadith of Abu Hurayrah رضي الله عنه, according to which the Prophet ﷺ said: «The first thing for which the Muslim will be brought to account on the Day of Resurrection will be prayer. If he completed it, all well and good; otherwise, it will be said: Look and see whether he has any voluntary prayers to his credit. If he has voluntary prayers to his credit, the obligatory prayers will be completed with his voluntary prayers. Then the same will be done with regard to all other obligatory actions.» Narrated by Abu Dawud and an-Nasai; classed as sahih by al-Albani.",
              },
            ],
          },
          { type: "band", tone: "gold", title: "Voluntary prayers are of two types:" },
          {
            type: "halves",
            items: [
              {
                n: "1",
                keys: ["connected to a particular time"],
                text: "Voluntary prayers that are connected to a particular time: they are either connected to the obligatory prayers, like the regular Sunnah prayers, or are not connected to them, such as Witr, Duha and so on.",
              },
              {
                n: "2",
                keys: ["not connected to a specific time"],
                text: "Voluntary prayers that are not connected to a specific time; they are called voluntary in a general sense, such as the night prayers, and voluntary prayers during the day, on condition that they are not offered at times when prayer is prohibited.",
              },
            ],
          },
        ],
      },
      {
        id: "congregation",
        title: "In congregation",
        heading: "Is it Sunnah to offer voluntary prayers in congregation?",
        icon: "٤",
        sections: [
          {
            type: "prose",
            keys: ["only the following voluntary prayers in congregation"],
            text: "It is Sunnah to offer only the following voluntary prayers in congregation:",
          },
          {
            type: "niche",
            keys: ["eclipse prayer", "As-salatu jami'ah"],
            text: "The eclipse prayer, because of the proven report from Abdullah ibn Amr رضي الله عنه, who said: When the sun was eclipsed at the time of the Messenger of Allah ﷺ, the call went out: \"As-salatu jami'ah (congregational prayer is about to begin).\" Narrated by al-Bukhari and Muslim.",
          },
          {
            type: "niche",
            keys: [
              "Taraweeh",
              "pray behind one reciter (imam)",
              "what they sleep and miss is better than what they pray",
            ],
            text: "Taraweeh, because of the report from Abd ar-Rahman ibn Abd al-Qari, that he said: I went out with Umar ibn al-Khattab رضي الله عنه to the mosque one night in Ramadan, and we saw the people scattered throughout the mosque, one man praying by himself, and another man praying with a small group following him. Umar said: \"I think that if I gather these people to pray behind one reciter (imam), that will be better.\" Then he decided to do that, and he gathered them to pray behind Ubay ibn Ka'b. Then I went out with him again on another night, and the people were praying behind their reciter (imam). Umar said: \"What a good new practice this is, but what they sleep and miss is better than what they pray,\" referring to prayer at the end of the night, because the people used to pray qiyam at the beginning of the night. Narrated by al-Bukhari.",
          },
          {
            type: "niche",
            keys: ["Prayer for rain (istisqa)", "two rakahs as he used to pray on the two Eids"],
            text: "Prayer for rain (istisqa), because of the report narrated from Ibn Abbas رضي الله عنه, which says that he was asked about how the Messenger of Allah ﷺ prayed for rain. He said: The Messenger of Allah ﷺ went out wearing humble clothes, showing humility and beseeching Allah. Then he sat on the minbar, but he did not give a khutbah like this khutbah of yours; rather he continued to offer supplication (dua), beseech Allah and recite takbeer, then he prayed two rakahs as he used to pray on the two Eids. Narrated by an-Nasai; classed as hasan by al-Albani.",
          },
        ],
      },
      {
        id: "rawatib",
        title: "The regular Sunnah prayers",
        heading: "The regular Sunnah prayers (as-sunan ar-rawatib)",
        icon: "٥",
        sections: [
          {
            type: "niche",
            keys: ["twelve rakahs", "build a house for him in Paradise"],
            text: "It is Sunnah for the Muslim to regularly pray twelve rakahs [of Sunnah prayers] every day and night, because the Prophet ﷺ said: «There is no Muslim who prays twelve rakahs to Allah ﷻ every day, but Allah will build a house for him in Paradise.» Narrated by Muslim.",
          },
          { type: "band", tone: "gold", title: "They are as follows:" },
          {
            type: "prose",
            keys: [
              "Four rakahs before Zuhr and two after",
              "two after Maghrib",
              "two after Isha",
              "two before Fajr",
            ],
            text: "Four rakahs before Zuhr and two after; two after Maghrib; two after Isha; and two before Fajr.",
          },
          {
            type: "strip",
            items: [
              { prayer: "Zuhr", count: "Four before and two after" },
              { prayer: "Maghrib", count: "Two after" },
              { prayer: "Isha", count: "Two after" },
              { prayer: "Fajr", count: "Two before" },
            ],
          },
          {
            type: "prose",
            keys: ["four rakahs before Zuhr and four after", "forbid him to the Fire"],
            text: "It is also Sunnah to pray four rakahs before Zuhr and four after. It was narrated from Umm Habibah رضي الله عنها that she heard the Prophet ﷺ say: «Whoever regularly prays four rakahs before Zuhr and four after it, Allah ﷻ will forbid him to the Fire.» Narrated by Abu Dawud and an-Nasai; classed as sahih by al-Albani.",
          },
          {
            type: "prose",
            keys: ["two rakahs before Fajr", "better than this world and everything in it"],
            text: "The most important of these regular Sunnah prayers are the two rakahs before Fajr, because the Prophet ﷺ said: «The two rakahs of Fajr are better than this world and everything in it.» Narrated by Muslim.",
          },
          {
            type: "niche",
            keys: ["never more assiduous", "two rakahs before Fajr"],
            text: "It was narrated from Aisha رضي الله عنها: The Prophet ﷺ was never more assiduous in doing any supererogatory prayer than he was in praying the two rakahs before Fajr. Agreed upon.",
          },
          {
            type: "rule",
            tone: "mustahabb",
            keys: ["four rakahs before Asr", "not one of the regular Sunnah prayers"],
            text: "It is mustahabb to pray four rakahs before Asr, but that is not one of the regular Sunnah prayers, because the Prophet ﷺ said: «May Allah have mercy upon a man who prays four rakahs before Asr.» Narrated by Ahmad and at-Tirmidhi; classed as hasan by al-Albani.",
          },
          {
            type: "rule",
            tone: "mustahabb",
            keys: ["two rakahs between the adhan and the iqamah", "for whoever wants to do that"],
            text: "It is also mustahabb to pray two rakahs between the adhan and the iqamah, because the Prophet ﷺ said: «Between the two calls there is a prayer, between the two calls there is a prayer,» and when he said it the third time, he added: «for whoever wants to do that.» Narrated by al-Bukhari and Muslim.",
          },
          {
            type: "niche",
            keys: ["Pray before Maghrib", "For whoever wants to do that"],
            text: "And he ﷺ said: «Pray before Maghrib, pray before Maghrib, pray before Maghrib.» Then he said: «For whoever wants to do that.» Narrated by Ahmad and Abu Dawud with a sahih isnad.",
          },
        ],
      },
    ],
  },
  {
    id: "witr-unit",
    title: "Witr",
    titleAr: "الوتر",
    lessons: [
      {
        id: "witr",
        title: "Witr",
        icon: "٦",
        sections: [
          { type: "band", tone: "cyan", title: "Witr:" },
          {
            type: "rule",
            tone: "sunnah",
            keys: ["confirmed Sunnah (Sunnah muakkadah)", "odd-numbered (witr)"],
            text: "Witr is a confirmed Sunnah (Sunnah muakkadah). The Prophet ﷺ said: «Indeed Allah is One and He loves that which is odd-numbered (witr).» Narrated by al-Bukhari and Muslim.",
          },
          {
            type: "prose",
            keys: ["between Isha prayer and the break of dawn"],
            text: "The time for Witr is between Isha prayer and the break of dawn, because the Prophet ﷺ said: «Allah has prescribed for you an additional prayer that is better for you than red camels [the most valuable kind]: Witr prayer, between Isha prayer and the break of dawn.» Narrated by Abu Dawud and at-Tirmidhi; classed as sahih by al-Albani, except the phrase «better for you than red camels.»",
          },
          {
            type: "niche",
            keys: [
              "beginning of the night",
              "will not get up",
              "end of the night",
              "prayer at the end of the night is witnessed, and that is better",
            ],
            text: "It is recommended to hasten to pray Witr at the beginning of the night for one who thinks it most likely that he will not get up during the night; it is recommended to delay it for the one who thinks it most likely that he will get up to pray at the end of the night, because of the hadith of Jabir رضي الله عنه, according to which the Messenger of Allah ﷺ said: «Whoever fears that he will not get up at the end of the night, let him pray Witr at the beginning of the night. Whoever thinks it most likely that he will get up at the end of the night, let him pray Witr at the end of the night, for prayer at the end of the night is witnessed, and that is better.» Narrated by Muslim.",
          },
        ],
      },
      {
        id: "witr-how",
        title: "How Witr is done",
        heading: "How Witr prayer is done",
        icon: "٧",
        sections: [
          {
            type: "prose",
            keys: [
              "two rakahs, then saying the tasleem, then praying another rakah",
              "three rakahs one after another, with one tashahhud and one tasleem",
            ],
            text: "Witr is done by praying two rakahs, then saying the tasleem, then praying another rakah. It may also be done by praying three rakahs one after another, with one tashahhud and one tasleem, because of the hadith of Aisha رضي الله عنها: The Prophet ﷺ used to pray Witr with three [rakahs], in which he did not sit except in the last of them. Narrated by an-Nasai; classed as sahih by al-Albani.",
          },
          {
            type: "rule",
            tone: "makruh",
            keys: ["two tashahhuds and one tasleem", "not resemble Maghrib prayer"],
            text: "It is makruh to pray Witr with two tashahhuds and one tasleem, because the Prophet ﷺ forbade that, so that it would not resemble Maghrib prayer.",
          },
          {
            type: "prose",
            keys: ["five or seven rakahs", "fifth or seventh rakah only"],
            text: "Witr is valid with five or seven rakahs in which one sits in the fifth or seventh rakah only, because of the report narrated from Aisha رضي الله عنها: The Messenger of Allah ﷺ used to pray thirteen rakahs at night, [praying the first eight two by two, at the end] of which he prayed Witr with five rakahs, in which he did not sit except in the last of them. Narrated by Muslim.",
          },
          {
            type: "niche",
            keys: ["seven or five", "not separating them with salam or speaking"],
            text: "And because Umm Salamah رضي الله عنها said: The Messenger of Allah ﷺ would pray Witr with seven or five [rakahs], not separating them with salam or speaking. Narrated by Ahmad and an-Nasai with a sahih isnad.",
          },
          {
            type: "prose",
            keys: ["nine rakahs", "eighth and ninth"],
            text: "It may be prayed with nine rakahs, sitting to recite the tashahhud in the eighth and ninth rakahs. It was narrated from Aisha رضي الله عنها that she was asked about the Witr of the Messenger of Allah ﷺ and she said: We used to prepare the siwak and his wudu-water for him, and Allah would cause him to wake up during the night whenever He willed. He would use the siwak, do wudu and pray nine rakahs, but he would not sit in them except in the eighth [rakah], when he would remember Allah, praise Him and call upon Him, then he would get up without saying the tasleem; he would get up and pray the ninth [rakah]… Narrated by Muslim.",
          },
          { type: "band", tone: "gold", title: "Number of rakahs of Witr:" },
          {
            type: "prose",
            keys: ["minimum is one rakah"],
            text: "The minimum is one rakah, because of the report from Ibn Umar and Ibn Abbas رضي الله عنهما, according to which the Prophet ﷺ said: «Witr is one rakah at the end of the night.» Narrated by Muslim.",
          },
          {
            type: "prose",
            keys: ["least best is three rakahs"],
            text: "The least best is three rakahs, because of the report narrated by Aisha رضي الله عنها, according to which the Prophet ﷺ would pray four [rakahs], and do not ask how beautiful and long they were; then he would pray four [rakahs], and do not ask how beautiful and long they were; then he would pray three. Agreed upon.",
          },
          { type: "band", tone: "plum", title: "The best way of praying Witr:" },
          {
            type: "prose",
            keys: ["eleven rakahs", "thirteen rakahs", "least best way is to pray three rakahs"],
            text: "is for the Muslim to pray eleven rakahs. This is the soundest and most commonly narrated report. There is also nothing wrong with praying thirteen rakahs, and the least best way is to pray three rakahs.",
          },
          { type: "band", tone: "rose", title: "What the Muslim should recite in Witr prayer:" },
          {
            type: "prose",
            keys: ["Surat al-A'la", "Surat al-Kafirun", "Surat al-Ikhlas"],
            text: "The Sunnah for the one who prays Witr with three rakahs is to recite Surat al-A'la after al-Fatihah in the first rakah, Surat al-Kafirun in the second, and Surat al-Ikhlas in the third. He may sometimes recite other passages from the Quran that he is able to recite.",
          },
          {
            type: "niche",
            keys: ["Sabbih isma Rabbik al-A'laa", "Qul yaa ayyuha'l-kaafiroon", "Qul Huwa Allahu Ahad"],
            text: "It was narrated that Ubay ibn Ka'b رضي الله عنه said: The Messenger of Allah ﷺ used to recite {Sabbih isma Rabbik al-A'laa} [in the first rakah of Witr]; in the second [rakah] he would recite {Qul yaa ayyuha'l-kaafiroon} and in the third he would recite {Qul Huwa Allahu Ahad}, and he would not say the tasleem except in the last [rakah]. Narrated by an-Nasai; classed as sahih by al-Albani.",
          },
        ],
      },
    ],
  },
  {
    id: "duha-unit",
    title: "Duha",
    titleAr: "الضحى",
    lessons: [
      {
        id: "duha",
        title: "Duha prayer",
        icon: "٨",
        sections: [
          {
            type: "band",
            tone: "gold",
            title: "Duha prayer, which is also called salat al-awwabeen (prayer of the penitents):",
          },
          {
            type: "prose",
            keys: ["salat al-ishraq (prayer after sunrise)", "not two different prayers"],
            text: "It is also known as salat al-ishraq (prayer after sunrise) if it is offered at the beginning of its time; these are not two different prayers. It is so called because it is done after the sun has risen and become higher in the sky.",
          },
          {
            type: "rule",
            tone: "mustahabb",
            keys: ["fast three days of every month", "pray Duha", "sleep after praying Witr"],
            text: "It is mustahabb for the Muslim to pray Duha, because of the report narrated from Abu Hurayrah رضي الله عنه, who said: My close friend the Prophet ﷺ advised me to do three things that I shall not give up until I die: to fast three days of every month, to pray Duha, and to sleep after praying Witr. Narrated by al-Bukhari and Muslim.",
          },
          { type: "band", tone: "gold", title: "Its virtue" },
          {
            type: "niche",
            keys: ["two rakahs offered in the forenoon (Duha) will suffice"],
            text: "There are several reports which speak of its virtue, such as the report narrated from Abu Dharr رضي الله عنه, from the Prophet ﷺ, that he said: «Every morning, a charity is due from each one of you for every bone of the fingers and toes. Every tasbeehah [saying SubhanAllah (Glory be to Allah)] is a charity, every tahmeedah [saying Alhamdu Lillah (Praise be to Allah)] is a charity, every tahleelah [saying Laa ilaaha illa Allah (There is no god worthy of worship except Allah)] is a charity, every takbeerah [saying Allahu akbar (Allah is most great)] is a charity, enjoining what is right is a charity, and forbidding what is wrong is a charity, but two rakahs offered in the forenoon (Duha) will suffice for that.» Narrated by Muslim.",
          },
          { type: "band", tone: "plum", title: "Time of Duha:" },
          {
            type: "prose",
            keys: ["height of a spear", "twelve minutes after sunrise", "twelve minutes before it begins"],
            text: "The time for Duha begins when the sun has risen to the height of a spear – that is, approximately twelve minutes after sunrise – until just before Zuhr, that is, approximately twelve minutes before it begins.",
          },
          {
            type: "niche",
            keys: ["heat of the sun grows intense", "prayer of the penitents"],
            text: "It is preferable to pray it when the heat of the sun grows intense. It was narrated from Zayd ibn Arqam that the Messenger of Allah ﷺ went out to some people when they were praying Duha in the mosque of Quba after the sun had risen. The Messenger of Allah ﷺ said: «The prayer of the penitents is when the young camels feel the heat of the hot sand.» Narrated by Muslim.",
          },
          { type: "band", tone: "teal", title: "Number of rakahs in Duha prayer" },
          {
            type: "prose",
            keys: ["two rakahs", "eight rakahs"],
            text: "It may be prayed with two rakahs, because of the hadith of Abu Dharr رضي الله عنه quoted above, up to eight rakahs, because of the proven report from Umm Hani رضي الله عنها, according to which, on the day of the conquest of Makkah, the Prophet ﷺ did ghusl in her house, then he prayed eight rakahs. Agreed upon.",
          },
          {
            type: "prose",
            keys: ["bowed and prostrated properly"],
            text: "According to another version: I never saw any prayer more brief than it, but he bowed and prostrated properly.",
          },
          {
            type: "prose",
            keys: ["twelve rakahs"],
            text: "It may be increased to twelve rakahs, because that is proven in the Sunnah.",
          },
          {
            type: "rule",
            tone: "sunnah",
            keys: ["tasleem after every two rakahs", "two [rakahs] by two"],
            text: "If a person prays more than two rakahs, the best is for him to say the tasleem after every two rakahs, because the Prophet ﷺ said: «The [voluntary] prayers of the night and the day are to be done two [rakahs] by two.» Narrated by Ahmad; classed as sahih by al-Albani.",
          },
        ],
      },
    ],
  },
  {
    id: "eclipse-unit",
    title: "Eclipse prayer",
    titleAr: "صلاة الكسوف",
    lessons: [
      {
        id: "eclipse",
        title: "Eclipse prayer",
        icon: "٩",
        sections: [
          { type: "band", tone: "rose", title: "Eclipse prayer" },
          {
            type: "prose",
            keys: ["sun or moon", "completely or partially"],
            text: "An eclipse occurs: when the light of either the sun or moon disappears, completely or partially.",
          },
          {
            type: "rule",
            tone: "sunnah",
            keys: ["confirmed Sunnah (Sunnah muakkadah)", "when the reason for it is present"],
            text: "Ruling on the eclipse prayer: it is a confirmed Sunnah (Sunnah muakkadah) when the reason for it is present.",
          },
          { type: "band", tone: "clay", title: "Evidence for it being prescribed:" },
          {
            type: "niche",
            keys: [
              "two of the signs of Allah",
              "do not become eclipsed because of the death or the life of anyone",
              "pray until the eclipse ends",
            ],
            text: "The Prophet ﷺ did it and enjoined it, as we see in the hadith of al-Mugheerah ibn Shu'bah رضي الله عنه who said: The sun was eclipsed on the day [the Prophet's son] Ibrahim died, and the people said: It has become eclipsed because of the death of Ibrahim. But the Messenger of Allah ﷺ said: «The sun and moon are two of the signs of Allah; they do not become eclipsed because of the death or the life of anyone. So if you see that happen to either of them, then call upon Allah in supplication and pray until the eclipse ends.»",
          },
          {
            type: "rule",
            tone: "mustahabb",
            keys: ["mustahabb for the call to be given", "As-salatu jami'ah"],
            text: "When an eclipse occurs, it is mustahabb for the call to be given, As-salatu jami'ah (congregational prayer is about to begin).",
          },
          {
            type: "niche",
            keys: ["As-salatu jami'ah"],
            text: "It was narrated that Abdullah ibn Amr said: When the sun was eclipsed at the time of the Messenger of Allah ﷺ, the call was given, As-salatu jami'ah (congregational prayer is about to begin). Agreed upon.",
          },
        ],
      },
    ],
  },
  {
    id: "rest",
    title: "The rest of the book",
    titleAr: "بقية الكتاب",
    lessons: [
      {
        id: "forbidden",
        title: "Times when it is forbidden to pray",
        icon: "١٠",
        draft: true,
        sections: soon("Times when it is forbidden to pray"),
      },
      {
        id: "sujud",
        title: "Prostrations of forgetfulness, recitation and gratitude",
        icon: "١١",
        draft: true,
        sections: soon(
          "Prostration of forgetfulness (sujud as-sahw), prostration of recitation (sujud at-tilawah), and prostration of gratitude (sujud ash-shukr)",
        ),
      },
      {
        id: "jumuah",
        title: "Congregation and Jumuah",
        icon: "١٢",
        draft: true,
        sections: soon("Prayers in congregation and Jumuah (Friday) prayer"),
      },
      {
        id: "eid",
        title: "Eid prayer",
        icon: "١٣",
        draft: true,
        sections: soon("Eid prayer"),
      },
      {
        id: "imam",
        title: "Leading the prayer",
        icon: "١٤",
        draft: true,
        sections: soon("Leading the prayer"),
      },
      {
        id: "excuses",
        title: "Prayers of those who have excuses",
        icon: "١٥",
        draft: true,
        sections: soon("Prayers of those who have excuses"),
      },
      {
        id: "istisqa",
        title: "Prayer for rain",
        icon: "١٦",
        draft: true,
        sections: soon("Prayer for rain (istisqa)"),
      },
      {
        id: "funerals",
        title: "Funerals and rulings thereon",
        icon: "١٧",
        draft: true,
        sections: soon("Funerals and rulings thereon"),
      },
    ],
  },
  {
    id: "practice",
    title: "Practice",
    titleAr: "المراجعة",
    lessons: [
      { id: "flashcards", title: "Flashcards", icon: "🃏", kind: "tool", badge: "24" },
      { id: "quiz", title: "Knowledge Quiz", icon: "✏️", kind: "tool", badge: "12" },
    ],
  },
];

export const FIQH2_LESSONS = FIQH2_UNITS.flatMap((unit) =>
  unit.lessons.map((lesson) => ({
    ...lesson,
    unitId: unit.id,
    unitTitle: unit.title,
    unitTitleAr: unit.titleAr,
  })),
);

export const FIQH2_STUDY_LESSONS = FIQH2_LESSONS.filter((lesson) => lesson.kind !== "tool");

export const FIQH2_TOPICS = [
  { id: "all", label: "All topics" },
  { id: "voluntary", label: "Voluntary prayers" },
  { id: "rawatib", label: "Regular Sunnah prayers" },
  { id: "witr", label: "Witr" },
  { id: "duha", label: "Duha" },
  { id: "eclipse", label: "Eclipse prayer" },
];

export const FIQH2_FLASHCARDS = [
  {
    t: "voluntary",
    q: "What does the word voluntary refer to?",
    a: "Doing something that is not obligatory or mandatory. It means taking it upon oneself to do an act of worship.",
  },
  {
    t: "voluntary",
    q: "What does voluntary prayer mean in Islamic terminology, and what else may it be called?",
    a: "Offering non-obligatory prayers. Such prayers may also be called Sunnah or mustahabb (recommended).",
  },
  {
    t: "voluntary",
    q: "Which hadith is the most famous on the virtue of voluntary prayers, and who narrated it?",
    a: "The hadith of Abu Hurayrah رضي الله عنه: Allah ﷻ said that His slave does not draw near with anything more beloved than the religious duties enjoined upon him, and continues to draw near with nafil until He loves him. Narrated by al-Bukhari and Muslim.",
  },
  {
    t: "voluntary",
    q: "What is the ruling on standing in an obligatory prayer, for the one who is able?",
    a: "Standing is an essential part (rukn, lit. a pillar). Whoever does not do it when he is able, his prayer is invalid.",
  },
  {
    t: "voluntary",
    q: "What is the reward of a voluntary prayer offered sitting?",
    a: "Sitting when one is able to stand brings half the reward of one who prays standing. Sitting when one is unable to stand brings a reward like that of one who prays standing.",
  },
  {
    t: "voluntary",
    q: "What did the Prophet ﷺ say about praying lying down?",
    a: "Whoever prays lying down will have half the reward of one who prays sitting. Narrated by al-Bukhari, from Imran ibn Husayn رضي الله عنه.",
  },
  {
    t: "voluntary",
    q: "How does the one who prays sitting sit, and what is the report?",
    a: "The Sunnah is to sit cross-legged (tarabbu). Aisha رضي الله عنها saw the Prophet ﷺ praying, sitting cross-legged. Narrated by an-Nasai; classed as sahih by al-Albani.",
  },
  {
    t: "voluntary",
    q: "What are the three reasons voluntary prayer is prescribed?",
    a: "1. To raise the believer in status, increase good deeds, and erase bad deeds.\n2. It is one of the greatest means of attaining admittance to Paradise.\n3. It completes what is lacking of obligatory prayers on the Day of Resurrection.",
  },
  {
    t: "voluntary",
    q: "What are the two types of voluntary prayer?",
    a: "1. Connected to a particular time: either to the obligatory prayers, like the regular Sunnah prayers, or not connected to them, such as Witr and Duha.\n2. Not connected to a specific time, such as the night prayers and voluntary prayers during the day, on condition that they are not offered at times when prayer is prohibited.",
  },
  {
    t: "voluntary",
    q: "Which voluntary prayers is it Sunnah to offer in congregation?",
    a: "Only the eclipse prayer, Taraweeh, and the prayer for rain (istisqa).",
  },
  {
    t: "rawatib",
    q: "What is the reward of regularly praying twelve rakahs every day and night?",
    a: "Allah will build a house for him in Paradise. Narrated by Muslim.",
  },
  {
    t: "rawatib",
    q: "What are the twelve regular Sunnah rakahs?",
    a: "Four rakahs before Zuhr and two after; two after Maghrib; two after Isha; and two before Fajr.",
  },
  {
    t: "rawatib",
    q: "Which of the regular Sunnah prayers are the most important, and why?",
    a: "The two rakahs before Fajr. The Prophet ﷺ said: «The two rakahs of Fajr are better than this world and everything in it.» He was never more assiduous in any supererogatory prayer than these two. Agreed upon.",
  },
  {
    t: "rawatib",
    q: "What is the ruling on four rakahs before Asr?",
    a: "It is mustahabb, but it is not one of the regular Sunnah prayers. The Prophet ﷺ said: «May Allah have mercy upon a man who prays four rakahs before Asr.» Narrated by Ahmad and at-Tirmidhi; classed as hasan by al-Albani.",
  },
  {
    t: "witr",
    q: "What is the ruling on Witr, and when is its time?",
    a: "Witr is a confirmed Sunnah (Sunnah muakkadah). Its time is between Isha prayer and the break of dawn.",
  },
  {
    t: "witr",
    q: "For whom is it recommended to pray Witr at the beginning of the night, and for whom at the end?",
    a: "Hasten to it at the beginning if one thinks it most likely he will not get up. Delay it if one thinks it most likely he will get up, for prayer at the end of the night is witnessed, and that is better. Narrated by Muslim, from Jabir رضي الله عنه.",
  },
  {
    t: "witr",
    q: "How may Witr of three rakahs be prayed, and what is makruh?",
    a: "Two rakahs, then the tasleem, then another rakah. Or three rakahs one after another, with one tashahhud and one tasleem. It is makruh to pray it with two tashahhuds and one tasleem, so that it would not resemble Maghrib prayer.",
  },
  {
    t: "witr",
    q: "What is the minimum, the least best, and the best number of rakahs for Witr?",
    a: "The minimum is one rakah. The least best is three. The best way is eleven. There is also nothing wrong with thirteen.",
  },
  {
    t: "witr",
    q: "What is the Sunnah to recite in Witr of three rakahs?",
    a: "After al-Fatihah: Surat al-A'la in the first, Surat al-Kafirun in the second, and Surat al-Ikhlas in the third. He may sometimes recite other passages.",
  },
  {
    t: "duha",
    q: "What other names does Duha prayer have?",
    a: "Salat al-awwabeen (prayer of the penitents). It is also known as salat al-ishraq (prayer after sunrise) if it is offered at the beginning of its time. These are not two different prayers.",
  },
  {
    t: "duha",
    q: "When does the time of Duha begin and end, and when is it preferable?",
    a: "From when the sun has risen to the height of a spear — approximately twelve minutes after sunrise — until just before Zuhr, approximately twelve minutes before it begins. It is preferable when the heat of the sun grows intense.",
  },
  {
    t: "duha",
    q: "How many rakahs may Duha be, and how is the tasleem given?",
    a: "Two rakahs, up to eight, and it may be increased to twelve. If more than two, the best is to say the tasleem after every two rakahs.",
  },
  {
    t: "eclipse",
    q: "When does an eclipse occur, and what is the ruling on the eclipse prayer?",
    a: "An eclipse occurs when the light of either the sun or moon disappears, completely or partially. The prayer is a confirmed Sunnah (Sunnah muakkadah) when the reason for it is present.",
  },
  {
    t: "eclipse",
    q: "Why do the sun and moon not eclipse, and what call is given?",
    a: "They are two of the signs of Allah; they do not become eclipsed because of the death or the life of anyone. It is mustahabb for the call to be given: As-salatu jami'ah (congregational prayer is about to begin).",
  },
];

export const FIQH2_QUIZ = [
  {
    t: "voluntary",
    q: "In Islamic terminology, voluntary prayer is:",
    opts: [
      "A prayer owed from a missed day",
      "Offering non-obligatory prayers, also called Sunnah or mustahabb",
      "Only the two rakahs before Fajr",
      "Prayer that must be offered in the mosque",
    ],
    ans: 1,
    fb: "It refers to offering non-obligatory prayers. Such prayers may also be called Sunnah or mustahabb (recommended).",
  },
  {
    t: "voluntary",
    q: "A person who prays a voluntary prayer sitting, while able to stand, has:",
    opts: [
      "No reward, because standing is a pillar of every prayer",
      "The same reward as one who prays standing",
      "Half the reward of one who prays standing",
      "Half the reward of one who prays lying down",
    ],
    ans: 2,
    fb: "If someone prays sitting when he is able to stand, he will have half the reward of one who prays standing. Whoever prays sitting when he is unable to stand has a reward like that of one who prays standing.",
  },
  {
    t: "voluntary",
    q: "The Sunnah for one who prays sitting is:",
    opts: [
      "To sit as in the tashahhud throughout",
      "To sit cross-legged (tarabbu)",
      "To lie on the right side",
      "To stand for the opening takbeer only",
    ],
    ans: 1,
    fb: "The Sunnah for one who prays sitting is to sit cross-legged (tarabbu). Aisha رضي الله عنها saw the Prophet ﷺ praying in that way.",
  },
  {
    t: "voluntary",
    q: "On the Day of Resurrection, voluntary prayers are used to:",
    opts: [
      "Replace the Hajj if it was missed",
      "Complete what is lacking of the obligatory prayers",
      "Cancel the need for the five daily prayers",
      "Count only if they were prayed in congregation",
    ],
    ans: 1,
    fb: "If the obligatory prayer is incomplete, it will be said: look and see whether he has any voluntary prayers to his credit. The obligatory prayers will be completed with his voluntary prayers.",
  },
  {
    t: "voluntary",
    q: "It is Sunnah to offer only these voluntary prayers in congregation:",
    opts: [
      "Duha, Witr, and the two before Fajr",
      "The eclipse prayer, Taraweeh, and the prayer for rain",
      "Every regular Sunnah prayer",
      "The night prayer, whenever it is offered in the mosque",
    ],
    ans: 1,
    fb: "It is Sunnah to offer only the eclipse prayer, Taraweeh, and the prayer for rain (istisqa) in congregation.",
  },
  {
    t: "rawatib",
    q: "The twelve regular Sunnah rakahs are:",
    opts: [
      "Two before every obligatory prayer, and two after",
      "Four before Zuhr and two after; two after Maghrib; two after Isha; and two before Fajr",
      "Four before Fajr and eight after Isha",
      "Two before Zuhr, four after, and Witr",
    ],
    ans: 1,
    fb: "Four rakahs before Zuhr and two after; two after Maghrib; two after Isha; and two before Fajr.",
  },
  {
    t: "rawatib",
    q: "The most important of the regular Sunnah prayers are:",
    opts: [
      "Four before Asr",
      "Two after Isha",
      "The two rakahs before Fajr",
      "Two between the adhan and the iqamah",
    ],
    ans: 2,
    fb: "The two rakahs before Fajr are better than this world and everything in it. The Prophet ﷺ was never more assiduous in any supererogatory prayer than these two.",
  },
  {
    t: "rawatib",
    q: "Four rakahs before Asr are:",
    opts: [
      "One of the twelve regular Sunnah prayers",
      "Mustahabb, but not one of the regular Sunnah prayers",
      "Obligatory on Friday only",
      "Makruh, because Asr has no Sunnah before it",
    ],
    ans: 1,
    fb: "It is mustahabb to pray four rakahs before Asr, but that is not one of the regular Sunnah prayers.",
  },
  {
    t: "witr",
    q: "Witr is:",
    opts: [
      "Obligatory on every adult",
      "A confirmed Sunnah (Sunnah muakkadah), prayed between Isha and the break of dawn",
      "Permissible only in Ramadan",
      "Makruh if prayed as one rakah",
    ],
    ans: 1,
    fb: "Witr is a confirmed Sunnah. Its time is between Isha prayer and the break of dawn. The minimum is one rakah.",
  },
  {
    t: "witr",
    q: "Praying Witr with two tashahhuds and one tasleem is:",
    opts: [
      "The best way, because it matches the night prayer",
      "Makruh, so that it would not resemble Maghrib prayer",
      "Invalid in every case",
      "Required when praying three rakahs",
    ],
    ans: 1,
    fb: "It is makruh to pray Witr with two tashahhuds and one tasleem, because the Prophet ﷺ forbade that, so that it would not resemble Maghrib prayer.",
  },
  {
    t: "duha",
    q: "The time of Duha begins:",
    opts: [
      "At the adhan of Fajr",
      "When the sun has risen to the height of a spear, about twelve minutes after sunrise",
      "At midday, with Zuhr",
      "Only after the heat has gone, late in the afternoon",
    ],
    ans: 1,
    fb: "It begins when the sun has risen to the height of a spear — approximately twelve minutes after sunrise — until just before Zuhr, approximately twelve minutes before it begins.",
  },
  {
    t: "eclipse",
    q: "The sun and the moon become eclipsed:",
    opts: [
      "Because of the death or the life of someone",
      "As two of the signs of Allah, not because of anyone's death or life",
      "Only when an imam has died",
      "So that the Jumuah prayer is repeated",
    ],
    ans: 1,
    fb: "The Messenger of Allah ﷺ said: «The sun and moon are two of the signs of Allah; they do not become eclipsed because of the death or the life of anyone.»",
  },
];

export function fiqh2CoursePath() {
  return FIQH2_META.path;
}

export function fiqh2StudyPath(lessonId) {
  const base = `${FIQH2_META.path}/study`;
  return lessonId ? `${base}?lesson=${encodeURIComponent(lessonId)}` : base;
}

export function fiqh2Banner() {
  return {
    code: "Fiqh 2 · Self-paced",
    title: FIQH2_META.name,
    subtitle: FIQH2_META.tagline,
    meta: [
      { label: "Lessons", value: String(FIQH2_STUDY_LESSONS.length) },
      { label: "Book", value: "Prayer" },
      { label: "Practice", value: "Flashcards · Quiz" },
    ],
  };
}
