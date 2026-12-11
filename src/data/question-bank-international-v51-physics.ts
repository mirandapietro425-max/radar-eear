import { makeV51Set, type V51QuestionSpec } from './question-bank-v51-utils.ts';
const specs: V51QuestionSpec[] = [
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "average speed and average velocity on a round trip",
    "A person walks 100 m east and then 60 m west in a total time of 40 s. What are the average speed and the magnitude of the average velocity, respectively?",
    [
      "1.0 m/s and 4.0 m/s",
      "4.0 m/s and 1.0 m/s",
      "2.5 m/s and 2.5 m/s",
      "4.0 m/s and 4.0 m/s"
    ],
    1,
    "The total distance is 160 m, so average speed is 160/40=4.0 m/s. The displacement is 40 m east, so the magnitude of average velocity is 40/40=1.0 m/s.",
    "intermediária",
    "distinguish average speed from average velocity using distance and displacement",
    "Use the total distance for both quantities or cancel the return path incorrectly.",
    "Add the path lengths for speed, but use the signed net displacement for average velocity."
  ],
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "braking motion with constant deceleration",
    "A vehicle moving at 20 m/s stops uniformly over a distance of 50 m. What is the magnitude of its acceleration?",
    [
      "2 m/s²",
      "3 m/s²",
      "4 m/s²",
      "5 m/s²"
    ],
    2,
    "Use v²=v₀²+2aΔs. With final speed zero: 0=20²+2a(50), so a=−4 m/s². The requested magnitude is 4 m/s².",
    "avançada",
    "apply the Torricelli equation to uniform braking",
    "Use the initial speed as a signed acceleration or forget that the final speed is zero.",
    "Set the final velocity to zero and solve for the acceleration before taking its magnitude."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "acceleration of an ideal Atwood machine",
    "Two masses of 2 kg and 3 kg are connected by a light string over an ideal pulley. Take g=10 m/s². What is the magnitude of their acceleration?",
    [
      "1 m/s²",
      "2 m/s²",
      "5 m/s²",
      "10 m/s²"
    ],
    1,
    "For an ideal Atwood machine, a=(m₂−m₁)g/(m₁+m₂)=(3−2)×10/(3+2)=2 m/s².",
    "intermediária",
    "apply Newton's second law to an ideal Atwood machine",
    "Use the weight of the heavier mass without accounting for the total inertial mass.",
    "Subtract the opposing weights and divide the net force by the combined mass."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "tension in an ideal Atwood machine",
    "In an ideal Atwood machine, masses of 2 kg and 3 kg are connected by a light string over a frictionless pulley. Taking g=10 m/s², what is the string tension?",
    [
      "20 N",
      "22 N",
      "24 N",
      "30 N"
    ],
    2,
    "The acceleration is 2 m/s². For the 2 kg mass moving upward, T−20=2×2, so T=24 N. The same result follows from the heavier mass: 30−T=3×2.",
    "avançada",
    "determine string tension after finding Atwood-machine acceleration",
    "Set tension equal to the weight of one mass or use the wrong direction for acceleration.",
    "Draw the forces on one mass and substitute the acceleration with the correct sign."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "resistance from resistivity and wire dimensions",
    "A wire has resistivity 1.7×10⁻⁸ Ω·m, length 4 m and cross-sectional area 2 mm². What is its resistance?",
    [
      "0.0034 Ω",
      "0.017 Ω",
      "0.034 Ω",
      "0.34 Ω"
    ],
    2,
    "Use R=ρL/A. Convert 2 mm² to 2×10⁻⁶ m², then R=(1.7×10⁻⁸×4)/(2×10⁻⁶)=0.034 Ω.",
    "intermediária",
    "calculate electrical resistance from resistivity and geometry",
    "Use millimetres squared as square metres or omit the wire length.",
    "Convert the area to m² before substituting into R=ρL/A."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "voltage and power in a series resistor",
    "A 4 Ω resistor and a 6 Ω resistor are connected in series to a 20 V ideal source. What are the current in the circuit and the power dissipated by the 6 Ω resistor?",
    [
      "1 A and 6 W",
      "2 A and 24 W",
      "2 A and 12 W",
      "5 A and 60 W"
    ],
    1,
    "The series resistance is 10 Ω, so the current is I=20/10=2 A. The power in the 6 Ω resistor is P=I²R=4×6=24 W.",
    "avançada",
    "combine series resistance, Ohm's law and power",
    "Calculate power using the source voltage across each resistor or split current in a series circuit.",
    "Find the total series current first, then calculate the power for the specified resistor."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "work by a force at an angle",
    "A constant 20 N force acts on an object over a 5 m displacement, making an angle of 60° with the direction of motion. How much work does the force perform?",
    [
      "25 J",
      "50 J",
      "75 J",
      "100 J"
    ],
    1,
    "Work is W=Fd cosθ. Substituting 20×5×cos60° gives 100×0.5=50 J; only the component parallel to displacement contributes.",
    "intermediária",
    "calculate work using the angle between force and displacement",
    "Use the entire force magnitude without considering its direction.",
    "Identify the angle between the force vector and displacement, then apply the cosine."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "average braking force from the work-energy theorem",
    "A 1,000 kg vehicle travelling at 20 m/s comes to rest over 50 m. Assuming a constant average braking force opposite to the motion, what is its magnitude?",
    [
      "1,000 N",
      "2,000 N",
      "4,000 N",
      "8,000 N"
    ],
    2,
    "The change in kinetic energy is 0−(1/2)(1000)(20²)=−200,000 J. The braking work is −F×50, so F=200,000/50=4,000 N.",
    "avançada",
    "apply the work-energy theorem to estimate a braking force",
    "Use momentum change instead of work or forget the negative sign only affects direction.",
    "Equate the braking work to the change in kinetic energy and report the force magnitude."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "force on a submerged flat surface from gauge pressure",
    "A horizontal plate of area 0.5 m² is located 2 m below the water surface. Take water density as 1,000 kg/m³ and g=10 m/s². What is the resultant hydrostatic gauge force on the plate?",
    [
      "2,000 N",
      "5,000 N",
      "10,000 N",
      "20,000 N"
    ],
    2,
    "Gauge pressure at 2 m is p=ρgh=1000×10×2=20,000 Pa. The force on the horizontal plate is F=pA=20,000×0.5=10,000 N.",
    "intermediária",
    "combine hydrostatic pressure with force on an area",
    "Use atmospheric pressure even though gauge pressure is requested or multiply by depth twice.",
    "Calculate gauge pressure at the plate and multiply it by the plate area."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "Torricelli efflux speed from a liquid tank",
    "A small hole is 1.8 m below the free surface of a large open water tank. Neglecting viscosity and taking g=10 m/s², what is the ideal speed of the water leaving the hole?",
    [
      "3 m/s",
      "4 m/s",
      "6 m/s",
      "9 m/s"
    ],
    2,
    "Torricelli's theorem gives v=√(2gh)=√(2×10×1.8)=√36=6 m/s.",
    "avançada",
    "apply Torricelli's theorem to an ideal tank outlet",
    "Use v=gh or forget the square root in the energy relation.",
    "Substitute the vertical distance from the free surface into v=√(2gh)."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "combined sensible and latent heat for melting ice",
    "A 0.20 kg sample of ice at 0°C melts completely and the resulting water is warmed to 20°C. Use latent heat of fusion 334 kJ/kg and specific heat of water 4.2 kJ/(kg·°C). What is the total heat absorbed?",
    [
      "50.0 kJ",
      "66.8 kJ",
      "83.6 kJ",
      "100.4 kJ"
    ],
    2,
    "Melting requires Q₁=mLf=0.20×334=66.8 kJ. Warming the water requires Q₂=mcΔT=0.20×4.2×20=16.8 kJ. Total heat is 83.6 kJ.",
    "intermediária",
    "combine latent heat and sensible heat in a phase-change process",
    "Calculate only the melting energy or apply the water specific heat to the ice before melting.",
    "Separate the phase change from the temperature increase and add both heat quantities."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "combined gas law for a two-state process",
    "An ideal gas changes from P₁=100 kPa, V₁=2.0 L and T₁=300 K to P₂=150 kPa and T₂=450 K. What is its final volume?",
    [
      "1.0 L",
      "1.5 L",
      "2.0 L",
      "3.0 L"
    ],
    2,
    "For a fixed amount of ideal gas, P₁V₁/T₁=P₂V₂/T₂. Thus V₂=(100×2.0×450)/(300×150)=2.0 L.",
    "avançada",
    "apply the combined gas law to compare two equilibrium states",
    "Hold pressure or temperature constant even though both change.",
    "Use the combined relation P V/T as a constant for the same gas sample."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "Snell law for refraction from air into glass",
    "Light travels from air (n₁=1.0) into glass (n₂=1.5) with an incidence angle of 30° measured from the normal. What is the approximate refraction angle?",
    [
      "19.5°",
      "30.0°",
      "41.8°",
      "48.6°"
    ],
    0,
    "Snell's law gives n₁sinθ₁=n₂sinθ₂. Therefore sinθ₂=(1.0/1.5)×sin30°=1/3, so θ₂≈19.5°. The ray bends toward the normal in the higher-index medium.",
    "intermediária",
    "apply Snell's law and interpret the direction of refraction",
    "Measure the angle from the surface rather than the normal or reverse the refractive-index ratio.",
    "Write Snell's law with each angle measured from the normal."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "concave mirror equation and magnification",
    "A concave spherical mirror has focal length 20 cm. An object is placed 60 cm in front of it. Using the standard real-object sign convention, where is the real image formed and what is its magnification?",
    [
      "30 cm in front; −0.5",
      "15 cm in front; −0.25",
      "30 cm behind; +0.5",
      "60 cm in front; −1"
    ],
    0,
    "The mirror equation gives 1/f=1/do+1/di, so 1/di=1/20−1/60=1/30 and di=30 cm in front. Magnification is m=−di/do=−30/60=−0.5, indicating an inverted, reduced image.",
    "avançada",
    "combine the spherical mirror equation with signed magnification",
    "Use the lens equation with the wrong sign or report magnification without its orientation.",
    "Solve the mirror equation first, then calculate m=−di/do."
  ]
];
export const physicsV51 = makeV51Set('physics', specs, "Questões autorais do RADAR orientadas pela matriz de cobertura CFS 2/2027 e pelo relatório interno de fontes de Física. Fórmulas e conceitos foram usados como referência didática; enunciados, dados, alternativas e resoluções foram escritos do zero.");
