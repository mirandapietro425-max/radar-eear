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
];
export const englishV49 = makeV49Set('en', specs);
