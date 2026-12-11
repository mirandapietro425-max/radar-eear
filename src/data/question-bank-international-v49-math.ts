import { makeV49Set, type V49QuestionSpec } from './question-bank-v49-utils.ts';
const specs: V49QuestionSpec[] = [
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "logarithmic equation with domain restriction",
    "Solve log₃(x−2) + log₃(x+2) = 2 over the real numbers. What is the admissible solution?",
    [
      "−√13",
      "2",
      "√13",
      "13"
    ],
    2,
    "The domain requires x>2. Combining logarithms gives log₃[(x−2)(x+2)]=2, so x²−4=9 and x²=13. Only √13 satisfies the domain.",
    "avançada",
    "solve a logarithmic equation and enforce its domain",
    "Keep the negative root without checking the original logarithms.",
    "Find the domain before solving and validate the root at the end."
  ],
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "rational inequality with sign chart",
    "Solve [(x−2)(x+1)]/(x−3) ≥ 0. The solution set is:",
    [
      "(−∞,−1] ∪ [2,3)",
      "[−1,2] ∪ (3,+∞)",
      "(−1,2) ∪ [3,+∞)",
      "[−1,2]"
    ],
    1,
    "Critical values are −1, 2 and 3. The sign chart is nonnegative on [−1,2] and (3,+∞). Numerator zeros are included; x=3 is excluded.",
    "avançada",
    "solve a rational inequality using a sign chart",
    "Include the point that makes the denominator zero.",
    "Split the real line at each numerator and denominator zero and test each interval."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "Heron formula with a non-right triangle",
    "A triangle has sides 9 cm, 10 cm and 17 cm. What is its area?",
    [
      "18 cm²",
      "30 cm²",
      "36 cm²",
      "45 cm²"
    ],
    2,
    "The semiperimeter is 18. Heron’s formula gives A=√[18·9·8·1]=√1296=36 cm².",
    "avançada",
    "calculate area using Heron’s formula",
    "Use the full perimeter instead of the semiperimeter.",
    "Calculate the semiperimeter first, then substitute into the formula."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "trigonometric equation over a complete cycle",
    "In 0 ≤ x < 2π, the sum of the solutions of 2cos²x − 3cos x + 1 = 0 is:",
    [
      "π",
      "4π/3",
      "2π",
      "5π/3"
    ],
    2,
    "Factorising gives (2cos x−1)(cos x−1)=0. Thus x=π/3, 5π/3 and 0; their sum is 2π.",
    "avançada",
    "solve a trigonometric equation over a full cycle",
    "Find only the reference angle or miss x=0.",
    "Solve the algebraic equation in cos x and locate every solution in the interval."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "mean median and mode in a frequency table",
    "A frequency table lists values 1, 2, 3, 4 and 5 with frequencies 4, 6, 8, 5 and 2. What are the mean, median and mode, respectively?",
    [
      "2,80; 3; 3",
      "3,00; 2; 4",
      "2,86; 2,5; 3",
      "2,80; 2; 3"
    ],
    0,
    "There are 25 observations and Σxf=70, so the mean is 70/25=2,80. The 13th and 14th observations are both 3; the highest frequency is also at 3. Adapted and translated from “Averages (frequency table)”, Julie Crowley, Numbas, CC BY 4.0; data and formulation were changed.",
    "intermediária",
    "calculate central tendency measures from a frequency table",
    "Average the distinct values without weighting by frequency.",
    "Use frequencies for the total, weighted sum and cumulative positions.",
    "numbas-average"
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "binomial probability of at least one failure",
    "A sensor has a 0,20 probability of failing on each test, independently. In five tests, what is the probability of at least one failure?",
    [
      "0,32768",
      "0,67232",
      "0,80000",
      "0,92224"
    ],
    1,
    "Use the complement: P(at least one)=1−P(none)=1−0,8⁵=1−0,32768=0,67232.",
    "avançada",
    "apply the binomial model using the complement event",
    "Sum the probability of exactly one failure or treat tests as dependent.",
    "For “at least one”, calculate the complement “none” first."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "conditional probability from overlapping groups",
    "Among 40 candidates, 24 passed Mathematics, 18 passed Physics and 10 passed both. Given that a selected candidate passed Physics, what is the probability that the candidate also passed Mathematics?",
    [
      "1/4",
      "5/9",
      "1/2",
      "3/5"
    ],
    1,
    "Conditional probability is P(M∩F)/P(F)=10/18=5/9. The denominator is the group that passed Physics because that is the given condition.",
    "avançada",
    "calculate conditional probability from overlapping sets",
    "Divide by the total population rather than by the conditioned group.",
    "When the prompt says “given that”, restrict the sample space to that condition."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "volume of a cone frustum",
    "A right circular cone frustum has height 8 cm, larger radius 6 cm and smaller radius 3 cm. What is its volume?",
    [
      "120π cm³",
      "144π cm³",
      "168π cm³",
      "192π cm³"
    ],
    2,
    "Use V=(πh/3)(R²+Rr+r²). Substituting h=8, R=6 and r=3 gives V=(8π/3)(36+18+9)=(8π/3)·63=168π cm³.",
    "avançada",
    "apply the volume formula for a cone frustum",
    "Omit the mixed term Rr or use only the difference of squared radii.",
    "Substitute all three terms R², Rr and r² before multiplying by πh/3."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "angle between vectors using dot product",
    "Given vectors A=(1,2) and B=(3,−1), the angle between them is approximately:",
    [
      "45,0°",
      "60,0°",
      "81,9°",
      "98,1°"
    ],
    2,
    "A·B=1. The norms are √5 and √10, so cosθ=1/√50≈0,1414 and θ≈81,9°. Adapted and translated from “Angle between two vectors”, Julie Crowley (page credits an earlier item by Tore Gaupseth), Numbas, CC BY 4.0.",
    "avançada",
    "calculate an angle between vectors using the dot product",
    "Use the product of the norms as the numerator or ignore the dot product sign.",
    "Use cosθ=(A·B)/(|A||B|), then apply inverse cosine.",
    "numbas-vectors"
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "sum of arithmetic progression from nonconsecutive terms",
    "In an arithmetic progression, a₃=11 and a₉=35. What is the sum of the first 12 terms?",
    [
      "276",
      "288",
      "300",
      "312"
    ],
    2,
    "a₉−a₃=6r=24, so r=4. Since a₃=a₁+2r, a₁=3. Then a₁₂=47 and S₁₂=12(3+47)/2=300.",
    "avançada",
    "recover the common difference and first term before summing",
    "Count terms instead of intervals between a₃ and a₉.",
    "Find r from the index difference and recover a₁ before summing."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "sum of geometric progression from distant terms",
    "In a geometric progression with positive ratio, a₂=12 and a₅=324. What is the sum of the first five terms?",
    [
      "364",
      "424",
      "484",
      "544"
    ],
    2,
    "a₅/a₂=q³=324/12=27, so q=3. Then a₁=4 and S₅=4(3⁵−1)/(3−1)=484.",
    "avançada",
    "determine a GP ratio and sum from separated terms",
    "Use exponent five instead of the three intervals between a₂ and a₅.",
    "Divide the terms to obtain q raised to the number of intervals."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "expansion of a cubic binomial",
    "Using the binomial theorem, what is the correct expansion of (2x−3)³?",
    [
      "8x³−18x²+27x−27",
      "8x³−36x²+54x−27",
      "8x³−36x²+27x−9",
      "8x³−27x²+54x−9"
    ],
    1,
    "Using (a−b)³=a³−3a²b+3ab²−b³ gives 8x³−36x²+54x−27. Adapted and translated from “Expanding a linear factor”, Sanka Balasuriya, Numbas, CC BY 4.0; binomial and coefficients were changed.",
    "avançada",
    "expand a cubic binomial accurately",
    "Omit the binomial coefficients or change the alternating signs.",
    "Apply the identity term by term.",
    "numbas-expansion"
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "effective annual rate from monthly compounding",
    "An investment earns 1,2% per month, compounded monthly. What is the approximate effective annual rate?",
    [
      "12,00%",
      "14,40%",
      "15,39%",
      "16,80%"
    ],
    2,
    "The effective annual rate is (1+0,012)¹²−1≈0,1538946, or 15,39%. Multiplying the monthly rate by 12 gives a nominal figure, not the effective rate. Adapted and translated from “AER”, Julie Crowley (page notes a copy of Catherine Palmer’s item), Numbas, CC BY 4.0; the rate and context were changed.",
    "avançada",
    "calculate an effective annual rate with compounding",
    "Confuse the nominal annual rate with the effective annual rate.",
    "Use (1+i_m)¹²−1, then convert to a percentage.",
    "numbas-aer"
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "nominal APR from monthly interest rate",
    "A lender states that the monthly rate is 1,5% and defines APR as the nominal annual rate without compounding. What APR corresponds to this monthly rate?",
    [
      "15%",
      "18%",
      "19,56%",
      "21,6%"
    ],
    1,
    "The nominal APR is 12·1,5%=18%. The effective annual rate would be higher (about 19,56%), but that is not what the question requests. Adapted and translated from “APR”, Julie Crowley, Numbas, CC BY 4.0; values and formulation were changed.",
    "intermediária",
    "distinguish nominal annual rate from effective rate",
    "Apply compound interest when the statement specifies a nominal rate.",
    "Check whether the question asks for nominal or effective annual rate.",
    "numbas-apr"
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "fraction arithmetic with different denominators",
    "Calculate 7/12 − 3/8 + 5/18 and give the fraction in lowest terms.",
    [
      "5/24",
      "7/15",
      "35/72",
      "41/72"
    ],
    2,
    "The LCM of 12, 8 and 18 is 72. Thus 42/72−27/72+20/72=35/72, already in lowest terms.",
    "avançada",
    "operate with fractions using a common denominator",
    "Add denominators or choose an incomplete common denominator.",
    "Find the LCM and convert every term before operating."
  ]
];
export const mathematicsV49 = makeV49Set('math', specs);
