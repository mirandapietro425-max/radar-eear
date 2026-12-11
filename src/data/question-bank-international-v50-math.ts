import { makeV50Set, type V50QuestionSpec } from './question-bank-v50-utils.ts';
const specs: V50QuestionSpec[] = [
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "conjugate of a complex number",
    "If z = 3 − 4i, what is its complex conjugate?",
    [
      "−3 − 4i",
      "3 + 4i",
      "−3 + 4i",
      "4 + 3i"
    ],
    1,
    "The conjugate keeps the real part and changes the sign of the imaginary part: z̄ = 3 + 4i.",
    "intermediária",
    "determine the conjugate of a complex number",
    "Change the sign of the real part instead of the imaginary part.",
    "Keep the real coordinate fixed and reflect the imaginary coordinate across the real axis."
  ],
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "determinant and singularity of a two by two matrix",
    "For the matrix A = [[2, 3], [4, k]], which value of k makes A singular?",
    [
      "4",
      "5",
      "6",
      "8"
    ],
    2,
    "A is singular when its determinant is zero: 2k − 12 = 0, so k = 6.",
    "avançada",
    "use the determinant condition for a singular matrix",
    "Treat the determinant as the product of all four entries or set it equal to one.",
    "Calculate ad − bc and impose det(A)=0."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "centroid of a triangle",
    "The vertices of a triangle are A(0,0), B(6,0) and C(3,9). What are the coordinates of its centroid?",
    [
      "(2,3)",
      "(3,3)",
      "(3,6)",
      "(9,9)"
    ],
    1,
    "The centroid is the arithmetic mean of the coordinates: ((0+6+3)/3, (0+0+9)/3) = (3,3).",
    "intermediária",
    "calculate the centroid from vertex coordinates",
    "Use the sum of coordinates without dividing by three.",
    "Average the three x-coordinates and the three y-coordinates separately."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "equation of a circle from center and radius",
    "A circle has centre C(2, −1) and radius 3. Which equation represents it?",
    [
      "(x+2)²+(y−1)²=9",
      "(x−2)²+(y+1)²=9",
      "(x−2)²+(y−1)²=3",
      "(x+2)²+(y+1)²=3"
    ],
    1,
    "The standard form is (x−a)²+(y−b)²=r². Substituting a=2, b=−1 and r=3 gives (x−2)²+(y+1)²=9.",
    "avançada",
    "write a circle equation from its centre and radius",
    "Reverse the signs of the centre coordinates or use r instead of r².",
    "Substitute the centre as (a,b) and square the radius."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "central and inscribed angles subtending the same arc",
    "An inscribed angle subtending an arc measures 38°. What is the central angle subtending the same arc?",
    [
      "19°",
      "38°",
      "76°",
      "152°"
    ],
    2,
    "For the same arc, the central angle is twice the inscribed angle: 2 × 38° = 76°.",
    "intermediária",
    "relate central and inscribed angles",
    "Assume the two angles are equal because they subtend the same arc.",
    "Use the theorem that the central angle is twice the inscribed angle."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "number of diagonals in a polygon",
    "How many diagonals does a convex dodecagon have?",
    [
      "36",
      "48",
      "54",
      "60"
    ],
    2,
    "The number of diagonals is n(n−3)/2. For n=12: 12×9/2 = 54.",
    "avançada",
    "calculate the number of diagonals of a polygon",
    "Count each diagonal twice or include the sides as diagonals.",
    "Use n(n−3)/2 and divide by two to avoid double-counting."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "composition of two functions",
    "Let f(x)=2x+1 and g(x)=x². What is the value of the composite expression f(g(2))?",
    [
      "9",
      "16",
      "17",
      "25"
    ],
    0,
    "First g(2)=4. Then f(4)=2·4+1=9. Function composition is evaluated from the inside outward.",
    "intermediária",
    "evaluate a composition of functions",
    "Apply f first because it appears first in the notation.",
    "Evaluate the inner function g before substituting its result into f."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "inverse of a rational function and excluded value",
    "For f(x)=(x−1)/(x+2), with x≠−2, which expression is f⁻¹(x)?",
    [
      "(1+2x)/(1−x), x≠1",
      "(1−2x)/(1+x), x≠−1",
      "(2x−1)/(x+1), x≠−1",
      "(x+2)/(x−1), x≠1"
    ],
    0,
    "Set y=(x−1)/(x+2), then yx+2y=x−1, so x(1−y)=1+2y and x=(1+2y)/(1−y). Thus f⁻¹(x)=(1+2x)/(1−x), with x≠1.",
    "avançada",
    "derive the inverse of a rational function and its domain restriction",
    "Swap variables without isolating the original input or forget the excluded value.",
    "Interchange x and y, solve for y, then exclude the value that makes the denominator zero."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "volume of a square pyramid",
    "A square pyramid has base side 6 cm and height 10 cm. What is its volume?",
    [
      "60 cm³",
      "90 cm³",
      "120 cm³",
      "180 cm³"
    ],
    2,
    "The volume is one third of base area times height: V=(1/3)·6²·10 = 120 cm³.",
    "intermediária",
    "calculate the volume of a pyramid",
    "Use the prism formula without the factor one third.",
    "Calculate the base area and then divide base-area times height by three."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "surface area of a sphere",
    "A sphere has radius 4 cm. What is its total surface area?",
    [
      "16π cm²",
      "32π cm²",
      "48π cm²",
      "64π cm²"
    ],
    3,
    "The surface area of a sphere is 4πr². With r=4, A=4π·16=64π cm².",
    "avançada",
    "apply the surface-area formula for a sphere",
    "Use the volume formula or omit the factor four.",
    "Distinguish surface area 4πr² from volume (4/3)πr³."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "cumulative frequency and percentage",
    "A class has 30 students. The cumulative frequency up to score 7 is 18. What percentage scored 7 or less?",
    [
      "40%",
      "50%",
      "60%",
      "70%"
    ],
    2,
    "The cumulative frequency already counts all scores up to 7. The percentage is 18/30 × 100 = 60%.",
    "intermediária",
    "interpret cumulative frequency as a running total",
    "Use only the frequency at exactly score 7.",
    "Divide the cumulative count by the total number of observations."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "interquartile range with an explicit median-of-halves convention",
    "For the ordered data 2, 4, 6, 7, 9, 10, use the median-of-halves convention. What is the interquartile range?",
    [
      "5",
      "6",
      "6.5",
      "7"
    ],
    0,
    "The lower half is 2,4,6, so Q1=4. The upper half is 7,9,10, so Q3=9. The interquartile range is 9−4=5.",
    "avançada",
    "calculate quartiles and interquartile range using a stated convention",
    "Use the full-data median as one of the quartiles or change quartile convention.",
    "Separate the ordered data into two equal halves, find each half's median, then subtract Q1 from Q3."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "law of sines in a non-right triangle",
    "In a triangle, side a=8 cm is opposite angle A=30°. Side b is opposite angle B=45°. What is b?",
    [
      "4√2 cm",
      "8√2 cm",
      "12 cm",
      "16 cm"
    ],
    1,
    "By the law of sines, b/sin45°=8/sin30°. Thus b=8·(√2/2)/(1/2)=8√2 cm.",
    "intermediária",
    "apply the law of sines to corresponding sides and angles",
    "Pair a side with the wrong opposite angle or invert the sine ratio.",
    "Match each side to its opposite angle before substituting into the law of sines."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "sine of a sum angle",
    "Using an angle-sum identity, what is the exact value of sin 75°?",
    [
      "(√6−√2)/4",
      "(√6+√2)/4",
      "(√3+1)/2",
      "(√3−1)/2"
    ],
    1,
    "Use sin(45°+30°)=sin45°cos30°+cos45°sin30°=(√6+√2)/4, giving the exact value without decimal approximation.",
    "avançada",
    "use the sine addition identity for an exact value",
    "Subtract the terms in the addition identity or use decimal approximation only.",
    "Expand sin(45°+30°) and substitute the exact special-angle values."
  ]
];
export const mathematicsV50 = makeV50Set('math', specs, "Questão autoral RADAR redigida a partir da matriz de cobertura CFS 2/2027 e do relatório de fontes de Matemática por subtema. Fontes didáticas abertas foram usadas para calibrar conceitos e nível; enunciado, valores e resolução são originais.");
