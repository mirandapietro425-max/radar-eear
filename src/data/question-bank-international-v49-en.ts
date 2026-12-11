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

];
export const englishV49 = makeV49Set('en', specs);
