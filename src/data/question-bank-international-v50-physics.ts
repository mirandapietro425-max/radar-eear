import { makeV50Set, type V50QuestionSpec } from './question-bank-v50-utils.ts';
const specs: V50QuestionSpec[] = [
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "frequency and period of a rotating rotor",
    "A rotor makes 120 complete revolutions per minute. What are its frequency and period?",
    [
      "1 Hz and 1 s",
      "2 Hz and 0.5 s",
      "60 Hz and 1/60 s",
      "120 Hz and 1/120 s"
    ],
    1,
    "120 revolutions per minute equals 2 revolutions per second, so f=2 Hz and T=1/f=0.5 s.",
    "intermediária",
    "convert rotational rate into frequency and period",
    "Use revolutions per minute directly as hertz or confuse frequency with period.",
    "Convert minutes to seconds first, then use T=1/f."
  ],
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "signed displacement under constant acceleration",
    "A particle has initial velocity −3 m/s and constant acceleration 2 m/s² for 4 s. What is its displacement?",
    [
      "−4 m",
      "0 m",
      "4 m",
      "8 m"
    ],
    2,
    "Use Δs=v₀t+(1/2)at² = (−3)(4)+(1/2)(2)(16)=−12+16=4 m. The sign is positive for the chosen axis.",
    "avançada",
    "calculate signed displacement with an initial velocity opposite the positive axis",
    "Use speed as a positive scalar and discard the initial direction.",
    "Keep the velocity sign in the displacement equation and evaluate each term."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "Hooke's law for an elastic spring",
    "A spring has elastic constant 200 N/m and is stretched 0.05 m beyond its natural length. What is the magnitude of the restoring force?",
    [
      "2 N",
      "5 N",
      "10 N",
      "20 N"
    ],
    2,
    "Hooke's law gives F=kx=200·0.05=10 N. The restoring force acts opposite to the displacement.",
    "intermediária",
    "apply Hooke's law to an elastic deformation",
    "Use the deformation in centimetres without converting to metres.",
    "Convert the extension to SI units and multiply by the spring constant."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "centre of mass of two point masses",
    "A 2 kg mass is at x=0 m and a 3 kg mass is at x=5 m. Where is the centre of mass measured from the first mass?",
    [
      "2 m",
      "3 m",
      "3.5 m",
      "5 m"
    ],
    1,
    "The centre of mass is x_cm=(2·0+3·5)/(2+3)=15/5=3 m. The weighted average lies closer to the heavier mass.",
    "avançada",
    "calculate a one-dimensional centre of mass using weighted positions",
    "Take the simple midpoint despite the unequal masses.",
    "Multiply each position by its mass and divide by total mass."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "Coulomb's law between point charges",
    "Two point charges of +2 μC and +3 μC are separated by 0.30 m in vacuum. Using k=9×10⁹ N·m²/C², what is the force magnitude?",
    [
      "0.06 N",
      "0.20 N",
      "0.60 N",
      "6.0 N"
    ],
    2,
    "Coulomb's law gives F=k|q₁q₂|/r² = 9×10⁹·6×10⁻¹²/0.09 = 0.60 N.",
    "intermediária",
    "apply Coulomb's inverse-square law with microcoulomb conversion",
    "Forget to square the separation or convert microcoulombs incorrectly.",
    "Convert μC to 10⁻⁶ C, square the distance and substitute the magnitudes."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "magnetic force on a moving charge",
    "A charge of 2 μC moves at 3×10⁴ m/s perpendicular to a 0.5 T magnetic field. What is the magnetic force magnitude?",
    [
      "0.003 N",
      "0.015 N",
      "0.030 N",
      "0.300 N"
    ],
    2,
    "For perpendicular motion, F=|q|vB = 2×10⁻⁶·3×10⁴·0.5 = 0.030 N.",
    "avançada",
    "apply the magnetic force law for a moving charge",
    "Use the electric force formula or omit the perpendicular-angle condition.",
    "Use F=|q|vB sinθ and set θ=90°."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "one-dimensional elastic collision of unequal masses",
    "A 1 kg cart moving at 6 m/s collides elastically head-on with a stationary 2 kg cart. What are their final velocities?",
    [
      "2 m/s and 4 m/s in the original direction",
      "−2 m/s and 4 m/s",
      "0 m/s and 3 m/s",
      "−4 m/s and 2 m/s"
    ],
    1,
    "For a one-dimensional elastic collision with the second cart initially at rest, v₁'=[(m₁−m₂)/(m₁+m₂)]u₁=−2 m/s and v₂'=[2m₁/(m₁+m₂)]u₁=4 m/s. Momentum and kinetic energy are conserved.",
    "intermediária",
    "solve a one-dimensional elastic collision with unequal masses",
    "Assume the carts stick together or conserve momentum but not kinetic energy.",
    "Use the elastic-collision velocity relations and check total momentum before and after."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "average power from a change in mechanical energy",
    "A motor transfers 12 kJ of useful energy in 40 s. What is its average useful power?",
    [
      "120 W",
      "240 W",
      "300 W",
      "480 W"
    ],
    2,
    "Average power is energy transferred per unit time: P=12,000/40=300 W.",
    "avançada",
    "calculate average power from energy and elapsed time",
    "Use kilojoules as joules without conversion or multiply by time.",
    "Convert kJ to J and divide the energy by the time interval."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "continuity equation in a narrowing pipe",
    "Water flows steadily through a horizontal pipe. The cross-sectional area decreases from 4 cm² to 2 cm². If the speed in the wider section is 3 m/s, what is the speed in the narrower section?",
    [
      "1.5 m/s",
      "3 m/s",
      "6 m/s",
      "12 m/s"
    ],
    2,
    "For an incompressible fluid, A₁v₁=A₂v₂. Thus v₂=(4/2)·3=6 m/s.",
    "intermediária",
    "apply the continuity equation to steady incompressible flow",
    "Assume the speed decreases when the pipe becomes narrower.",
    "The product of area and speed remains constant; a smaller area requires a higher speed."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "Bernoulli pressure difference between two flow speeds",
    "Water of density 1,000 kg/m³ flows in a horizontal pipe. Its speed increases from 2 m/s to 6 m/s. According to Bernoulli's equation, what is p₁−p₂?",
    [
      "4,000 Pa",
      "8,000 Pa",
      "16,000 Pa",
      "32,000 Pa"
    ],
    2,
    "At equal height, p₁+(1/2)ρv₁²=p₂+(1/2)ρv₂². Therefore p₁−p₂=(1/2)·1000·(36−4)=16,000 Pa.",
    "avançada",
    "apply Bernoulli's equation at equal elevation",
    "Reverse the pressure difference or subtract speeds rather than squared speeds.",
    "Write the energy relation at each point, cancel equal heights and compare velocity squares."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "linear thermal expansion",
    "A metal rod is 5 m long and has a linear expansion coefficient of 1.2×10⁻⁵ °C⁻¹. If its temperature rises by 100 °C, how much does its length increase?",
    [
      "0.6 mm",
      "3 mm",
      "6 mm",
      "12 mm"
    ],
    2,
    "Linear expansion is ΔL=αL₀ΔT=1.2×10⁻⁵·5·100=0.006 m=6 mm.",
    "intermediária",
    "calculate linear expansion using the material coefficient",
    "Convert the coefficient or final metres incorrectly by a factor of 1,000.",
    "Calculate ΔL in metres first, then convert it to millimetres."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "work by an ideal gas in an isobaric expansion",
    "An ideal gas expands at constant pressure of 2×10⁵ Pa, increasing its volume by 0.010 m³. What work is done by the gas?",
    [
      "200 J",
      "1,000 J",
      "2,000 J",
      "20,000 J"
    ],
    2,
    "At constant pressure, W=pΔV=2×10⁵·0.010=2,000 J. The work is positive because the gas expands.",
    "avançada",
    "calculate work in an isobaric process",
    "Use the initial volume rather than the change or multiply pressure by a volume in litres.",
    "Convert the volume change to cubic metres and use W=pΔV."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "thin converging lens image distance",
    "A converging lens has focal length 10 cm. An object is placed 30 cm from the lens. Where is the real image formed?",
    [
      "7.5 cm",
      "10 cm",
      "15 cm",
      "30 cm"
    ],
    2,
    "The thin-lens equation gives 1/f=1/dₒ+1/dᵢ. Thus 1/dᵢ=1/10−1/30=1/15, so dᵢ=15 cm.",
    "intermediária",
    "apply the thin-lens equation to find image distance",
    "Add reciprocals as ordinary fractions or swap object and image distance.",
    "Isolate 1/dᵢ first and then take its reciprocal."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "magnification of a converging lens",
    "Using the previous lens convention, an object is 30 cm from a converging lens and its real image forms 15 cm from the lens. What is the linear magnification?",
    [
      "+0.5, upright and reduced",
      "−0.5, inverted and reduced",
      "−2, inverted and enlarged",
      "+2, upright and enlarged"
    ],
    1,
    "The magnification is m=−dᵢ/dₒ=−15/30=−0.5. The negative sign indicates inversion; the magnitude below one indicates a reduced image.",
    "avançada",
    "interpret lens magnification including sign and size",
    "Use dₒ/dᵢ or ignore the negative sign that indicates orientation.",
    "Use the signed magnification formula and interpret its sign separately from its magnitude."
  ]
];
export const physicsV50 = makeV50Set('physics', specs, "Questão autoral RADAR redigida com base na matriz de cobertura CFS 2/2027 e no relatório de fontes de Física por subtema. Foram usados conceitos do programa e fórmulas didáticas; não houve reprodução de questões protegidas.");
