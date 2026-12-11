import { makeV51Set, type V51QuestionSpec } from './question-bank-v51-utils.ts';
const specs: V51QuestionSpec[] = [
  [
    "en-reading",
    "Inglês",
    "Reading",
    "normalised failure rates in a technical report",
    "A report states: “Unit A recorded 4 failures during 200 operating hours, whereas Unit B recorded 6 failures during 600 hours.” Which interpretation correctly compares the failure rates?",
    [
      "Unit A had the lower rate because its total number of failures was smaller.",
      "Unit B had half the failure rate per 100 operating hours, despite recording more failures in total.",
      "Both units had the same rate because both experienced failures.",
      "Unit B had twice the rate because six is twice four."
    ],
    1,
    "Unit A recorded 2 failures per 100 hours; Unit B recorded 1 per 100 hours. Comparing raw totals alone would ignore the different exposure times.",
    "intermediária",
    "interpret normalised quantitative evidence in a short technical text",
    "Compare absolute counts without dividing by the relevant exposure measure.",
    "Convert both counts to the same number of operating hours before comparing them."
  ],
  [
    "en-reading",
    "Inglês",
    "Reading",
    "logical force of only in an operational instruction",
    "The manual states: “Only components that passed the initial screening were sent for a second inspection.” What does this sentence logically guarantee?",
    [
      "Every component that passed screening was necessarily sent for a second inspection.",
      "Any component sent for a second inspection had passed the initial screening.",
      "Components that failed screening were sent for a third inspection.",
      "The initial screening was optional for components sent to the second inspection."
    ],
    1,
    "“Only components that passed ... were sent” makes passing a necessary condition for being sent to the second inspection. It does not guarantee that every component that passed was actually sent.",
    "avançada",
    "interpret the logical scope of only in an English sentence",
    "Reverse a necessary condition and treat it as automatically sufficient.",
    "Rewrite the statement as “if a component was sent, then it had passed” and check which direction is supported."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "false cognate sensible in context",
    "In the sentence “It was sensible to postpone the test until the replacement cable arrived”, the word “sensible” means:",
    [
      "sensitive to small changes",
      "reasonable or showing good judgement",
      "easy to sense physically",
      "likely to cause a sensation"
    ],
    1,
    "In this context, “sensible” means reasonable or prudent. It is not the Portuguese false friend “sensível”, which is usually translated as “sensitive”.",
    "intermediária",
    "recognise a false cognate from the surrounding meaning",
    "Translate the English word by visual similarity to Portuguese.",
    "Replace the word with “reasonable” and check whether the sentence keeps its meaning."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "phrasal verb put off in a scheduling context",
    "The maintenance supervisor had to “put off” the inspection because the weather conditions were unsafe. The phrasal verb means:",
    [
      "carry out immediately",
      "postpone until a later time",
      "cancel permanently",
      "record in a separate form"
    ],
    1,
    "“Put off” means postpone or delay. The inspection is moved to a later time; the sentence does not say that it was permanently cancelled.",
    "avançada",
    "infer the meaning of a phrasal verb from a scheduling context",
    "Read “put” literally and ignore the particle “off”.",
    "Look at the reason for the action and whether the event is delayed or cancelled."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "present perfect continuous with since",
    "Complete: “The mechanics ___ the engine since 07:00, and they are still working on it.”",
    [
      "have been inspecting",
      "inspected",
      "had inspected",
      "are inspect"
    ],
    0,
    "The present perfect continuous, “have been inspecting”, describes an activity that began in the past and continues to the present. “Since 07:00” marks its starting point.",
    "intermediária",
    "use present perfect continuous for an ongoing activity with since",
    "Choose simple past even though the activity is still in progress.",
    "Check whether the action began in the past and is continuing now."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "used to for past states versus would for repeated actions",
    "Choose the most appropriate completion: “Before the new system was installed, the control room ___ very noisy at night.”",
    [
      "would be",
      "used to be",
      "is used to be",
      "has been"
    ],
    1,
    "“Used to be” expresses a past state that is no longer true. “Would” can describe repeated past actions, but it is not normally used in the same way for a continuing state such as being noisy.",
    "avançada",
    "distinguish habitual past actions from past states",
    "Use would automatically for every repeated or past situation.",
    "Decide whether the sentence describes a past state or a repeated action."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "reflexive pronoun as an intensive emphasis",
    "In “The chief engineer inspected the control panel herself”, the word “herself” is used to:",
    [
      "replace the direct object of “inspected”",
      "emphasise that the chief engineer personally performed the inspection",
      "refer to another female engineer",
      "introduce a relative clause"
    ],
    1,
    "“Herself” is an intensive or emphatic reflexive form. The sentence remains grammatically complete without it: “The chief engineer inspected the control panel.”",
    "intermediária",
    "identify the emphatic use of a reflexive pronoun",
    "Assume every reflexive form is a required object of the verb.",
    "Remove the pronoun and check whether the basic sentence remains complete."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "possessive pronoun without a following noun",
    "Complete: “This checklist is ours; the blue one is ___.”",
    [
      "their",
      "theirs",
      "them",
      "themselves"
    ],
    1,
    "“Theirs” is a possessive pronoun and can stand alone without a following noun. “Their” is a possessive determiner and must precede a noun, as in “their checklist”.",
    "avançada",
    "distinguish possessive pronouns from possessive determiners",
    "Use their before a clause-ending position where no noun follows.",
    "Ask whether the possessive form is followed by the thing possessed."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "need not have versus did not need to",
    "A technician printed the full manual, although a digital copy was already available and printing was unnecessary. Which sentence best expresses that the action occurred but was not necessary?",
    [
      "The technician didn't need to print the manual.",
      "The technician needn't have printed the manual.",
      "The technician mustn't print the manual.",
      "The technician can't have printed the manual."
    ],
    1,
    "“Needn't have printed” means the technician did print it, but the action was unnecessary. “Didn't need to print” states that there was no necessity and does not by itself confirm whether the action happened.",
    "intermediária",
    "distinguish an unnecessary completed action from absence of necessity",
    "Treat needn't have and didn't need to as identical in every context.",
    "Check whether the sentence explicitly says the action happened."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "modal perfect passive with could have been",
    "The investigation found that a loose connector caused the outage. The sentence “The outage ___ prevented by a routine inspection” expresses a past possibility that was not realised.",
    [
      "could have been",
      "could be being",
      "could has been",
      "could to have"
    ],
    0,
    "“Could have been prevented” is the modal perfect passive: modal + have + been + past participle. It expresses a possible action in the past that did not occur.",
    "avançada",
    "form and interpret the modal perfect passive",
    "Omit “been” or use the past participle directly after the modal.",
    "Build the structure in order: could + have + been + prevented."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "in case as a precaution",
    "The crew carried a spare flashlight in case the main lighting system failed. The phrase “in case” indicates:",
    [
      "a reason already confirmed",
      "a precaution for a possible future event",
      "a contrast between two facts",
      "a result that has already occurred"
    ],
    1,
    "“In case” introduces a possible event for which a precaution is taken. Carrying the spare flashlight is a precaution in case the lighting system fails.",
    "intermediária",
    "interpret in case as a precautionary connector",
    "Treat in case as a synonym of because.",
    "Ask whether the second clause is a known cause or a possible event being prepared for."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "so that introducing purpose",
    "Choose the sentence in which “so that” expresses purpose:",
    [
      "The alarm sounded so that the technician was already outside.",
      "The crew lowered the lights so that the display could be read more clearly.",
      "The panel failed so that the inspection was postponed.",
      "The report was delayed so that the engine had stopped."
    ],
    1,
    "The lights were lowered with the purpose of making the display easier to read. “So that” introduces the intended result, commonly with a modal such as “could”.",
    "avançada",
    "recognise purpose clauses introduced by so that",
    "Select a sentence that merely reports a later event rather than an intended outcome.",
    "Ask what the action was meant to achieve."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "reported yes no question with whether",
    "Direct speech: “Have you secured the access panel?” The supervisor asked the crew:",
    [
      "have they secured the access panel",
      "whether they had secured the access panel",
      "that they have secured the access panel",
      "did they secure the access panel"
    ],
    1,
    "A reported yes/no question uses “whether” or “if” and statement word order. With a past reporting verb, “have secured” commonly backshifts to “had secured”.",
    "intermediária",
    "report a yes/no question using whether and statement word order",
    "Keep auxiliary inversion from the direct question.",
    "Remove question inversion, add whether or if, and review the tense sequence."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "reported negative command with not to",
    "Direct speech: “Do not reset the equipment until the inspection is complete.” The supervisor warned the technicians:",
    [
      "to not reset the equipment until the inspection is complete",
      "not to reset the equipment until the inspection was complete",
      "that do not reset the equipment until the inspection is complete",
      "not resetting the equipment until the inspection completed"
    ],
    1,
    "A negative command is commonly reported with “warn/tell + object + not to + infinitive”. The past reporting verb can also lead to backshift in the time clause.",
    "avançada",
    "report a negative imperative using not to",
    "Keep the direct imperative structure after a reporting verb.",
    "Convert the command to an infinitive clause and place “not” before “to”."
  ]
];
export const englishV51 = makeV51Set('en', specs, "Original RADAR items calibrated against the CFS 2/2027 coverage matrix and the repository's English source-by-subtopic research. The questions, contexts, options and explanations are newly written and do not reproduce protected exercises.");
