import { makeV49Set, type V49QuestionSpec } from './question-bank-v49-utils.ts';
const specs: V49QuestionSpec[] = [
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "displacement from a piecewise velocity-time graph",
    "A vehicle starts from rest, reaches 12 m/s uniformly in 6 s, maintains that speed for 4 s and then stops uniformly in 3 s. What is its total displacement?",
    [
      "84 m",
      "96 m",
      "102 m",
      "120 m"
    ],
    2,
    "Displacement is the area under the v×t graph: first triangle 36 m, rectangle 48 m and final triangle 18 m. Total: 102 m.",
    "avançada",
    "interpret a velocity-time graph through areas",
    "Add speeds or use the maximum speed for the entire interval.",
    "Divide the graph into two triangles and a rectangle."
  ],
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "horizontal projectile from a height",
    "A component is launched horizontally at 15 m/s from a platform 20 m high. Take g=10 m/s² and neglect air resistance. How far horizontally does it travel before hitting the ground?",
    [
      "15 m",
      "20 m",
      "30 m",
      "45 m"
    ],
    2,
    "The fall time follows h=gt²/2: 20=5t², so t=2 s. Horizontal motion is uniform: x=15·2=30 m.",
    "intermediária",
    "combine free fall with independent horizontal motion",
    "Use horizontal speed to calculate the fall time.",
    "Find the time from vertical motion first, then calculate horizontal range."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "acceleration down an inclined plane with friction",
    "A block slides down a 30° incline. The kinetic friction coefficient is 0,20. Take g=10 m/s², sin30°=0,5 and cos30°≈0,866. What is its approximate acceleration?",
    [
      "2,13 m/s²",
      "3,27 m/s²",
      "4,13 m/s²",
      "5,00 m/s²"
    ],
    1,
    "Along the plane, a=g(sinθ−μcosθ)=10(0,5−0,2·0,866)=3,268 m/s², approximately 3,27 m/s².",
    "avançada",
    "resolve weight and friction components on an incline",
    "Use the full weight as the normal force instead of its perpendicular component.",
    "Calculate N=mg cosθ and project the weight along the plane."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "centripetal force with unit conversion",
    "A vehicle of mass 800 kg travels around a horizontal curve of radius 50 m at 54 km/h. What centripetal force is required?",
    [
      "1 200 N",
      "2 400 N",
      "3 600 N",
      "4 800 N"
    ],
    2,
    "First convert 54 km/h to 15 m/s. Then apply Fcentripetal=mv²/r: 800·15²/50=800·225/50=3 600 N.",
    "intermediária",
    "apply centripetal force after converting speed",
    "Substitute 54 km/h directly into an SI formula.",
    "Convert km/h to m/s before using mv²/r."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "equilibrium of torques with unequal arms",
    "A bar is in rotational equilibrium. A perpendicular 60 N force acts 0,30 m from the pivot. What perpendicular force at 0,45 m on the other side balances the torque?",
    [
      "30 N",
      "40 N",
      "45 N",
      "90 N"
    ],
    1,
    "At equilibrium, torques have equal magnitudes: 60·0,30=F·0,45. Therefore F=40 N.",
    "avançada",
    "apply the equilibrium of moments",
    "Compare force magnitudes without considering lever arms.",
    "Set opposite torques equal: force multiplied by distance to the pivot."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "spring energy converted into kinetic energy",
    "A spring with k=400 N/m is compressed by 0,15 m and releases a 0,80 kg block on a frictionless horizontal surface. What is the block’s speed as it leaves the spring?",
    [
      "2,50 m/s",
      "3,00 m/s",
      "3,35 m/s",
      "4,00 m/s"
    ],
    2,
    "Initial elastic energy is kx²/2=400·0,0225/2=4,5 J. Equating it to kinetic energy: 0,5·0,8·v²=4,5, hence v≈3,35 m/s.",
    "avançada",
    "conserve mechanical energy between spring and block",
    "Omit the 1/2 factor in elastic or kinetic energy.",
    "Set kx²/2 equal to mv²/2 and solve for v."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "work-energy theorem with friction",
    "A 4 kg block moves at 8 m/s. A constant 20 N friction force acts opposite to its motion over 4 m. What is its final speed?",
    [
      "2,00 m/s",
      "4,00 m/s",
      "4,90 m/s",
      "6,00 m/s"
    ],
    2,
    "Initial kinetic energy is 128 J. Friction does −80 J of work, leaving 48 J. Thus ½·4·v²=48 and v=√24≈4,90 m/s.",
    "avançada",
    "use the work-energy theorem with negative work",
    "Add friction work as a positive contribution.",
    "Calculate initial kinetic energy, subtract dissipative work, then solve for final speed."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "perfectly inelastic collision and momentum",
    "A 1,5 kg cart moves at 8 m/s and collides with a 0,5 kg cart initially at rest. They stick together. What is their final speed?",
    [
      "4 m/s",
      "5 m/s",
      "6 m/s",
      "8 m/s"
    ],
    2,
    "Conservation of momentum gives 1,5·8=(1,5+0,5)v. Thus 12=2v and v=6 m/s.",
    "avançada",
    "apply momentum conservation in a perfectly inelastic collision",
    "Conserve kinetic energy although the bodies stick together.",
    "Conserve total momentum and use the combined mass after impact."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "gauge hydrostatic pressure",
    "In water of density 1 000 kg/m³, what is the gauge pressure at a depth of 8 m? Take g=9,8 m/s².",
    [
      "7 840 Pa",
      "39 200 Pa",
      "78 400 Pa",
      "98 000 Pa"
    ],
    2,
    "Gauge pressure is p=ρgh=1 000·9,8·8=78 400 Pa. Atmospheric pressure is not added because the question asks for gauge pressure.",
    "intermediária",
    "calculate hydrostatic pressure and distinguish gauge pressure",
    "Add atmospheric pressure when it is not requested.",
    "Check whether absolute or gauge pressure is requested."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "buoyant force in oil",
    "A fully submerged object displaces 0,003 m³ of oil with density 800 kg/m³. Take g=10 m/s². What is the buoyant force?",
    [
      "8 N",
      "16 N",
      "24 N",
      "30 N"
    ],
    2,
    "By Archimedes’ principle, E=ρfluid·g·Vdisplaced=800·10·0,003=24 N.",
    "intermediária",
    "apply Archimedes’ principle using displaced volume",
    "Use the object’s density instead of the fluid density.",
    "Buoyant force depends on fluid density and immersed volume."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "calorimetry mixing water masses",
    "Mix 400 g of water at 90 °C with 600 g of water at 20 °C, with no heat loss. What is the equilibrium temperature?",
    [
      "44 °C",
      "46 °C",
      "48 °C",
      "52 °C"
    ],
    2,
    "For the same substance with no heat loss, Tf=(400·90+600·20)/(400+600)=48 000/1 000=48 °C.",
    "intermediária",
    "solve calorimetry through energy conservation",
    "Use a simple unweighted average rather than weighting by mass.",
    "Use a mass-weighted average or equate heat lost and gained."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "first law with explicit work sign",
    "A gas receives 700 J of heat and performs 250 J of work on its surroundings. What is the change in its internal energy?",
    [
      "−950 J",
      "−450 J",
      "450 J",
      "950 J"
    ],
    2,
    "Using ΔU=Q−W when W is positive for work performed by the system, ΔU=700−250=450 J.",
    "avançada",
    "apply the first law with an explicit sign convention",
    "Add work to heat without considering that the gas performed the work.",
    "Set the signs of Q and W before applying ΔU=Q−W."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "third harmonic in a closed pipe",
    "A pipe is closed at one end and is 0,85 m long. If sound travels at 340 m/s, what is the frequency of its third allowed harmonic?",
    [
      "100 Hz",
      "200 Hz",
      "300 Hz",
      "400 Hz"
    ],
    2,
    "For a closed pipe, the fundamental is f₁=v/(4L)=340/3,4=100 Hz. Only odd harmonics are allowed; the third is 300 Hz.",
    "avançada",
    "determine allowed harmonics in a closed pipe",
    "Use the open-pipe formula or include even harmonics.",
    "Calculate the fundamental and remember that a closed pipe allows only odd multiples."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "current in a branch of a mixed circuit",
    "An ideal 18 V source feeds a 4 Ω resistor in series with a parallel combination of 6 Ω and 3 Ω. What is the current through the 3 Ω resistor?",
    [
      "1 A",
      "2 A",
      "3 A",
      "4 A"
    ],
    1,
    "The parallel equivalent is 2 Ω, making total resistance 6 Ω and total current 3 A. The 4 Ω series resistor drops 12 V, leaving 6 V across the parallel branch. Thus the 3 Ω branch current is 2 A.",
    "avançada",
    "reduce a mixed circuit and apply Ohm’s law to one branch",
    "Divide total current equally between parallel resistors of different values.",
    "Find the voltage across the parallel network, then calculate each branch current."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "Faraday induced electromotive force",
    "A 200-turn coil experiences a uniform change in magnetic flux per turn from 0,006 Wb to 0,002 Wb in 0,040 s. What is the magnitude of the average induced emf?",
    [
      "10 V",
      "15 V",
      "20 V",
      "30 V"
    ],
    2,
    "Faraday’s law gives |ε|=N·|ΔΦ|/Δt=200·0,004/0,040=20 V.",
    "avançada",
    "apply Faraday’s law using flux change and number of turns",
    "Use the final flux instead of the change, or forget the number of turns.",
    "Find the flux change per turn first, then multiply by N/Δt."
  ]
];
export const physicsV49 = makeV49Set('physics', specs);
