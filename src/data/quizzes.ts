import { QuizQuestion } from '../types/study';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ================= INTRO & ACTIVITIES 1–2: IDENTIFICATION (direct) =================
  {
    id: 'q-m1-d1',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Measurement Validity',
    prompt: 'What term describes a measurement system that is BOTH accurate and precise?',
    acceptedAnswers: ['valid', 'valid measurement system', 'valid system'],
    canonicalAnswer: 'Valid (measurement system)',
    explanation:
      'In Activity 1 (p. 1), measurements can be accurate but not precise, precise but not accurate, or neither. A system is called valid only when it is both accurate and precise.',
  },
  {
    id: 'q-m1-d2',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Micrometer Caliper',
    prompt:
      'Compute the least count (in mm) of a micrometer caliper whose screw pitch is 0.5 mm and whose thimble circumference is divided into 50 equal parts.',
    acceptedAnswers: ['0.01', '0.01 mm', '.01 mm', '.01'],
    canonicalAnswer: '0.01 mm',
    explanation: 'Dividing the 0.5 mm pitch by 50 thimble divisions yields 0.01 mm.',
    ladderSteps: {
      title: 'Micrometer Least Count',
      given: ['Pitch = 0.5 mm', 'Thimble divisions n = 50'],
      formula: 'LC = Pitch / n',
      steps: [
        { stepLabel: 'Step 1 — Substitute', expression: 'LC = 0.5 mm / 50' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'LC = 0.01 mm' },
      ],
      finalAnswer: '0.01 mm',
    },
  },
  {
    id: 'q-m1-d3',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Vernier Reading',
    prompt:
      'A Vernier caliper has LC = 0.1 mm. Its fixed scale reads 37.0 mm before the zero index mark, and the 3rd vernier mark coincides with a fixed scale line. What is the final reading (in mm)?',
    acceptedAnswers: ['37.3', '37.3 mm'],
    canonicalAnswer: '37.3 mm',
    explanation: 'Multiply the 3rd coinciding mark by 0.1 mm and add to 37.0 mm.',
    ladderSteps: {
      title: 'Vernier Caliper Final Reading',
      given: ['Fixed scale = 37.0 mm', 'LC = 0.1 mm', 'Coinciding mark = 3'],
      formula: 'Final = Fixed + (LC × k)',
      steps: [
        { stepLabel: 'Step 1 — Vernier fraction', expression: 'Vernier = 0.1 mm × 3 = 0.3 mm' },
        { stepLabel: 'Step 2 — Add to fixed scale', expression: 'Final = 37.0 mm + 0.3 mm = 37.3 mm' },
      ],
      finalAnswer: '37.3 mm',
    },
  },
  {
    id: 'q-m1-d4',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'direct',
    topic: 'Equilibrant Force',
    prompt:
      'On a force table, the equilibrant F_E is measured as 190 N at 265°. What is the direction (in degrees, 0°–360°) of the resultant force F_R?',
    acceptedAnswers: ['85', '85 deg', '85°'],
    canonicalAnswer: '85°',
    explanation: 'The resultant and equilibrant have equal magnitude and opposite directions (180° apart): 265° − 180° = 85°.',
    ladderSteps: {
      title: 'Resultant Direction from Equilibrant',
      given: ['θ_E = 265°'],
      formula: 'θ_R = θ_E − 180°',
      steps: [
        { stepLabel: 'Step 1 — Subtract 180°', expression: 'θ_R = 265° − 180°' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'θ_R = 85°' },
      ],
      finalAnswer: '85°',
    },
  },
  {
    id: 'q-m1-d5',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Least Squares Denominator',
    prompt: 'In the Method of Least Squares for N = 5 points where Σxᵢ = 0.15 and Σxᵢ² = 0.0055, calculate Δ = N(Σxᵢ²) − (Σxᵢ)².',
    acceptedAnswers: ['0.005', '0.0050'],
    canonicalAnswer: '0.0050',
    explanation: 'Compute N·Σx² first, then subtract the squared sum (Σx)².',
    ladderSteps: {
      title: 'Least Squares Determinant Δ',
      given: ['N = 5', 'Σx = 0.15', 'Σx² = 0.0055'],
      formula: 'Δ = N(Σx²) − (Σx)²',
      steps: [
        { stepLabel: 'Step 1 — Substitute', expression: 'Δ = 5(0.0055) − (0.15)²' },
        { stepLabel: 'Step 2 — Simplify products', expression: 'Δ = 0.0275 − 0.0225' },
        { stepLabel: 'Step 3 — Evaluate', expression: 'Δ = 0.0050' },
      ],
      finalAnswer: '0.0050',
    },
  },

  // ================= INTRO & ACTIVITIES 1–2: BALANCED MCQs =================
  {
    id: 'q-m1-m1',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Residual Degrees of Freedom',
    prompt: 'When computing the residual variance σ² of a least-squares linear fit y = mx + b over N points, what denominator is used?',
    options: [
      'N minus two',
      'N minus one',
      'Total N points',
      'Two times N',
    ],
    correctIndex: 0, // A
    explanation: 'Equation (9) on page vii divides Σ(mxᵢ + b − yᵢ)² by (N − 2) because two parameters (m and b) are fitted.',
  },
  {
    id: 'q-m1-m2',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Micrometer Safety Limit',
    prompt: 'What is the maximum safe measurement limit stated in Activity 1 for the lab micrometer caliper?',
    options: [
      '1.58 centimeters',
      '2.58 centimeters',
      '3.58 centimeters',
      '5.00 centimeters',
    ],
    correctIndex: 1, // B
    explanation: 'Activity 1 Step 3 (p. 3) warns that measurements beyond 2.58 cm (25.8 mm) may damage the micrometer.',
  },
  {
    id: 'q-m1-m3',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Vector Methods',
    prompt: 'Which analytical approach is most suitable when adding three or more non-collinear concurrent forces?',
    options: [
      'Parallelogram scaling method',
      'Law of Cosines alone',
      'Rectangular component method',
      'Graphical polygon sketching',
    ],
    correctIndex: 2, // C
    explanation: 'Activity 2 (p. 8) specifies that when more than two vectors are added analytically, the component method is most suitable.',
  },
  {
    id: 'q-m1-m4',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Quadrant Adjustment',
    prompt: 'If F_Rx = −38.40 N and F_Ry = +179.90 N, and tan⁻¹(|F_Ry / F_Rx|) = 77.95°, what is the standard resultant angle?',
    options: [
      '77.95 degrees',
      '12.05 degrees',
      '257.95 degrees',
      '102.05 degrees',
    ],
    correctIndex: 3, // D
    explanation: 'Negative F_Rx and positive F_Ry place the resultant in Quadrant II, so θ = 180° − 77.95° = 102.05°.',
  },

  // ================= ACTIVITIES 3–5: IDENTIFICATION (direct) =================
  {
    id: 'q-m2-d1',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'direct',
    topic: 'Free Fall Time',
    prompt:
      'A marble falls freely from rest from a table height of Y = 0.865 m (use g = 9.8 m/s²). Calculate the theoretical time of fall in seconds (3 decimal places).',
    acceptedAnswers: ['0.420', '0.42', '0.420 s', '0.42 s'],
    canonicalAnswer: '0.420 s',
    explanation: 'Using Y = ½gt², solve t = √(2Y / g).',
    ladderSteps: {
      title: 'Theoretical Free-Fall Time',
      given: ['Y = 0.865 m', 'g = 9.8 m/s²'],
      formula: 't = √(2Y / g)',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 't = √(2 × 0.865 / 9.8)' },
        { stepLabel: 'Step 2 — Simplify fraction', expression: 't = √(1.730 / 9.8) = √0.17653' },
        { stepLabel: 'Step 3 — Take square root', expression: 't = 0.420 s' },
      ],
      finalAnswer: '0.420 s',
    },
  },
  {
    id: 'q-m2-d2',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood Kinematics',
    prompt:
      'In an Atwood’s machine trial, M₁ starts from rest and falls Δy = 0.61 m in T = 2.08 s. Compute the acceleration a (in m/s², 2 decimal places).',
    acceptedAnswers: ['0.28', '0.28 m/s^2', '0.28 m/s2'],
    canonicalAnswer: '0.28 m/s²',
    explanation: 'Since initial velocity v₁ = 0, Δy = ½aT² rearranges to a = 2Δy / T².',
    ladderSteps: {
      title: 'Atwood Experimental Acceleration',
      given: ['Δy = 0.61 m', 'T = 2.08 s'],
      formula: 'a = 2Δy / T²',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 'a = 2(0.61 m) / (2.08 s)²' },
        { stepLabel: 'Step 2 — Simplify', expression: 'a = 1.22 / 4.3264' },
        { stepLabel: 'Step 3 — Evaluate', expression: 'a = 0.28 m/s²' },
      ],
      finalAnswer: '0.28 m/s²',
    },
  },
  {
    id: 'q-m2-d3',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood Graph Slope',
    prompt:
      'In Activity 4, when acceleration a is plotted on the y-axis against (M₁ − M₂)/(M₁ + M₂ + ½M_p) on the x-axis, what physical quantity does the slope represent?',
    acceptedAnswers: ['g', 'acceleration due to gravity', 'gravity', 'gravitational acceleration'],
    canonicalAnswer: 'Acceleration due to gravity (g)',
    explanation: 'From a = g · [(M₁ − M₂)/(M₁ + M₂ + ½M_p)], comparing to y = mx shows the slope m equals g.',
  },
  {
    id: 'q-m2-d4',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Inclined Normal Force',
    prompt: 'A 3.77-N wooden block rests on a board inclined at 30°. Compute the normal force η (in N, 2 decimal places).',
    acceptedAnswers: ['3.26', '3.26 N'],
    canonicalAnswer: '3.26 N',
    explanation: 'On an incline at angle θ, normal force equals the perpendicular component of weight: η = W cos θ.',
    ladderSteps: {
      title: 'Normal Force on an Incline',
      given: ['W = 3.77 N', 'θ = 30°'],
      formula: 'η = W cos θ',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 'η = (3.77 N) × cos 30°' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'η = 3.77 × 0.8660 = 3.26 N' },
      ],
      finalAnswer: '3.26 N',
    },
  },
  {
    id: 'q-m2-d5',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Inclined Static Friction',
    prompt:
      'A 3.77-N block is pulled UP a 30° incline by a force F_s = 3.67 N. Taking W sin 30° = 1.89 N, compute the static friction force f_s (in N).',
    acceptedAnswers: ['1.78', '1.78 N', '1.79', '1.79 N'],
    canonicalAnswer: '1.78 N',
    explanation: 'Upward pull must balance both downhill weight component W sin θ and static friction f_s.',
    ladderSteps: {
      title: 'Static Friction Pulling Up an Incline',
      given: ['F_s = 3.67 N', 'W sin 30° = 1.89 N'],
      formula: 'f_s = F_s − W sin θ',
      steps: [
        { stepLabel: 'Step 1 — Subtract downhill weight', expression: 'f_s = 3.67 N − 1.89 N' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'f_s = 1.78 N' },
      ],
      finalAnswer: '1.78 N',
    },
  },

  // ================= ACTIVITIES 3–5: BALANCED MCQs =================
  {
    id: 'q-m2-m1',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Simultaneous Free Fall',
    prompt: 'Ignoring air resistance, why should a dropped marble A and a horizontally launched marble B hit the floor together?',
    options: [
      'Both experience equal vertical acceleration',
      'Both share identical initial speeds',
      'Both follow equal path lengths',
      'Both have matching horizontal velocity',
    ],
    correctIndex: 0, // A
    explanation: 'Horizontal motion does not alter vertical free fall; both start with v₀ᵧ = 0 and accelerate downward at g.',
  },
  {
    id: 'q-m2-m2',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Projectile Impact Speed',
    prompt: 'A horizontally launched marble has vₓ = 2.49 m/s and hits the floor with vᵧ = −4.12 m/s. What is its impact speed?',
    options: [
      '1.63 meters per second',
      '4.81 meters per second',
      '6.61 meters per second',
      '3.31 meters per second',
    ],
    correctIndex: 1, // B
    explanation: 'Impact speed is the vector magnitude √(vₓ² + vᵧ²) = √(2.49² + (−4.12)²) = 4.81 m/s.',
  },
  {
    id: 'q-m2-m3',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Friction Properties',
    prompt: 'Which statement accurately describes the coefficients of static friction (μ_s) and kinetic friction (μ_k)?',
    options: [
      'Both increase with larger contact area',
      'Kinetic friction exceeds static friction',
      'Static friction exceeds kinetic friction',
      'Both depend strictly on sliding speed',
    ],
    correctIndex: 2, // C
    explanation: 'Activity 5 confirms μ_s > μ_k (0.77 vs 0.42), and both are independent of the contact surface area.',
  },
  {
    id: 'q-m2-m4',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'mcq',
    topic: 'Atwood Mass Difference',
    prompt: 'As the difference between M₁ and M₂ increases while total mass stays nearly constant, what happens to acceleration a?',
    options: [
      'It remains constant throughout',
      'It decreases toward zero',
      'It reverses pulley direction',
      'It increases proportionally',
    ],
    correctIndex: 3, // D
    explanation: 'Because a = g(M₁ − M₂)/(M₁ + M₂), increasing the driving mass difference increases the acceleration.',
  },

  // ================= ACTIVITIES 6–10: IDENTIFICATION (direct) =================
  {
    id: 'q-m3-d1',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'direct',
    topic: 'Frictional Work',
    prompt:
      'In Activity 6, a marble has total mechanical energy E_mA = 0.0590 J at the top of the track and E_mB = 0.0522 J at the table edge. Compute the work done by friction W_f (in J).',
    acceptedAnswers: ['-0.0068', '-0.0068 J', '-0.0069', '-0.0070'],
    canonicalAnswer: '−0.0068 J',
    explanation: 'Non-conservative work equals final mechanical energy minus initial mechanical energy.',
    ladderSteps: {
      title: 'Work Done by Friction A → B',
      given: ['E_mA = 0.0590 J', 'E_mB = 0.0522 J'],
      formula: 'W_f = E_mB − E_mA',
      steps: [
        { stepLabel: 'Step 1 — Subtract initial from final', expression: 'W_f = 0.0522 J − 0.0590 J' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'W_f = −0.0068 J' },
      ],
      finalAnswer: '−0.0068 J',
    },
  },
  {
    id: 'q-m3-d2',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'direct',
    topic: 'Hooke’s Law',
    prompt: 'A steel wire spring has force constant k = 100 N/m. How much load F (in N) is needed to stretch it by x = 0.04 m?',
    acceptedAnswers: ['4', '4.0', '4 N', '4.0 N'],
    canonicalAnswer: '4.0 N',
    explanation: 'Hooke’s Law states F = kx.',
    ladderSteps: {
      title: 'Hooke’s Law Applied Force',
      given: ['k = 100 N/m', 'x = 0.04 m'],
      formula: 'F = k · x',
      steps: [
        { stepLabel: 'Step 1 — Substitute', expression: 'F = (100 N/m) × (0.04 m)' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'F = 4.0 N' },
      ],
      finalAnswer: '4.0 N',
    },
  },
  {
    id: 'q-m3-d3',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Meter Stick Mass',
    prompt:
      'A meter stick (c.g. = 50 cm) is pivoted at the 75-cm mark and balanced by a 300-g mass hung at the 83.75-cm mark. Compute the mass M of the meter stick (in grams).',
    acceptedAnswers: ['105', '105 g', '105.0 g'],
    canonicalAnswer: '105 g',
    explanation: 'Balance CCW torque of the stick weight at 50 cm against CW torque of the 300-g mass around the 75-cm pivot.',
    ladderSteps: {
      title: 'Meter Stick Mass via Offset Pivot',
      given: ['Pivot = 75 cm', 'c.g. = 50 cm', 'm = 300 g at 83.75 cm'],
      formula: 'M(x_pivot − x_cg) = m(x_m − x_pivot)',
      steps: [
        { stepLabel: 'Step 1 — Compute lever arms', expression: 'M(75 − 50) = 300(83.75 − 75)' },
        { stepLabel: 'Step 2 — Simplify', expression: '25 M = 300(8.75) = 2,625' },
        { stepLabel: 'Step 3 — Solve for M', expression: 'M = 2,625 / 25 = 105 g' },
      ],
      finalAnswer: '105 g',
    },
  },
  {
    id: 'q-m3-d4',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Pendulum Slope & Gravity',
    prompt:
      'In Activity 9, the least-squares slope of T² (s²) vs. L (cm) is m = 0.04090 s²/cm. Calculate experimental g in cm/s² (1 decimal place).',
    acceptedAnswers: ['965.2', '965.3', '965.2 cm/s^2'],
    canonicalAnswer: '965.2 cm/s²',
    explanation: 'From T² = (4π²/g)L, the slope equals 4π²/g, so g = 4π² / slope.',
    ladderSteps: {
      title: 'Gravity g from Pendulum Slope',
      given: ['slope m = 0.04090 s²/cm', '4π² = 39.4784'],
      formula: 'g = 4π² / slope',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 'g = 39.4784 / 0.04090' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'g = 965.2 cm/s²' },
      ],
      finalAnswer: '965.2 cm/s²',
    },
  },
  {
    id: 'q-m3-d5',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'direct',
    topic: 'Archimedes Sinker Formula',
    prompt:
      'A wooden block lighter than water reads R₁ = 20 g in air. With a sinker submerged while wood is in air, reading is R₂ = 105 g; with both submerged, R₃ = 80.3 g. Compute wood density (g/cm³, 2 decimals).',
    acceptedAnswers: ['0.81', '0.81 g/cm^3', '0.81 g/cm3'],
    canonicalAnswer: '0.81 g/cm³',
    explanation: 'Buoyant force on the light wood alone is (R₂ − R₃), so ρ = [R₁ / (R₂ − R₃)] · ρ_water.',
    ladderSteps: {
      title: 'Light Solid Density via Archimedes',
      given: ['R₁ = 20 g', 'R₂ = 105 g', 'R₃ = 80.3 g', 'ρ_water = 1.00 g/cm³'],
      formula: 'ρ = [ R₁ / (R₂ − R₃) ] · ρ_water',
      steps: [
        { stepLabel: 'Step 1 — Wood buoyant loss', expression: 'R₂ − R₃ = 105 − 80.3 = 24.7 g' },
        { stepLabel: 'Step 2 — Divide R₁ by loss', expression: 'ρ = (20 / 24.7) × 1.00 = 0.81 g/cm³' },
      ],
      finalAnswer: '0.81 g/cm³',
    },
  },

  // ================= ACTIVITIES 6–10: BALANCED MCQs =================
  {
    id: 'q-m3-m1',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'mcq',
    topic: 'Energy Conservation',
    prompt: 'In Activity 6, why is total mechanical energy conserved from B to C (E_mB = E_mC) but NOT from A to B?',
    options: [
      'Only gravity acts from B to C',
      'The marble speeds up after point B',
      'Gravity turns off along the track',
      'Height Y_B exceeds height Y_A',
    ],
    correctIndex: 0, // A
    explanation: 'From B to C the marble is a projectile under conservative gravity alone; from A to B track friction dissipates energy.',
  },
  {
    id: 'q-m3-m2',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'mcq',
    topic: 'Elastic Limit',
    prompt: 'What happens to a solid body when an applied external stress exceeds its elastic limit?',
    options: [
      'Its spring constant doubles',
      'It suffers permanent deformation',
      'Its equilibrium point disappears',
      'Its unloading curve rises higher',
    ],
    correctIndex: 1, // B
    explanation: 'Activity 7 (p. 26) states that when applied stress exceeds the elastic limit, the body acquires permanent deformation.',
  },
  {
    id: 'q-m3-m3',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Pendulum Length & Cycle',
    prompt: 'How is the total effective length L of a simple pendulum measured in Activity 9?',
    options: [
      'String length minus bob diameter',
      'String length plus full diameter',
      'String length plus bob radius',
      'String length from floor level',
    ],
    correctIndex: 2, // C
    explanation: 'L = L_string + D/2 (string length plus one-half the diameter, i.e., radius of the pendulum bob).',
  },
  {
    id: 'q-m3-m4',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'mcq',
    topic: 'Relative Density',
    prompt: 'What is the proper SI or CGS unit for Relative Density (specific gravity) of a solid?',
    options: [
      'Grams per cubic centimeter',
      'Kilograms per cubic meter',
      'Newtons per cubic meter',
      'It is completely dimensionless',
    ],
    correctIndex: 3, // D
    explanation: 'Relative density RD = ρ_solid / ρ_water is a ratio of two densities, so units cancel completely.',
  },

  // ================= NEW NON-OBVIOUS IDENTIFICATIONS (direct) =================
  {
    id: 'q-id-new-1',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Variance Denominator',
    prompt:
      'A student computes slope uncertainty from 7 paired measurements (xᵢ, yᵢ) and reaches the residual variance formula. What integer denominator must be used instead of N = 7?',
    acceptedAnswers: ['5', '5 points'],
    canonicalAnswer: '5',
    explanation:
      'Fitting both slope m and intercept b consumes two degrees of freedom, so residual variance divides by N − 2 = 7 − 2 = 5.',
    ladderSteps: {
      title: 'Residual Variance Degrees of Freedom',
      given: ['N = 7 data pairs', 'Fitted line parameters = 2 (m and b)'],
      formula: 'df = N − 2',
      steps: [
        { stepLabel: 'Step 1 — Subtract fitted parameters', expression: 'df = 7 − 2' },
        { stepLabel: 'Step 2 — Evaluate denominator', expression: 'df = 5' },
      ],
      finalAnswer: '5',
    },
  },
  {
    id: 'q-id-new-2',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Measurement Quality',
    prompt:
      'A certified 500-g standard mass is weighed four times on an unzeroed balance, giving 482.1 g, 482.2 g, 482.1 g, and 482.2 g. Identify the single measurement property demonstrated by these clustered yet offset readings.',
    acceptedAnswers: ['precision', 'precise', 'repeatability', 'reproducibility', 'high precision'],
    canonicalAnswer: 'Precision',
    explanation:
      'Repeated readings agree closely with one another (high precision / repeatability), even though the systematic zero offset makes them inaccurate.',
  },
  {
    id: 'q-id-new-3',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Instrument Resolution',
    prompt:
      'A Vernier caliper has 1-mm fixed-scale lines, and 20 divisions on its sliding scale equal exactly 19 mm on the main bar. Calculate the smallest increment (in mm) this tool resolves.',
    acceptedAnswers: ['0.05', '0.05 mm', '0.05mm', '.05', '.05 mm'],
    canonicalAnswer: '0.05 mm',
    explanation: 'With main division S = 1 mm and n = 20 vernier divisions, the least count is S / n = 1 / 20 = 0.05 mm.',
    ladderSteps: {
      title: '20-Division Vernier Resolution',
      given: ['Main division S = 1 mm', 'Vernier divisions n = 20'],
      formula: 'LC = S / n',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 'LC = 1 mm / 20' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'LC = 0.05 mm' },
      ],
      finalAnswer: '0.05 mm',
    },
  },
  {
    id: 'q-id-new-4',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Micrometer Sub-Mark Reading',
    prompt:
      'Measuring a pin with a 0.01-mm micrometer, the sleeve reveals the 7-mm line plus one exposed sub-mark past 7 mm before the thimble edge. If the thimble stops halfway between 25 and 26 (0.005 mm interpolation), report the total thickness in mm.',
    acceptedAnswers: ['7.755', '7.755 mm', '7.755mm'],
    canonicalAnswer: '7.755 mm',
    explanation:
      'The exposed sub-mark adds 0.50 mm to 7.00 mm (sleeve = 7.50 mm), plus 25 × 0.01 mm = 0.25 mm and 0.005 mm interpolation.',
    ladderSteps: {
      title: 'Micrometer Reading with Half-Mark',
      given: ['Whole mark = 7.00 mm + 0.50 mm sub-mark', 'Thimble = 25', 'Interpolation = 0.005 mm'],
      formula: 'Final = Sleeve + (Thimble × 0.01 mm) + Interpolation',
      steps: [
        { stepLabel: 'Step 1 — Read sleeve', expression: 'Sleeve = 7.00 + 0.50 = 7.50 mm' },
        { stepLabel: 'Step 2 — Thimble fraction', expression: 'Thimble = 25 × 0.01 = 0.25 mm' },
        { stepLabel: 'Step 3 — Sum with interpolation', expression: 'Final = 7.50 + 0.25 + 0.005 = 7.755 mm' },
      ],
      finalAnswer: '7.755 mm',
    },
  },
  {
    id: 'q-id-new-5',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'direct',
    topic: 'Static Equilibrium Angle',
    prompt:
      'Three concurrent pulls yield summed components ΣFₓ = −60.0 N and ΣFᵧ = +80.0 N. Find the standard counterclockwise angle (0° to 360°, 2 decimals) of the single fourth pull that keeps the ring centered.',
    acceptedAnswers: ['306.87', '306.9', '306.87 deg', '306.9 deg', '306.87°', '306.9°'],
    canonicalAnswer: '306.87°',
    explanation:
      'The resultant lies in Quadrant II at 180° − tan⁻¹(80/60) = 126.87°. The balancing force points 180° opposite in Quadrant IV: 126.87° + 180° = 306.87°.',
    ladderSteps: {
      title: 'Equilibrant Direction from Components',
      given: ['ΣFₓ = −60.0 N', 'ΣFᵧ = +80.0 N'],
      formula: 'θ_R = 180° − tan⁻¹(|ΣFᵧ / ΣFₓ|) ;   θ_E = θ_R + 180°',
      steps: [
        { stepLabel: 'Step 1 — Reference angle', expression: 'θ_ref = tan⁻¹(80.0 / 60.0) = 53.13°' },
        { stepLabel: 'Step 2 — Resultant in Q-II', expression: 'θ_R = 180° − 53.13° = 126.87°' },
        { stepLabel: 'Step 3 — Opposite balancing pull', expression: 'θ_E = 126.87° + 180° = 306.87°' },
      ],
      finalAnswer: '306.87°',
    },
  },
  {
    id: 'q-id-new-6',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'direct',
    topic: 'Horizontal Projection Speed',
    prompt:
      'A steel marble rolls off a flat bench 0.80 m above the floor (use g = 10 m/s²) and lands 1.20 m horizontally past the edge. Determine its horizontal exit speed in m/s.',
    acceptedAnswers: ['3', '3.0', '3.00', '3 m/s', '3.0 m/s', '3.00 m/s'],
    canonicalAnswer: '3.0 m/s',
    explanation: 'Vertical height Y sets fall time t = √(2Y/g) = 0.40 s; horizontal speed then equals X / t = 1.20 / 0.40 = 3.0 m/s.',
    ladderSteps: {
      title: 'Horizontal Launch Speed from Range & Height',
      given: ['Height Y = 0.80 m', 'Range X = 1.20 m', 'g = 10 m/s²'],
      formula: 't = √(2Y / g) ;   v₀ = X / t',
      steps: [
        { stepLabel: 'Step 1 — Compute fall time', expression: 't = √(2 × 0.80 / 10) = √0.16 = 0.40 s' },
        { stepLabel: 'Step 2 — Divide range by time', expression: 'v₀ = 1.20 m / 0.40 s = 3.0 m/s' },
      ],
      finalAnswer: '3.0 m/s',
    },
  },
  {
    id: 'q-id-new-7',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood System Mass',
    prompt:
      'Two 50-g hangers on an ideal Atwood pulley (g = 9.8 m/s², negligible pulley mass) carry added slotted loads of 150 g on the left and 110 g on the right. Compute the system acceleration in m/s² (2 decimals).',
    acceptedAnswers: ['1.09', '1.09 m/s^2', '1.09 m/s2'],
    canonicalAnswer: '1.09 m/s²',
    explanation:
      'Include both 50-g hangers: M₁ = 200 g and M₂ = 160 g, giving total mass 360 g and difference 40 g, so a = 9.8(40/360) = 1.09 m/s².',
    ladderSteps: {
      title: 'Atwood Acceleration Including Hangers',
      given: ['M₁ = 50 + 150 = 200 g', 'M₂ = 50 + 110 = 160 g', 'g = 9.8 m/s²'],
      formula: 'a = g · (M₁ − M₂) / (M₁ + M₂)',
      steps: [
        { stepLabel: 'Step 1 — Compute total & net mass', expression: 'M₁ − M₂ = 40 g ,   M₁ + M₂ = 360 g' },
        { stepLabel: 'Step 2 — Substitute into formula', expression: 'a = 9.8 × (40 / 360) = 9.8 / 9' },
        { stepLabel: 'Step 3 — Evaluate', expression: 'a = 1.09 m/s²' },
      ],
      finalAnswer: '1.09 m/s²',
    },
  },
  {
    id: 'q-id-new-8',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Inclined Coefficient of Friction',
    prompt:
      'A 5.00-N block rests on a plank tilted 30° above horizontal. If a spring scale pulling straight up the plank reads 4.00 N right as upward slip begins, determine the coefficient of static friction (2 decimals).',
    acceptedAnswers: ['0.35', '0.346'],
    canonicalAnswer: '0.35',
    explanation:
      'Normal force η = 5.00 cos 30° = 4.33 N, while static friction f_s = 4.00 − 5.00 sin 30° = 1.50 N, so μ_s = 1.50 / 4.33 = 0.35.',
    ladderSteps: {
      title: 'Static Friction Coefficient on a 30° Ramp',
      given: ['W = 5.00 N', 'θ = 30°', 'Upward pull F_s = 4.00 N'],
      formula: 'η = W cos θ ;   f_s = F_s − W sin θ ;   μ_s = f_s / η',
      steps: [
        { stepLabel: 'Step 1 — Normal force η', expression: 'η = 5.00 cos 30° = 4.330 N' },
        { stepLabel: 'Step 2 — Downhill weight', expression: 'W sin 30° = 5.00 × 0.50 = 2.50 N' },
        { stepLabel: 'Step 3 — Static friction force', expression: 'f_s = 4.00 − 2.50 = 1.50 N' },
        { stepLabel: 'Step 4 — Coefficient μ_s', expression: 'μ_s = 1.50 / 4.330 = 0.35' },
      ],
      finalAnswer: '0.35',
    },
  },
  {
    id: 'q-id-new-9',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'direct',
    topic: 'Non-Conservative Energy Loss',
    prompt:
      'A 10.0-g sphere starts from rest 1.25 m above the floor and exits a 0.80-m high curved track edge at 2.00 m/s (use g = 9.8 m/s²). Compute the non-conservative work done along the ramp in Joules (4 decimals).',
    acceptedAnswers: ['-0.0241', '-0.0241 J', '-0.0241 j'],
    canonicalAnswer: '−0.0241 J',
    explanation:
      'Convert 10.0 g = 0.010 kg. Initial E_mA = 0.1225 J and launch E_mB = 0.0784 + 0.0200 = 0.0984 J; subtracting gives −0.0241 J.',
    ladderSteps: {
      title: 'Ramp Work Done by Friction',
      given: ['m = 10.0 g = 0.010 kg', 'Y_A = 1.25 m', 'Y_B = 0.80 m', 'v_B = 2.00 m/s'],
      formula: 'W_nc = (m g Y_B + ½ m v_B²) − m g Y_A',
      steps: [
        { stepLabel: 'Step 1 — Energy at release A', expression: 'E_mA = (0.010)(9.8)(1.25) = 0.1225 J' },
        { stepLabel: 'Step 2 — PE + KE at edge B', expression: 'E_mB = (0.010)(9.8)(0.80) + 0.5(0.010)(2.00)² = 0.0784 + 0.0200 = 0.0984 J' },
        { stepLabel: 'Step 3 — Subtract E_mA', expression: 'W_nc = 0.0984 − 0.1225 = −0.0241 J' },
      ],
      finalAnswer: '−0.0241 J',
    },
  },
  {
    id: 'q-id-new-10',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'direct',
    topic: 'Spring Elongation in cm',
    prompt:
      'A helical spring displays a linear F-versus-x slope of 125 N/m. Using Activity 7’s table gravity (g = 10 m/s²), how many centimeters does it stretch when carrying a 500-g load?',
    acceptedAnswers: ['4', '4.0', '4 cm', '4.0 cm', '4.00 cm'],
    canonicalAnswer: '4.0 cm',
    explanation:
      'A 500-g (0.50 kg) load applies F = 0.50 × 10 = 5.0 N, giving x = 5.0 / 125 = 0.040 m = 4.0 cm.',
    ladderSteps: {
      title: 'Spring Extension from Suspended Mass',
      given: ['k = 125 N/m', 'm = 500 g = 0.50 kg', 'g = 10 m/s²'],
      formula: 'F = m g ;   x = F / k',
      steps: [
        { stepLabel: 'Step 1 — Load force', expression: 'F = (0.50 kg)(10 m/s²) = 5.0 N' },
        { stepLabel: 'Step 2 — Extension in meters', expression: 'x = 5.0 / 125 = 0.040 m' },
        { stepLabel: 'Step 3 — Convert to centimeters', expression: 'x = 4.0 cm' },
      ],
      finalAnswer: '4.0 cm',
    },
  },
  {
    id: 'q-id-new-11',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Offset Fulcrum Balance',
    prompt:
      'A uniform 100-cm meter stick (center of gravity at 50.0 cm) balances horizontally on a fulcrum at 65.0 cm when a 90-g mass hangs at 85.0 cm. Find the mass of the meter stick in grams.',
    acceptedAnswers: ['120', '120.0', '120 g', '120.0 g'],
    canonicalAnswer: '120 g',
    explanation:
      'Lever arm of stick c.g. is |65.0 − 50.0| = 15.0 cm; lever arm of 90 g is |85.0 − 65.0| = 20.0 cm, so 15M = 90(20) gives M = 120 g.',
    ladderSteps: {
      title: 'Meter Stick Mass via Offset Pivot',
      given: ['x_pivot = 65.0 cm', 'x_cg = 50.0 cm', 'm = 90 g at 85.0 cm'],
      formula: 'M |x_pivot − x_cg| = m |x_m − x_pivot|',
      steps: [
        { stepLabel: 'Step 1 — Compute lever arms', expression: 'r_stick = 65.0 − 50.0 = 15.0 cm ,   r_m = 85.0 − 65.0 = 20.0 cm' },
        { stepLabel: 'Step 2 — Balance torques', expression: '15.0 M = 90 × 20.0 = 1,800' },
        { stepLabel: 'Step 3 — Solve for M', expression: 'M = 1,800 / 15.0 = 120 g' },
      ],
      finalAnswer: '120 g',
    },
  },
  {
    id: 'q-id-new-12',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Balancing Scale Position',
    prompt:
      'On a meter stick pivoted at 50.0 cm, a 120-g load hung at the 20.0-cm mark is balanced by an 80-g load to the right of the pivot. At what centimeter mark on the stick is the 80-g load located?',
    acceptedAnswers: ['95', '95.0', '95 cm', '95.0 cm'],
    canonicalAnswer: '95.0 cm',
    explanation:
      'Left torque is 120 × (50 − 20) = 3,600 g·cm, requiring a right lever arm of 3,600 / 80 = 45.0 cm beyond the 50.0-cm pivot, which is the 95.0-cm mark.',
    ladderSteps: {
      title: 'Scale Reading for Balancing Mass',
      given: ['Pivot = 50.0 cm', 'm₁ = 120 g at 20.0 cm', 'm₂ = 80 g'],
      formula: 'm₁ (50.0 − x₁) = m₂ (x₂ − 50.0)',
      steps: [
        { stepLabel: 'Step 1 — Left lever arm & torque', expression: '120 × (50.0 − 20.0) = 3,600' },
        { stepLabel: 'Step 2 — Right lever arm', expression: 'r₂ = 3,600 / 80 = 45.0 cm' },
        { stepLabel: 'Step 3 — Meter stick reading', expression: 'x₂ = 50.0 + 45.0 = 95.0 cm' },
      ],
      finalAnswer: '95.0 cm',
    },
  },
  {
    id: 'q-id-new-13',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Effective Pendulum Length',
    prompt:
      'A spherical pendulum bob of diameter 4.00 cm hangs from a 118.0-cm string and completes 50 oscillations in 110.0 s. Report its true effective length in centimeters.',
    acceptedAnswers: ['120', '120.0', '120 cm', '120.0 cm'],
    canonicalAnswer: '120.0 cm',
    explanation:
      'Effective length runs from suspension clamp to bob center of mass: L = L_string + D/2 = 118.0 + 2.00 = 120.0 cm (timing data is unneeded here).',
    ladderSteps: {
      title: 'Pendulum Effective Length',
      given: ['String L_s = 118.0 cm', 'Bob diameter D = 4.00 cm'],
      formula: 'L = L_s + D / 2',
      steps: [
        { stepLabel: 'Step 1 — Halve bob diameter', expression: 'R = D / 2 = 4.00 / 2 = 2.00 cm' },
        { stepLabel: 'Step 2 — Add to string', expression: 'L = 118.0 + 2.00 = 120.0 cm' },
      ],
      finalAnswer: '120.0 cm',
    },
  },
  {
    id: 'q-id-new-14',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Complete Vibration Timing',
    prompt:
      'A lab partner starts a stopwatch as a pendulum leaves its leftmost peak (−A) and stops the watch the instant it reaches its rightmost peak (+A), reading 0.92 s. What is the true period in seconds?',
    acceptedAnswers: ['1.84', '1.84 s', '1.84s'],
    canonicalAnswer: '1.84 s',
    explanation:
      'Swinging from −A to +A covers only half of a complete round trip; doubling 0.92 s gives the full period T = 1.84 s.',
    ladderSteps: {
      title: 'Full Period from Half-Swing Time',
      given: ['Half-swing time (−A to +A) = 0.92 s'],
      formula: 'T = 2 × t_half',
      steps: [
        { stepLabel: 'Step 1 — Double the half-cycle', expression: 'T = 2 × 0.92 s' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'T = 1.84 s' },
      ],
      finalAnswer: '1.84 s',
    },
  },
  {
    id: 'q-id-new-15',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'direct',
    topic: 'Submerged Heavy Solid',
    prompt:
      'An irregular metal piece reads 180 g in air and 156 g while fully submerged in pure water (ρ = 1.00 g/cm³). Calculate the metal’s density in g/cm³ (1 decimal).',
    acceptedAnswers: ['7.5', '7.50', '7.5 g/cm^3', '7.5 g/cm3', '7.50 g/cm^3'],
    canonicalAnswer: '7.5 g/cm³',
    explanation:
      'Buoyant weight loss R₁ − R₂ = 24 g corresponds to 24 cm³ displaced water, so ρ = (180 / 24) × 1.00 = 7.5 g/cm³.',
    ladderSteps: {
      title: 'Heavy Metal Density via Buoyancy',
      given: ['R₁ = 180 g', 'R₂ = 156 g', 'ρ_water = 1.00 g/cm³'],
      formula: 'ρ = [ R₁ / (R₁ − R₂) ] · ρ_water',
      steps: [
        { stepLabel: 'Step 1 — Weight loss in water', expression: 'R₁ − R₂ = 180 − 156 = 24 g' },
        { stepLabel: 'Step 2 — Divide R₁ by loss', expression: 'ρ = (180 / 24) × 1.00 = 7.5 g/cm³' },
      ],
      finalAnswer: '7.5 g/cm³',
    },
  },

  // ================= NEW SITUATIONAL & BALANCED MCQs =================
  {
    id: 'q-mcq-sit-1',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Accuracy vs. Precision',
    prompt:
      'Carlo repeats the same measurement five times and gets nearly identical readings that all sit 18% below the certified handbook value. Which diagnosis best fits Carlo’s data?',
    options: [
      'High precision, low accuracy',
      'Low precision, high accuracy',
      'High accuracy, full validity',
      'Low precision, zero scatter',
    ],
    correctIndex: 0, // A
    explanation:
      'Closely clustered trials show high precision, while an 18% offset from the standard value indicates low accuracy (so the set is not valid).',
  },
  {
    id: 'q-mcq-sit-2',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Least Squares Denominator Trap',
    prompt:
      'While computing Δ = N(Σxᵢ²) − (Σxᵢ)² for positive wire positions, Maya accidentally forgets to multiply Σxᵢ² by N. How does this error alter her regression output?',
    options: [
      'It doubles the final slope value',
      'It forces the intercept to zero',
      'It reverses the sign of slope m',
      'It leaves all residuals untouched',
    ],
    correctIndex: 2, // C
    explanation:
      'Because (Σxᵢ)² exceeds Σxᵢ² for positive trials (e.g. 202,500 > 28,500), omitting N turns Δ negative and flips the sign of slope m.',
  },
  {
    id: 'q-mcq-sit-3',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Micrometer Reading Error',
    prompt:
      'Elena clamps a micrometer on a steel rod: the sleeve reveals 12 mm plus an uncovered 0.5-mm sub-mark, and the thimble aligns at 18. If she writes 12.18 mm, what mistake did she make?',
    options: [
      'She misread the thimble scale',
      'She omitted the 0.5-mm sub-mark',
      'She exceeded the clamp limit',
      'She applied the wrong divisor',
    ],
    correctIndex: 1, // B
    explanation:
      'Adding 18 × 0.01 mm directly onto 12 mm ignores the visible 0.50-mm sub-mark; the true reading is 12.50 + 0.18 = 12.68 mm.',
  },
  {
    id: 'q-mcq-sit-4',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Instrument Range Safety',
    prompt:
      'A lab student attempts to measure the 4.92-cm length of a brass block using the lab micrometer caliper rated up to 2.58 cm. What is the proper action in this scenario?',
    options: [
      'Reset zero and force the ratchet',
      'Double every thimble reading taken',
      'Measure half and multiply by two',
      'Switch to the Vernier caliper jaws',
    ],
    correctIndex: 3, // D
    explanation:
      'Activity 1 cautions that exceeding 2.58 cm damages the micrometer screw; longer objects (like 4.92 cm) must be measured with the Vernier caliper.',
  },
  {
    id: 'q-mcq-sit-5',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Force Table Equilibrium',
    prompt:
      'On a force table, Leo adds weights to a third pulley until the central ring floats free of the pin, reading an equilibrant of 140 g at 220°. What should he record for the resultant?',
    options: [
      '140 grams at 220 degrees',
      '140 grams at 40 degrees',
      '70 grams at 110 degrees',
      '280 grams at 40 degrees',
    ],
    correctIndex: 1, // B
    explanation:
      'The resultant has the same magnitude (140 g) as the equilibrant but points 180° opposite: 220° − 180° = 40°.',
  },
  {
    id: 'q-mcq-sit-6',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Quadrant Resolution',
    prompt:
      'Resolving three forces gives ΣFₓ = −45.0 N and ΣFᵧ = −60.0 N. Mara’s calculator computes tan⁻¹(−60.0 / −45.0) and shows +53.1°. Which adjustment yields the true angle?',
    options: [
      'Add 180° for Quadrant III',
      'Subtract from 180° for Q-II',
      'Keep +53.1° as Quadrant I',
      'Subtract 53.1° from 360°',
    ],
    correctIndex: 0, // A
    explanation:
      'When both ΣFₓ and ΣFᵧ are negative, the resultant vector lies in Quadrant III, so 180° must be added (180° + 53.1° = 233.1°).',
  },
  {
    id: 'q-mcq-sit-7',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Horizontal Launch Speed Effect',
    prompt:
      'From identical bench height Y, Marble B is launched horizontally twice as fast in Trial 2 as in Trial 1, while Marble A drops straight down. Ignoring air drag, how does Marble B’s flight time change?',
    options: [
      'Flight time drops by half',
      'Flight time increases twofold',
      'Flight time stays unchanged',
      'Flight time rises by root two',
    ],
    correctIndex: 2, // C
    explanation:
      'Vertical free-fall time t = √(2Y/g) depends solely on drop height Y and gravity g, completely independent of horizontal launch speed.',
  },
  {
    id: 'q-mcq-sit-8',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'mcq',
    topic: 'Hanger Mass Omission',
    prompt:
      'In Activity 4, a group records slotted masses for five trials (leaving M₁ fixed at 200 g and reducing M₂) but forgets to include the two 50-g hangers in M₁ and M₂. How does this bias their calculated mass ratio x?',
    options: [
      'Denominator grows and ratio falls',
      'Both terms drop so ratio cancels',
      'Numerator rises so speed doubles',
      'Denominator shrinks so ratio rises',
    ],
    correctIndex: 3, // D
    explanation:
      'The 50-g hanger masses cancel in (M₁ − M₂) but add 100 g to (M₁ + M₂); omitting them shrinks the denominator and inflates the calculated ratio x.',
  },
  {
    id: 'q-mcq-sit-9',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Contact Area & Friction',
    prompt:
      'After sliding a broad wooden block across a horizontal track to measure kinetic friction, Jessa stands the block on its narrowest edge (halving contact area) and pulls again at steady speed. How does f_k behave?',
    options: [
      'It remains practically constant',
      'It decreases by about one-half',
      'It doubles due to higher pressure',
      'It vanishes when area shrinks',
    ],
    correctIndex: 0, // A
    explanation:
      'Kinetic friction f_k = μ_k·η depends on normal force (weight on a level board) and surface pairing, not on the macroscopic contact area.',
  },
  {
    id: 'q-mcq-sit-10',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Inclined Pull Analysis',
    prompt:
      'Pulling a wooden block slowly UP a 30° incline, Paolo reads F_s at impending slip and wrongly computes μ_s = F_s / W. Which two adjustments from the free-body diagram did he leave out?',
    options: [
      'Kinetic drag and surface area',
      'Slope weight and cosine normal',
      'Block mass and pulley friction',
      'Gravity change and block height',
    ],
    correctIndex: 1, // B
    explanation:
      'Upward pull F_s includes the downhill component W sin 30°, and normal force η on the ramp is W cos 30° rather than full weight W.',
  },
  {
    id: 'q-mcq-sit-11',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'mcq',
    topic: 'Track vs. Free-Flight Energy',
    prompt:
      'Auditing the marble track, Sofia measures E_mA = 0.059 J, E_mB = 0.052 J, and E_mC = 0.052 J. Why does total mechanical energy remain constant from B to C even as impact speed rises?',
    options: [
      'Air push boosted forward speed',
      'Ramp friction ended past point C',
      'Only gravity worked from B to C',
      'Height energy rose after point B',
    ],
    correctIndex: 2, // C
    explanation:
      'From B to C the marble moves in free flight where only conservative gravity performs work, converting potential energy cleanly into kinetic energy.',
  },
  {
    id: 'q-mcq-sit-12',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'mcq',
    topic: 'Permanent Deformation',
    prompt:
      'During Activity 7, a group stacks heavy slotted weights onto a wire spring; after removing every mass, the pointer stops 4 mm below its starting mark. What does this gap prove?',
    options: [
      'Force constant permanently grew',
      'Local gravity dropped in half',
      'Elastic range widened slightly',
      'The elastic limit was exceeded',
    ],
    correctIndex: 3, // D
    explanation:
      'Failure to return to equilibrium upon unloading shows permanent deformation, proving the applied stress exceeded the spring’s elastic limit.',
  },
  {
    id: 'q-mcq-sit-13',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'mcq',
    topic: 'Offset Pivot Torque',
    prompt:
      'With a uniform 100-cm meter stick pivoted at 75 cm and a 300-g mass hung at 83.75 cm, why can students solve for stick mass M without hanging a counterweight on the left side?',
    options: [
      'Stick weight acts at 50 cm',
      'Pivot mass pulls left side',
      'Gravity doubles near 50 cm',
      'Right lever arm vanishes',
    ],
    correctIndex: 0, // A
    explanation:
      'Because the meter stick’s center of gravity lies at 50 cm (left of the 75-cm fulcrum), its own weight produces the balancing counterclockwise torque.',
  },
  {
    id: 'q-mcq-sit-14',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'mcq',
    topic: 'Lever Arm Trap',
    prompt:
      'While balancing W₁ at the 1.0-cm mark and W₂ at the 82.5-cm mark on a fulcrum at 50.0 cm, Ryan writes 1.0 · W₁ = 82.5 · W₂ instead of subtracting 50.0. Which quantity did Ryan misuse?',
    options: [
      'Center of stick mass',
      'Total stick weight',
      'Fulcrum lever arms',
      'Pivot normal force',
    ],
    correctIndex: 2, // C
    explanation:
      'Torque uses the lever arm distance from the pivot |x − x_pivot| (49.0 cm and 32.5 cm), never the raw centimeter mark on the stick.',
  },
  {
    id: 'q-mcq-sit-15',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Bob Mass Independence',
    prompt:
      'A lab pair swaps a 50-g brass bob for a 150-g steel bob of identical radius while holding string length fixed at 100 cm and swing angle at 5°. What happens to oscillation period T?',
    options: [
      'It decreases by roughly half',
      'It stays essentially unchanged',
      'It increases by a square root',
      'It triples with added weight',
    ],
    correctIndex: 1, // B
    explanation:
      'Since T = 2π√(L/g), pendulum period at small angles depends only on effective length L and gravity g—not on the mass of the bob.',
  },
  {
    id: 'q-mcq-sit-16',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'mcq',
    topic: 'Sinker Method Error',
    prompt:
      'Using a sinker to submerge a wooden block (R₁ = 20 g, R₂ = 105 g, R₃ = 80.3 g), Nina mistakenly computes ρ = R₁ / (R₁ − R₃) instead of dividing by (R₂ − R₃). Why does her calculation fail?',
    options: [
      'Air drag alters block weight',
      'Water volume drops below zero',
      'Relative density loses mass',
      'Sinker weight fails to cancel',
    ],
    correctIndex: 3, // D
    explanation:
      'Subtracting R₃ from R₁ leaves the submerged sinker’s apparent weight inside the denominator; only (R₂ − R₃) cancels the sinker cleanly.',
  },
];

