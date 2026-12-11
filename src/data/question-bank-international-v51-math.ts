import { makeV51Set, type V51QuestionSpec } from './question-bank-v51-utils.ts';
const specs: V51QuestionSpec[] = [
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "remainder theorem by evaluation",
    "Let P(x)=2x³−3x²+x−5. According to the remainder theorem, what is the remainder when P(x) is divided by x−2?",
    [
      "−1",
      "0",
      "1",
      "3"
    ],
    2,
    "The remainder is P(2)=2(8)−3(4)+2−5=16−12+2−5=1. Evaluating the polynomial at the zero of the divisor gives the remainder directly.",
    "intermediária",
    "apply the polynomial remainder theorem",
    "Perform long division unnecessarily or substitute the wrong value.",
    "For division by x−a, evaluate P(a)."
  ],
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "factor theorem with an unknown coefficient",
    "For which value of k is x−2 a factor of P(x)=x³−5x²+kx+6?",
    [
      "1",
      "2",
      "3",
      "4"
    ],
    2,
    "By the factor theorem, P(2)=0. Thus 8−20+2k+6=0, so 2k−6=0 and k=3.",
    "avançada",
    "use the factor theorem to determine an unknown coefficient",
    "Set the coefficient k equal to zero or evaluate the polynomial at x=−2.",
    "Substitute the root of the proposed factor and solve P(2)=0."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "perpendicular line through a given point",
    "A line has equation y=2x−3. Which equation represents the line perpendicular to it and passing through the point (4,1)?",
    [
      "y=2x−7",
      "y=−2x+9",
      "y=−x/2+3",
      "y=x/2−1"
    ],
    2,
    "The original slope is 2, so a perpendicular line has slope −1/2. Through (4,1): y−1=−(1/2)(x−4), which simplifies to y=−x/2+3.",
    "intermediária",
    "determine perpendicular slopes and construct a line equation",
    "Use the negative reciprocal incorrectly or omit the point condition.",
    "Take the negative reciprocal of the original slope, then use point-slope form."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "distance from a point to a line",
    "What is the distance from the point (2,−1) to the line 3x+4y−10=0?",
    [
      "4/5",
      "8/5",
      "2",
      "10/5"
    ],
    1,
    "Use d=|Ax₀+By₀+C|/√(A²+B²). Substituting gives |6−4−10|/√(9+16)=8/5.",
    "avançada",
    "apply the point-to-line distance formula",
    "Use the distance between points or omit the absolute value.",
    "Identify A, B and C in the line equation and substitute the point coordinates."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "area of a regular hexagon from its side",
    "A regular hexagon has side length 4 cm. What is its area?",
    [
      "12√3 cm²",
      "18√3 cm²",
      "24√3 cm²",
      "48√3 cm²"
    ],
    2,
    "A regular hexagon is formed by six equilateral triangles of side 4. Each triangle has area 4²√3/4=4√3, so the total area is 24√3 cm².",
    "intermediária",
    "decompose a regular hexagon into equilateral triangles",
    "Use the perimeter as if it were the area or count only five triangles.",
    "Divide the hexagon into six congruent equilateral triangles."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "area of a circular sector from its central angle",
    "A sector of a circle has radius 6 cm and a central angle of 120°. What is the area of the sector?",
    [
      "6π cm²",
      "12π cm²",
      "18π cm²",
      "36π cm²"
    ],
    1,
    "A 120° sector represents one third of the full circle. Its area is (120/360)×π×6²=12π cm².",
    "avançada",
    "calculate sector area as a fraction of the full circle",
    "Multiply the full circle area by an incorrect fraction of 360°.",
    "Convert the central angle to a fraction of 360° and multiply by πr²."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "absolute value equation from a transformed linear function",
    "Solve |2x−6|=4 over the real numbers. The solution set is:",
    [
      "{1,5}",
      "{−1,5}",
      "{1,3}",
      "{−5,1}"
    ],
    0,
    "An absolute value equation |A|=4 produces A=4 or A=−4. Thus 2x−6=4 gives x=5, while 2x−6=−4 gives x=1.",
    "intermediária",
    "solve an absolute value equation by considering both signs",
    "Solve only the positive case and miss the second solution.",
    "Set the expression equal to both +4 and −4."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "exponential decay and repeated halving",
    "A laboratory culture contains 800 units of a substance. Its quantity is halved every 3 hours. How many units remain after 12 hours?",
    [
      "25",
      "50",
      "100",
      "200"
    ],
    1,
    "Twelve hours contain four periods of 3 hours. Repeated halving gives 800×(1/2)⁴=800/16=50 units.",
    "avançada",
    "model repeated percentage decay with an exponential sequence",
    "Subtract half of the initial quantity only once or use three periods instead of four.",
    "Count the number of complete halving intervals, then apply the factor repeatedly."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "lateral area of a right circular cone",
    "A right circular cone has base radius 6 cm and slant height 10 cm. What is its lateral area?",
    [
      "16π cm²",
      "30π cm²",
      "60π cm²",
      "120π cm²"
    ],
    2,
    "The lateral area of a right circular cone is A=πrg. With radius 6 and slant height 10, A=π×6×10=60π cm².",
    "intermediária",
    "apply the lateral surface-area formula for a cone",
    "Use the cone volume formula or confuse vertical height with slant height.",
    "Use the radius and the slant height in A=πrg."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "total surface area of a right circular cylinder",
    "A closed right circular cylinder has radius 3 cm and height 8 cm. What is its total surface area?",
    [
      "33π cm²",
      "48π cm²",
      "66π cm²",
      "72π cm²"
    ],
    2,
    "The total surface area includes two circular bases and the lateral area: A=2πr²+2πrh=2π(9)+2π(3)(8)=18π+48π=66π cm².",
    "avançada",
    "combine base and lateral areas of a cylinder",
    "Calculate only the lateral area or count a single base.",
    "Add both circular bases to the curved lateral surface."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "permutations for assigning two different roles",
    "A group has 5 candidates. One coordinator and one deputy must be selected, and the positions are different. How many assignments are possible?",
    [
      "5",
      "10",
      "20",
      "25"
    ],
    2,
    "Because coordinator and deputy are different positions, order matters. There are 5 choices for coordinator and 4 remaining choices for deputy: 5×4=20 assignments.",
    "intermediária",
    "use permutations when positions are distinct",
    "Treat the two roles as identical and count unordered pairs.",
    "Check whether exchanging the people assigned to the two positions creates a different outcome."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "permutations with repeated letters",
    "How many distinct arrangements can be made using all five letters of the word RADAR?",
    [
      "15",
      "20",
      "30",
      "60"
    ],
    2,
    "There are five letters, with R repeated twice and A repeated twice. The number of distinct arrangements is 5!/(2!2!)=120/4=30.",
    "avançada",
    "count permutations when some elements are repeated",
    "Treat every letter as distinct and count repeated arrangements multiple times.",
    "Divide 5! by the factorial of each repeated-letter count."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "height from angle of elevation and horizontal distance",
    "An observer stands 20 m from the base of a vertical structure. The angle of elevation to its top is 30°. Ignoring the observer's height, what is the structure's height?",
    [
      "20√3 m",
      "20/√3 m",
      "10√3 m",
      "10 m"
    ],
    1,
    "Using tan30°=height/20 and tan30°=1/√3, the height is 20/√3 m, approximately 11.55 m.",
    "intermediária",
    "apply tangent to a right-triangle height problem",
    "Use sine or cosine with the horizontal distance as the hypotenuse.",
    "Relate the opposite side (height) to the adjacent side (distance) using tangent."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "area of a triangle using two sides and included angle",
    "A triangle has two sides measuring 8 cm and 10 cm, with an included angle of 30°. What is its area?",
    [
      "10 cm²",
      "20 cm²",
      "40 cm²",
      "80 cm²"
    ],
    1,
    "The area formula with two sides and the included angle is A=(1/2)ab sin C. Substituting gives (1/2)(8)(10)(1/2)=20 cm².",
    "avançada",
    "calculate triangle area with the sine of an included angle",
    "Use the product of the two sides without the sine or one-half factors.",
    "Confirm that the known angle is included between the two given sides."
  ]
];
export const mathematicsV51 = makeV51Set('math', specs, "Questões autorais do RADAR orientadas pela matriz de cobertura CFS 2/2027 e pelo relatório interno de fontes de Matemática. Os problemas, valores, alternativas e resoluções foram redigidos para o RADAR; não são cópias de listas externas.");
