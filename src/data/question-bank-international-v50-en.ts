import { makeV50Set, type V50QuestionSpec } from './question-bank-v50-utils.ts';
const specs: V50QuestionSpec[] = [
  [
    "en-reading",
    "Inglês",
    "Reading",
    "inference from a contrastive qualification",
    "Read: “The revised checklist shortened routine inspections. However, supervisors retained a separate review for procedures involving hazardous materials.” Which conclusion is best supported?",
    [
      "All inspections now require less supervision.",
      "The checklist was discarded for hazardous procedures.",
      "Routine work was streamlined while higher-risk procedures kept an additional review.",
      "Hazardous materials are no longer included in inspections."
    ],
    2,
    "The contrast introduced by “however” limits the scope of the change: routine inspections were shortened, but a review remains for hazardous procedures.",
    "intermediária",
    "infer a qualified conclusion from contrast",
    "Treat the first sentence as applying to every type of inspection.",
    "Track the contrast marker and identify which group is excluded from the general change."
  ],
  [
    "en-reading",
    "Inglês",
    "Reading",
    "implication of a limited operational claim",
    "A report states: “The new sensor detected every fault included in the laboratory trial. The authors caution that the trial did not cover extreme temperatures.” What is the most defensible implication?",
    [
      "The sensor is guaranteed to detect every fault in any environment.",
      "The results support performance within the tested conditions, not universal reliability.",
      "Extreme temperatures improve sensor accuracy.",
      "The laboratory trial provides no useful evidence."
    ],
    1,
    "The report supports a claim bounded by the conditions tested. It explicitly withholds a universal conclusion because extreme temperatures were not assessed.",
    "avançada",
    "evaluate the scope and limitation of an evidence claim",
    "Generalise a bounded result beyond the conditions observed.",
    "Separate what was tested from what the authors explicitly leave untested."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "phrasal verb account for in technical context",
    "Choose the meaning of “account for” in: “A loose connection may account for the intermittent signal loss.”",
    [
      "explain or be the cause of",
      "write down an inventory",
      "remove from a system",
      "compare two measurements"
    ],
    0,
    "Here “account for” means explain or cause the observed result; the loose connection is a possible explanation for the signal loss.",
    "intermediária",
    "interpret a multiword verb from context",
    "Translate “account” as a noun rather than reading the whole phrase.",
    "Replace the phrase with “explain” and check whether the sentence remains coherent."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "false cognate eventually",
    "In “The replacement part eventually arrived after several delays”, “eventually” means:",
    [
      "currently",
      "possibly",
      "in the end",
      "occasionally"
    ],
    2,
    "“Eventually” means “in the end” or “after some time”; it does not mean “possibly” or the Portuguese “eventualmente” in every context.",
    "avançada",
    "recognise a false cognate through sentence context",
    "Choose a Portuguese-looking equivalent without checking the time sequence.",
    "Identify whether the word marks time, possibility or frequency."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "past continuous interrupted by a completed event",
    "Complete: “The technicians ___ the circuit when the alarm sounded.”",
    [
      "were testing",
      "have tested",
      "will test",
      "had been test"
    ],
    0,
    "The past continuous describes an action in progress when another event occurred in the past: they were testing when the alarm sounded.",
    "intermediária",
    "use past continuous with a past interruption",
    "Use the simple past for both actions even though one was in progress.",
    "Find the longer background action and the shorter event that interrupts it."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "future perfect at a deadline",
    "By 18:00 tomorrow, the maintenance team ___ the inspection report.",
    [
      "will complete",
      "will have completed",
      "has completed",
      "would completing"
    ],
    1,
    "“By 18:00 tomorrow” sets a future deadline viewed from a later point. The future perfect, “will have completed”, expresses completion by then.",
    "avançada",
    "select future perfect for an action completed before a future reference time",
    "Use simple future without expressing completion by the deadline.",
    "Look for “by” plus a future time and ask what will already be finished."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "each of with a plural noun",
    "Choose the correct completion: “Each of the control units ___ a separate identification code.”",
    [
      "have",
      "are having",
      "has",
      "were"
    ],
    2,
    "“Each” is the grammatical head and takes a singular verb, even when followed by a plural noun after “of”.",
    "intermediária",
    "apply subject-verb agreement after each of",
    "Agree the verb with the nearest plural noun “units”.",
    "Identify the head of the subject phrase rather than the noun inside the prepositional phrase."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "reciprocal pronoun one another",
    "Complete: “The two inspectors compared ___ notes before signing the form.”",
    [
      "themselves",
      "one another’s",
      "each other",
      "theirself"
    ],
    1,
    "The possessive reciprocal form “one another’s” indicates that each inspector compared notes belonging to the other; “each other’s” would also be grammatical, but it is not offered as an option.",
    "avançada",
    "choose a reciprocal possessive determiner",
    "Confuse a reflexive pronoun with a reciprocal possessive form.",
    "Check whether the action is performed individually or mutually and whether possession is required."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "should have plus past participle",
    "The safety manual was available, but the crew ignored it. The sentence “The crew ___ the manual before departure” expresses a past recommendation that was not followed.",
    [
      "should have consulted",
      "should consult",
      "must be consult",
      "can have consulting"
    ],
    0,
    "“Should have + past participle” expresses a recommendation or duty about a completed past situation that was not fulfilled.",
    "intermediária",
    "use should have plus past participle for an unfulfilled past recommendation",
    "Use present advice when the situation is already over.",
    "Locate the past time reference and the implication that the action did not happen."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "modal perfect passive deduction",
    "The access panel is sealed, and the maintenance log records a completed test. The panel ___ before the inspection began.",
    [
      "might have been secured",
      "might be securing",
      "might have secure",
      "might to have been secured"
    ],
    0,
    "“Might have been + past participle” forms a modal perfect passive and expresses a possibility about a completed past action.",
    "avançada",
    "form a modal perfect passive",
    "Omit “been” or use the participle in the wrong position.",
    "Build the form in layers: modal + have + been + past participle."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "provided that as a condition",
    "“The aircraft may return to service provided that all mandatory checks are completed.” The phrase “provided that” introduces:",
    [
      "a contrast",
      "a condition",
      "a result",
      "a time duration"
    ],
    1,
    "“Provided that” means “on condition that” and introduces a requirement that must be met before the aircraft returns to service.",
    "intermediária",
    "interpret a conditional connector",
    "Read the phrase as an equivalent of “because”.",
    "Ask whether the following clause explains a cause or sets a requirement."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "during versus for for duration",
    "Choose the grammatically correct sentence about the duration of the inspection:",
    [
      "The alarm rang during three minutes.",
      "The crew waited during the whole afternoon.",
      "The inspection lasted for two hours.",
      "The inspection lasted during two hours."
    ],
    2,
    "“For” introduces a duration (“for two hours”); “during” introduces the period or event within which something happens (“during the afternoon”).",
    "avançada",
    "distinguish duration and time-period prepositions",
    "Use “during” directly before a measured duration.",
    "Check whether the phrase names a length of time or a period/event."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "reported imperative with tell",
    "Change to reported speech: “Check the pressure gauge before opening the valve.” The instructor told the trainee:",
    [
      "check the pressure gauge before opening the valve",
      "that check the pressure gauge before opening the valve",
      "to check the pressure gauge before opening the valve",
      "checking the pressure gauge before opening the valve"
    ],
    2,
    "Reported commands commonly use “tell + object + to-infinitive”: “told the trainee to check”.",
    "intermediária",
    "report an imperative using object plus infinitive",
    "Keep the base imperative unchanged after “told”.",
    "Identify the listener and convert the command into “to + verb”."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "reporting verb suggest followed by gerund",
    "Choose the correct completion: “The supervisor suggested ___ the checklist again before departure.”",
    [
      "to review",
      "review",
      "reviewing",
      "reviewed"
    ],
    2,
    "When “suggest” is followed directly by an action, the gerund is the standard pattern: “suggested reviewing”. A that-clause is also possible, but is not used here.",
    "avançada",
    "select the gerund pattern after suggest",
    "Transfer the pattern “suggest someone to do” from other verbs.",
    "Remember the common patterns: suggest doing something or suggest that someone do something."
  ]
];
export const englishV50 = makeV50Set('en', specs, "Original RADAR item drafted from the CFS 2/2027 coverage matrix and the repository's English source-by-subtopic research. External references calibrate skill and terminology only; no protected exercise, passage, alternatives or solution is reproduced.");
