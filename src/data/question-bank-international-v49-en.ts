import { makeV49Set, type V49QuestionSpec } from './question-bank-v49-utils';
const specs: V49QuestionSpec[] = [
  [
    "en-reading",
    "Inglês",
    "Reading",
    "scope of evidence",
    "Read: “The survey covered volunteers from two training units. Its findings describe those respondents, but further sampling would be needed before drawing conclusions about the entire service.” The author mainly warns against:",
    [
      "using any survey data",
      "generalising from a limited volunteer sample to a whole population",
      "reporting the respondents’ answers",
      "collecting additional observations"
    ],
    1,
    "The author recognises what the sample can describe while warning that it does not automatically represent the entire service.",
    "avançada",
    "identify limits of a sample",
    "Interpret a methodological caveat as total rejection of data.",
    "Distinguish the population observed from the population about which one wishes to conclude."
  ]
,
  [
    "en-reading",
    "Inglês",
    "Reading",
    "qualified conclusion in argumentative passage",
    "Read: “The revised procedure increased the time required for each inspection. However, it reduced repeated checks and made the final reports more reliable.” Which conclusion is best supported?",
    [
      "The procedure made every inspection faster.",
      "The procedure may improve overall efficiency despite a longer initial inspection.",
      "The procedure eliminated the need for final reports.",
      "The procedure was rejected because it increased inspection time."
    ],
    1,
    "The passage balances a higher initial time cost against fewer repeated checks and more reliable reports. It supports a qualified benefit, not universal speed.",
    "intermediária",
    "infer conclusion from contrast",
    "Focus only on the initial cost and ignore later effects.",
    "Compare the initial cost with the effects described after “however”."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "phrasal verb rule out in context",
    "Choose the best meaning of “rule out” in the sentence: “The technician ruled out a faulty cable after testing the connection.”",
    [
      "repaired",
      "considered possible",
      "eliminated as a possibility",
      "ordered to replace"
    ],
    2,
    "“Rule out” means eliminate a possibility after checking evidence, not repair or replace the cable.",
    "intermediária",
    "interpret phrasal verbs in technical context",
    "Translate the verb “rule” in isolation.",
    "The test result shows that the hypothesis was discarded."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "false cognate actually",
    "In “The equipment is actually more accurate than the previous model”, the word “actually” means:",
    [
      "atualmente",
      "na verdade",
      "ocasionalmente",
      "automaticamente"
    ],
    1,
    "“Actually” means “in fact” or “na verdade”, not “atualmente”.",
    "intermediária",
    "recognise frequent false cognates",
    "Infer meaning from visual similarity to Portuguese.",
    "Replace it with “in fact” and check whether the meaning stays the same."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "past perfect event sequence",
    "Complete: “By the time the aircraft reached the maintenance area, the crew ___ the initial checklist.”",
    [
      "has completed",
      "had completed",
      "will complete",
      "is completing"
    ],
    1,
    "The checklist was completed before another past event; the past perfect marks the earlier action.",
    "intermediária",
    "sequence two past events using past perfect",
    "Use simple past when the prior event should be marked explicitly.",
    "Find the event that happened first in relation to the past reference point."
  ]

,
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "present perfect with unfinished time period",
    "Choose the correct sentence if the reporting period is still in progress:",
    [
      "The unit completed four inspections so far this week.",
      "The unit has completed four inspections so far this week.",
      "The unit had complete four inspections so far this week.",
      "The unit is completed four inspections so far this week."
    ],
    1,
    "“So far this week” refers to a period that is not necessarily over, which commonly takes the present perfect for accumulated results.",
    "intermediária",
    "choose present perfect with an unfinished period",
    "Use simple past because a quantity of events is stated.",
    "Ask whether the time period mentioned has already ended."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "few versus little with countability",
    "Complete: “There is ___ evidence to support the claim, and only ___ reports contain the required signatures.”",
    [
      "few / little",
      "little / a few",
      "many / much",
      "a little / much"
    ],
    1,
    "“Evidence” is uncountable and takes “little”; “reports” is countable plural and takes “a few”.",
    "intermediária",
    "choose quantifiers based on noun countability",
    "Treat few and little as interchangeable.",
    "Classify each noun as countable or uncountable before choosing."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "relative pronoun after a preposition",
    "Choose the correct formal completion: “The officer to ___ the documents were delivered confirmed receipt.”",
    [
      "who",
      "whom",
      "whose",
      "which"
    ],
    1,
    "After the preposition “to”, the objective form for a person is “whom”.",
    "avançada",
    "use an objective relative pronoun after a preposition",
    "Choose who because it is common in subject position.",
    "Rephrase as “the documents were delivered to him”; the object corresponds to whom."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "must not versus do not have to",
    "The regulation forbids the use of personal devices in the restricted area. The correct paraphrase is:",
    [
      "Personnel do not have to use personal devices.",
      "Personnel must not use personal devices.",
      "Personnel might not use personal devices.",
      "Personnel should have used personal devices."
    ],
    1,
    "“Must not” expresses prohibition. “Do not have to” means an action is not required, not that it is forbidden.",
    "intermediária",
    "distinguish prohibition from lack of obligation",
    "Treat must not and do not have to as synonyms.",
    "Ask whether the rule forbids the action or merely makes it optional."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "modal perfect deduction about the past",
    "The hangar is empty, the lights are off, and the last shift has signed out. The team ___ already.",
    [
      "must have left",
      "must leave",
      "should leaving",
      "can to leave"
    ],
    0,
    "“Must have + past participle” expresses a strong deduction about a past event.",
    "avançada",
    "use modal perfect for a past deduction",
    "Use a simple modal when the inference is about a completed action.",
    "For a past deduction, use modal + have + past participle."
  ]

];
export const englishV49 = makeV49Set('en', specs);
