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
      'Both share equal downward acceleration',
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

  // ================= ADDITIONAL NON-OBVIOUS IDENTIFICATIONS (direct) =================
  {
    id: 'q-id-more-1',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Systematic Bias',
    prompt:
      'A Vernier caliper consistently reads 0.20 mm above zero whenever its jaws are closed, shifting every diameter reading upward by the same offset. Name this category of experimental error.',
    acceptedAnswers: ['systematic', 'systematic error', 'zero error', 'instrumental error'],
    canonicalAnswer: 'Systematic error (zero error)',
    explanation:
      'A consistent offset caused by instrument calibration bias—rather than random trial scatter—is classified as a systematic (or zero) error.',
  },
  {
    id: 'q-id-more-2',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Percentage Error',
    prompt:
      'Using a simple pendulum, a student measures g = 9.40 m/s² against an accepted value of 9.80 m/s². Compute the magnitude of the percentage error (in %, 2 decimal places).',
    acceptedAnswers: ['4.08', '4.08%', '4.08 %', '4.1', '4.1%'],
    canonicalAnswer: '4.08%',
    explanation: 'Divide the absolute deviation |9.40 − 9.80| = 0.40 m/s² by the standard value 9.80 m/s² and multiply by 100%.',
    ladderSteps: {
      title: 'Percentage Error Magnitude',
      given: ['Experimental = 9.40 m/s²', 'Standard = 9.80 m/s²'],
      formula: '% Error = (|Exp − Std| / Std) × 100%',
      steps: [
        { stepLabel: 'Step 1 — Absolute difference', expression: '|9.40 − 9.80| = 0.40 m/s²' },
        { stepLabel: 'Step 2 — Divide by standard', expression: '0.40 / 9.80 = 0.040816' },
        { stepLabel: 'Step 3 — Express as percent', expression: '0.040816 × 100% = 4.08%' },
      ],
      finalAnswer: '4.08%',
    },
  },
  {
    id: 'q-id-more-3',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Cylinder Volume',
    prompt:
      'A solid metal cylinder measured with a Vernier caliper has diameter D = 2.00 cm and height h = 4.00 cm. Compute its volume in cm³ (2 decimal places).',
    acceptedAnswers: ['12.57', '12.57 cm^3', '12.57 cm3', '12.56', '12.56 cm^3'],
    canonicalAnswer: '12.57 cm³',
    explanation: 'Half the diameter gives radius r = 1.00 cm; volume V = πr²h = π(1.00)²(4.00) = 4π ≈ 12.57 cm³.',
    ladderSteps: {
      title: 'Cylinder Volume from Diameter & Height',
      given: ['D = 2.00 cm (r = 1.00 cm)', 'h = 4.00 cm'],
      formula: 'V = π r² h = (π / 4) D² h',
      steps: [
        { stepLabel: 'Step 1 — Substitute radius and height', expression: 'V = π × (1.00 cm)² × (4.00 cm)' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'V = 4π = 12.57 cm³' },
      ],
      finalAnswer: '12.57 cm³',
    },
  },
  {
    id: 'q-id-more-4',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Vernier Zero Correction',
    prompt:
      'When its jaws touch firmly, a 0.05-mm Vernier caliper shows its vernier zero line two marks to the right of the main-scale zero (+0.10 mm zero error). If a rod reads 24.45 mm, what is the corrected diameter in mm?',
    acceptedAnswers: ['24.35', '24.35 mm', '24.35mm'],
    canonicalAnswer: '24.35 mm',
    explanation: 'A positive zero error adds +0.10 mm to every measurement, so subtract 0.10 mm from the observed 24.45 mm reading.',
    ladderSteps: {
      title: 'Applying Vernier Zero Correction',
      given: ['Observed reading = 24.45 mm', 'Zero error = +0.10 mm'],
      formula: 'Corrected = Observed − Zero Error',
      steps: [
        { stepLabel: 'Step 1 — Subtract positive offset', expression: 'Corrected = 24.45 mm − 0.10 mm' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'Corrected = 24.35 mm' },
      ],
      finalAnswer: '24.35 mm',
    },
  },
  {
    id: 'q-id-more-5',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'direct',
    topic: 'Equilibrant Magnitude',
    prompt:
      'Summing four concurrent strings on a force table produces ΣFₓ = −1.20 N and ΣFᵧ = +1.60 N. Compute the magnitude (in N, 2 decimal places) of the single string pull needed to keep the center ring motionless.',
    acceptedAnswers: ['2', '2.0', '2.00', '2 N', '2.0 N', '2.00 N'],
    canonicalAnswer: '2.00 N',
    explanation: 'The single balancing pull (equilibrant) equals the resultant magnitude √[(ΣFₓ)² + (ΣFᵧ)²] = √(1.44 + 2.56) = 2.00 N.',
    ladderSteps: {
      title: 'Balancing Force Magnitude',
      given: ['ΣFₓ = −1.20 N', 'ΣFᵧ = +1.60 N'],
      formula: 'F_E = F_R = √[ (ΣFₓ)² + (ΣFᵧ)² ]',
      steps: [
        { stepLabel: 'Step 1 — Square components', expression: '(−1.20)² + (1.60)² = 1.44 + 2.56 = 4.00' },
        { stepLabel: 'Step 2 — Take square root', expression: 'F_E = √4.00 = 2.00 N' },
      ],
      finalAnswer: '2.00 N',
    },
  },
  {
    id: 'q-id-more-6',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'direct',
    topic: 'Vertical Impact Speed',
    prompt:
      'A marble launched purely horizontally off a bench hits the carbon paper on the floor after t = 0.450 s of free fall (use g = 9.8 m/s²). Calculate the magnitude of its vertical velocity component just before impact (in m/s, 2 decimals).',
    acceptedAnswers: ['4.41', '4.41 m/s', '-4.41', '-4.41 m/s'],
    canonicalAnswer: '4.41 m/s',
    explanation: 'With initial vertical speed v₀ᵧ = 0, downward velocity grows linearly as |vᵧ| = g·t = 9.8 × 0.450 = 4.41 m/s.',
    ladderSteps: {
      title: 'Vertical Velocity at Impact',
      given: ['v₀ᵧ = 0', 't = 0.450 s', 'g = 9.8 m/s²'],
      formula: '|vᵧ| = g · t',
      steps: [
        { stepLabel: 'Step 1 — Substitute time and gravity', expression: '|vᵧ| = (9.8 m/s²)(0.450 s)' },
        { stepLabel: 'Step 2 — Evaluate', expression: '|vᵧ| = 4.41 m/s' },
      ],
      finalAnswer: '4.41 m/s',
    },
  },
  {
    id: 'q-id-more-7',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood with Pulley Mass',
    prompt:
      'In an Atwood trial using g = 9.8 m/s², M₁ = 260 g, M₂ = 210 g, and the pulley’s effective rotational mass is M_p = 40 g (entering as ½M_p in the denominator). Compute the theoretical acceleration in m/s² (2 decimals).',
    acceptedAnswers: ['1', '1.0', '1.00', '1 m/s^2', '1.00 m/s^2', '1.00 m/s2'],
    canonicalAnswer: '1.00 m/s²',
    explanation: 'Adding ½M_p = 20 g gives total effective inertia 260 + 210 + 20 = 490 g, while driving difference is 50 g: a = 9.8(50/490) = 1.00 m/s².',
    ladderSteps: {
      title: 'Atwood Acceleration with Pulley Inertia',
      given: ['M₁ = 260 g', 'M₂ = 210 g', 'M_p = 40 g', 'g = 9.8 m/s²'],
      formula: 'a = g · (M₁ − M₂) / (M₁ + M₂ + ½M_p)',
      steps: [
        { stepLabel: 'Step 1 — Effective denominator', expression: 'M_total = 260 + 210 + 0.5(40) = 490 g' },
        { stepLabel: 'Step 2 — Driving mass difference', expression: 'M₁ − M₂ = 260 − 210 = 50 g' },
        { stepLabel: 'Step 3 — Compute acceleration', expression: 'a = 9.8 × (50 / 490) = 1.00 m/s²' },
      ],
      finalAnswer: '1.00 m/s²',
    },
  },
  {
    id: 'q-id-more-8',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Angle of Repose',
    prompt:
      'A wooden block rests on an initially flat plank that is tilted slowly until the block just begins to slide down on its own at θ = 31.0°. Calculate the coefficient of static friction between block and plank (2 decimal places).',
    acceptedAnswers: ['0.6', '0.60', '0.601'],
    canonicalAnswer: '0.60',
    explanation: 'At the impending slide angle under gravity alone, W sin θ = μ_s (W cos θ), so μ_s = tan(31.0°) = 0.60.',
    ladderSteps: {
      title: 'Static Friction from Critical Slide Angle',
      given: ['Critical angle θ = 31.0°'],
      formula: 'W sin θ = μ_s W cos θ  ⇒  μ_s = tan θ',
      steps: [
        { stepLabel: 'Step 1 — Cancel block weight', expression: 'μ_s = sin 31.0° / cos 31.0° = tan 31.0°' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'μ_s = 0.60' },
      ],
      finalAnswer: '0.60',
    },
  },
  {
    id: 'q-id-more-9',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'direct',
    topic: 'Total Mechanical Energy',
    prompt:
      'A 15.0-g steel marble leaves the horizontal lip of a track 0.80 m above the floor at speed v_B = 2.40 m/s (use g = 9.8 m/s²). Compute its total mechanical energy (relative to the floor) at that lip in Joules (4 decimals).',
    acceptedAnswers: ['0.1608', '0.1608 J', '0.1608 j', '0.161'],
    canonicalAnswer: '0.1608 J',
    explanation: 'With m = 0.015 kg, sum potential energy mgh = 0.1176 J and kinetic energy ½mv² = 0.0432 J to get 0.1608 J.',
    ladderSteps: {
      title: 'Mechanical Energy at Track Lip',
      given: ['m = 15.0 g = 0.015 kg', 'Y_B = 0.80 m', 'v_B = 2.40 m/s'],
      formula: 'E_m = m g Y_B + ½ m v_B²',
      steps: [
        { stepLabel: 'Step 1 — Gravitational PE', expression: 'PE = (0.015)(9.8)(0.80) = 0.1176 J' },
        { stepLabel: 'Step 2 — Translational KE', expression: 'KE = 0.5(0.015)(2.40)² = 0.0432 J' },
        { stepLabel: 'Step 3 — Sum energies', expression: 'E_m = 0.1176 + 0.0432 = 0.1608 J' },
      ],
      finalAnswer: '0.1608 J',
    },
  },
  {
    id: 'q-id-more-10',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'direct',
    topic: 'Elastic Potential Energy',
    prompt:
      'A wire spring with force constant k = 150 N/m is stretched 6.0 cm from its unstretched equilibrium position within the proportional limit. Calculate the elastic energy stored in the spring in Joules (2 decimals).',
    acceptedAnswers: ['0.27', '0.27 J', '0.27 j'],
    canonicalAnswer: '0.27 J',
    explanation: 'Convert elongation x = 6.0 cm = 0.060 m, then evaluate U = ½kx² = 0.5(150)(0.060)² = 0.27 J.',
    ladderSteps: {
      title: 'Elastic Potential Energy in a Spring',
      given: ['k = 150 N/m', 'x = 6.0 cm = 0.060 m'],
      formula: 'U = ½ k x²',
      steps: [
        { stepLabel: 'Step 1 — Substitute SI units', expression: 'U = 0.5 × 150 × (0.060)²' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'U = 75 × 0.0036 = 0.27 J' },
      ],
      finalAnswer: '0.27 J',
    },
  },
  {
    id: 'q-id-more-11',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'direct',
    topic: 'Incremental Spring Constant',
    prompt:
      'Hanging a 200-g calibration mass on a vertical spring places the pointer at 14.2 cm; adding another 300 g brings the pointer to 20.2 cm (use g = 10 m/s²). Determine the spring constant k in N/m.',
    acceptedAnswers: ['50', '50.0', '50 N/m', '50.0 N/m'],
    canonicalAnswer: '50 N/m',
    explanation: 'The added 300 g (0.30 kg) applies ΔF = 3.0 N and increases length by Δx = 6.0 cm = 0.060 m, so k = ΔF / Δx = 50 N/m.',
    ladderSteps: {
      title: 'Spring Constant from Incremental Stretch',
      given: ['Δm = 300 g = 0.30 kg', 'Δx = 20.2 − 14.2 = 6.0 cm = 0.060 m', 'g = 10 m/s²'],
      formula: 'k = ΔF / Δx = (Δm · g) / Δx',
      steps: [
        { stepLabel: 'Step 1 — Added force', expression: 'ΔF = (0.30 kg)(10 m/s²) = 3.0 N' },
        { stepLabel: 'Step 2 — Divide by stretch', expression: 'k = 3.0 N / 0.060 m = 50 N/m' },
      ],
      finalAnswer: '50 N/m',
    },
  },
  {
    id: 'q-id-more-12',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Balanced System Fulcrum',
    prompt:
      'A 120-g uniform meter stick balances horizontally alone at the 50.0-cm mark. Now a 60-g mass hangs at 10.0 cm and a 120-g mass hangs at 80.0 cm. At what centimeter mark must the fulcrum sit for balance?',
    acceptedAnswers: ['54', '54.0', '54 cm', '54.0 cm'],
    canonicalAnswer: '54.0 cm',
    explanation: 'Including the 120-g stick weight at 50.0 cm, x_cg = [60(10) + 120(50) + 120(80)] / (60 + 120 + 120) = 16,200 / 300 = 54.0 cm.',
    ladderSteps: {
      title: 'System Balance Point with Loaded Stick',
      given: ['m₁ = 60 g at 10.0 cm', 'M_stick = 120 g at 50.0 cm', 'm₂ = 120 g at 80.0 cm'],
      formula: 'x_p = (m₁x₁ + M x_cg + m₂x₂) / (m₁ + M + m₂)',
      steps: [
        { stepLabel: 'Step 1 — Sum mass-position moments', expression: 'Σmx = 60(10) + 120(50) + 120(80) = 16,200 g·cm' },
        { stepLabel: 'Step 2 — Sum total mass', expression: 'Σm = 60 + 120 + 120 = 300 g' },
        { stepLabel: 'Step 3 — Divide for pivot mark', expression: 'x_p = 16,200 / 300 = 54.0 cm' },
      ],
      finalAnswer: '54.0 cm',
    },
  },
  {
    id: 'q-id-more-13',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Seconds Pendulum Length',
    prompt:
      'A lab pair builds a "seconds pendulum" whose full back-and-forth cycle takes T = 2.00 s where g = 980 cm/s². Calculate the required effective length L in centimeters (1 decimal place).',
    acceptedAnswers: ['99.3', '99.3 cm', '99.29', '99.29 cm'],
    canonicalAnswer: '99.3 cm',
    explanation: 'Squaring T = 2π√(L/g) yields L = gT² / (4π²). With T = 2.00 s, T² = 4 cancels the 4: L = 980 / π² = 99.3 cm.',
    ladderSteps: {
      title: 'Pendulum Length from Target Period',
      given: ['T = 2.00 s', 'g = 980 cm/s²'],
      formula: 'L = g T² / (4π²)',
      steps: [
        { stepLabel: 'Step 1 — Substitute T and g', expression: 'L = 980 × (2.00)² / (4π²)' },
        { stepLabel: 'Step 2 — Simplify and divide', expression: 'L = 980 / π² = 980 / 9.8696 = 99.3 cm' },
      ],
      finalAnswer: '99.3 cm',
    },
  },
  {
    id: 'q-id-more-14',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'direct',
    topic: 'Unknown Liquid Density',
    prompt:
      'A solid metal block reads 250 g in air, 200 g submerged in pure water (ρ = 1.00 g/cm³), and 210 g submerged in an unknown oil. Determine the density of the oil in g/cm³ (2 decimal places).',
    acceptedAnswers: ['0.8', '0.80', '0.8 g/cm^3', '0.80 g/cm^3', '0.80 g/cm3', '0.8 g/cm3'],
    canonicalAnswer: '0.80 g/cm³',
    explanation: 'Since the same block displaces 50 cm³ of each fluid, dividing buoyant loss in oil (40 g) by loss in water (50 g) gives ρ_oil = 0.80 g/cm³.',
    ladderSteps: {
      title: 'Liquid Density via Buoyant Loss Ratio',
      given: ['W_air = 250 g', 'W_water = 200 g', 'W_oil = 210 g', 'ρ_water = 1.00 g/cm³'],
      formula: 'ρ_oil = [ (W_air − W_oil) / (W_air − W_water) ] · ρ_water',
      steps: [
        { stepLabel: 'Step 1 — Loss in oil vs. water', expression: 'ΔW_oil = 250 − 210 = 40 g ,   ΔW_water = 250 − 200 = 50 g' },
        { stepLabel: 'Step 2 — Compute ratio', expression: 'ρ_oil = (40 / 50) × 1.00 = 0.80 g/cm³' },
      ],
      finalAnswer: '0.80 g/cm³',
    },
  },

  // ================= ADDITIONAL SITUATIONAL & BALANCED MCQs =================
  {
    id: 'q-mcq-sit-17',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Nonzero Regression Intercept',
    prompt:
      'Fitting tension F versus stretch x by least squares yields slope 48.5 N/m and intercept b = +0.35 N, even though zero load should give zero stretch. What does this nonzero intercept typically indicate?',
    options: [
      'Initial preload or scale offset',
      'Complete breakdown of gravity',
      'Failure of least-squares math',
      'Negative wire mass in trials',
    ],
    correctIndex: 0, // A
    explanation:
      'A small nonzero y-intercept on a theoretical proportional plot normally indicates a zero offset in the ruler/scale or initial spring preload.',
  },
  {
    id: 'q-mcq-sit-18',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Best-Fit Line vs. Point Connecting',
    prompt:
      'A lab partner proposes drawing a zig-zag path connecting every plotted (x, y) point rather than plotting a single straight regression line. Why should the group reject this approach?',
    options: [
      'Straight lines save graph ink',
      'Zig-zags double the slope value',
      'Fitting averages random scatter',
      'Units vanish on straight plots',
    ],
    correctIndex: 2, // C
    explanation:
      'Connecting dots follows random trial noise; linear regression averages out scatter across all data pairs to reveal the true physical slope.',
  },
  {
    id: 'q-mcq-sit-19',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Vernier Caliper Jaws',
    prompt:
      'Tessa needs the inner bore diameter of a hollow brass tube using a standard Vernier caliper. Which feature of the caliper is specifically designed for that check?',
    options: [
      'The broad lower outer jaws',
      'The pointed upper inside jaws',
      'The sliding tail depth rod',
      'The top thumb locking screw',
    ],
    correctIndex: 1, // B
    explanation:
      'The upper inside jaws expand outward inside cavities to measure internal diameters, whereas lower jaws clamp outside objects and the rod checks depth.',
  },
  {
    id: 'q-mcq-sit-20',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Micrometer Over-Tightening',
    prompt:
      'Instead of stopping at the clicking friction ratchet, Rico cranks the main thimble tightly onto a soft copper wire. How does this habit corrupt his measurement?',
    options: [
      'It inflates the wire diameter',
      'It flips the thimble direction',
      'It hides the half-mm sub-marks',
      'It dents wire and reads small',
    ],
    correctIndex: 3, // D
    explanation:
      'Cranking past the ratchet threshold compresses soft specimens—producing an artificially small diameter—and risks straining the micrometer screw.',
  },
  {
    id: 'q-mcq-sit-21',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Center Pin Contact',
    prompt:
      'During a force-table trial, a student assumes equilibrium because the ring sits stationary, even though one side of the ring presses firmly against the center pin. Why is this reading invalid?',
    options: [
      'The pin supplies unknown force',
      'The ring mass exceeds the load',
      'String angles flip quadrants',
      'Pulley wheels double tension',
    ],
    correctIndex: 0, // A
    explanation:
      'When the ring presses against the center pin, the pin exerts an unmeasured contact force; true three-force equilibrium requires the ring to float centered.',
  },
  {
    id: 'q-mcq-sit-22',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Pulley Elevation Mismatch',
    prompt:
      'One pulley clamp sits 2 cm higher than the other two on a force table, tilting its string upward away from the ring. How does this misalignment affect horizontal balance?',
    options: [
      'Vertical tilt cancels mass error',
      'Gravity stops acting on weights',
      'Only cosine component pulls flat',
      'Ring tension doubles sideways',
    ],
    correctIndex: 2, // C
    explanation:
      'An angled string loses part of its tension to a vertical pull, leaving only T cos φ acting in the horizontal plane of the force table.',
  },
  {
    id: 'q-mcq-sit-23',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Ramp Exit Tilt',
    prompt:
      'The launch track in Activity 3 tilts slightly upward right at the table edge rather than leaving horizontally. Compared against t = √(2Y/g), what happens to the marble’s flight?',
    options: [
      'It drops straight down at edge',
      'It stays airborne slightly longer',
      'It loses horizontal drag midair',
      'It hits the floor much sooner',
    ],
    correctIndex: 1, // B
    explanation:
      'An upward launch angle imparts a small positive initial vertical velocity v₀ᵧ > 0, keeping the marble in the air slightly longer than horizontal fall.',
  },
  {
    id: 'q-mcq-sit-24',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'mcq',
    topic: 'Pulley Bearing Friction',
    prompt:
      'An older Atwood pulley axle has noticeable bearing friction opposing motion throughout every trial. Compared with ideal frictionless motion, what will students measure?',
    options: [
      'Larger gravity near the pulley',
      'Faster speeds at equal weights',
      'Identical slope with zero lag',
      'Lower acceleration every trial',
    ],
    correctIndex: 3, // D
    explanation:
      'Axle friction opposes the net gravitational pull (M₁ − M₂)g, reducing net driving force and yielding a smaller measured acceleration every run.',
  },
  {
    id: 'q-mcq-sit-25',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Static Breakaway vs. Kinetic Glide',
    prompt:
      'Pulling a block across a board with a spring scale, Mia watches the needle climb smoothly to 2.8 N, drop suddenly as motion starts, and steady at 1.6 N during smooth sliding. What does 2.8 N measure?',
    options: [
      'Maximum static friction force',
      'Steady kinetic friction force',
      'Average sliding drag reading',
      'Normal reaction from the board',
    ],
    correctIndex: 0, // A
    explanation:
      'The peak scale reading right before slipping begins equals the maximum static friction force f_s,max; once gliding steadily, the scale reads f_k = 1.6 N.',
  },
  {
    id: 'q-mcq-sit-26',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'mcq',
    topic: 'Rolling Kinetic Energy',
    prompt:
      'Computing marble energy at the ramp lip using only translational ½mv_B², a group still finds E_mB below E_mA even after minimizing friction. Where else did part of the potential energy go?',
    options: [
      'Thermal expansion of the rail',
      'Rotational spin of the marble',
      'Static electric charge buildup',
      'Buoyant lift from room air',
    ],
    correctIndex: 1, // B
    explanation:
      'A solid rolling sphere converts part of its lost gravitational PE into rotational kinetic energy (½Iω²), leaving less energy in translational speed v_B.',
  },
  {
    id: 'q-mcq-sit-27',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'mcq',
    topic: 'Slope vs. Single Ratio',
    prompt:
      'Tight coils give a spring slight pre-tension before weights are hung. Why is extracting k from the linear regression slope of F versus position safer than computing F/x for one trial?',
    options: [
      'Single trials invert force units',
      'Gravity varies between weights',
      'Slope removes constant zero bias',
      'Regression raises elastic limit',
    ],
    correctIndex: 2, // C
    explanation:
      'Because slope m = ΔF / Δx depends only on changes between loaded points, any constant zero offset or initial preload cancels cleanly out.',
  },
  {
    id: 'q-mcq-sit-28',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'mcq',
    topic: 'Hanger Clamp Mass Bias',
    prompt:
      'Suspending slotted weights on a meter stick with 18-g metal clamps, a student logs only the stamped slotted mass values into the torque equation. Which habit prevents this error?',
    options: [
      'Double the pivot lever arms',
      'Ignore the stick center mark',
      'Mount every clamp at 50 cm',
      'Weigh each load with its clamp',
    ],
    correctIndex: 3, // D
    explanation:
      'Each clamp hangs off-pivot alongside its slotted weights, so its 18-g mass contributes real torque and must be weighed together with the load.',
  },
  {
    id: 'q-mcq-sit-29',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Multi-Cycle Timing',
    prompt:
      'Rather than timing one single pendulum swing, Activity 9 directs students to record the total time for 20 complete cycles and divide by 20. What is the key benefit of this method?',
    options: [
      'It reduces stopwatch reaction error',
      'It keeps swing angle above thirty',
      'It prevents air drag on the string',
      'It fixes local gravity fluctuations',
    ],
    correctIndex: 0, // A
    explanation:
      'Human start-stop reaction error (~0.2 s) gets divided across all 20 cycles instead of landing entirely on a single period measurement.',
  },
  {
    id: 'q-mcq-sit-30',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Large Angle Breakdown',
    prompt:
      'Instead of keeping swings under 10°, a student releases the pendulum bob from a wide 40° angle. How does this large amplitude affect the simple-pendulum formula T = 2π√(L/g)?',
    options: [
      'Period drops below the formula',
      'Bob mass enters the equation',
      'Measured period turns out longer',
      'String length cancels out fully',
    ],
    correctIndex: 2, // C
    explanation:
      'The sin θ ≈ θ small-angle approximation breaks down at 40°, causing the actual restoring torque to weaken slightly and lengthening the period T.',
  },
  {
    id: 'q-mcq-sit-31',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'mcq',
    topic: 'Trapped Air Bubbles',
    prompt:
      'While weighing a rough metal sample submerged in water during Activity 10, several air bubbles cling underneath the specimen. How do those bubbles skew the calculated metal density?',
    options: [
      'Extra air makes density read high',
      'Extra lift makes density read low',
      'Bubbles cancel mass out completely',
      'Water density jumps above unity',
    ],
    correctIndex: 1, // B
    explanation:
      'Trapped air displaces extra water and adds upward buoyancy, inflating apparent weight loss (R₁ − R₂) and lowering ρ = R₁/(R₁ − R₂).',
  },
  {
    id: 'q-mcq-sit-32',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'mcq',
    topic: 'Beaker Bottom Contact',
    prompt:
      'While measuring submerged weight R₂ of a heavy cylinder hanging from a balance, the cylinder accidentally rests partway on the beaker floor. How does this contact skew R₂ and density ρ?',
    options: [
      'R₂ reads high and density reads low',
      'R₂ reads low and density reads high',
      'R₂ reads high and density reads high',
      'R₂ reads low and density reads low',
    ],
    correctIndex: 3, // D
    explanation:
      'Glass floor support lowers scale reading R₂, which makes the denominator (R₁ − R₂) artificially large and drives calculated density ρ too low.',
  },

  // ================= STRETCH IDENTIFICATIONS: ALL ACTIVITIES (direct) =================
  {
    id: 'q-id-stretch-1',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Random Error',
    prompt:
      'Repeating the same stopwatch measurement six times yields 2.41 s, 2.35 s, 2.44 s, 2.38 s, 2.40 s, and 2.36 s scattered around the mean with no fixed offset. Identify this category of experimental error.',
    acceptedAnswers: ['random', 'random error', 'random errors', 'accidental error'],
    canonicalAnswer: 'Random error',
    explanation:
      'Unpredictable trial-to-trial fluctuations fluctuating equally above and below the mean reflect random error rather than systematic bias.',
  },
  {
    id: 'q-id-stretch-2',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Least Squares Slope',
    prompt:
      'Four paired trials yield Σxᵢ = 10, Σyᵢ = 32, Σxᵢ² = 30, and Σxᵢyᵢ = 90. Calculate the best-fit linear slope m using the Method of Least Squares.',
    acceptedAnswers: ['2', '2.0', '2.00'],
    canonicalAnswer: '2.0',
    explanation:
      'With N = 4, Δ = 4(30) − 10² = 20 and numerator = 4(90) − (10)(32) = 40, giving slope m = 40 / 20 = 2.0.',
    ladderSteps: {
      title: 'Least Squares Slope m',
      given: ['N = 4', 'Σx = 10', 'Σy = 32', 'Σx² = 30', 'Σxy = 90'],
      formula: 'm = [ N(Σxy) − (Σx)(Σy) ] / [ N(Σx²) − (Σx)² ]',
      steps: [
        { stepLabel: 'Step 1 — Compute denominator Δ', expression: 'Δ = 4(30) − (10)² = 120 − 100 = 20' },
        { stepLabel: 'Step 2 — Compute numerator', expression: 'Num = 4(90) − (10)(32) = 360 − 320 = 40' },
        { stepLabel: 'Step 3 — Divide for slope', expression: 'm = 40 / 20 = 2.0' },
      ],
      finalAnswer: '2.0',
    },
  },
  {
    id: 'q-id-stretch-3',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'direct',
    topic: 'Least Squares Intercept',
    prompt:
      'For a four-trial least-squares line where N = 4, Σxᵢ = 10, Σyᵢ = 32, and fitted slope m = 2.0, compute the vertical intercept b.',
    acceptedAnswers: ['3', '3.0', '3.00'],
    canonicalAnswer: '3.0',
    explanation: 'Substitute into b = (Σyᵢ − m Σxᵢ) / N = (32 − 2.0 × 10) / 4 = 12 / 4 = 3.0.',
    ladderSteps: {
      title: 'Least Squares Intercept b',
      given: ['N = 4', 'Σx = 10', 'Σy = 32', 'm = 2.0'],
      formula: 'b = (Σy − m Σx) / N',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 'b = (32 − 2.0 × 10) / 4' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'b = 12 / 4 = 3.0' },
      ],
      finalAnswer: '3.0',
    },
  },
  {
    id: 'q-id-stretch-4',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Micrometer Screw Pitch',
    prompt:
      'Rotating a micrometer thimble through 4 complete turns advances the spindle edge along the sleeve by exactly 2.00 mm. What is the screw pitch of this instrument in millimeters?',
    acceptedAnswers: ['0.5', '0.50', '0.5 mm', '0.50 mm'],
    canonicalAnswer: '0.50 mm',
    explanation: 'Screw pitch is the axial distance advanced per single full revolution: 2.00 mm / 4 = 0.50 mm.',
    ladderSteps: {
      title: 'Screw Pitch from Multiple Turns',
      given: ['Total advance = 2.00 mm', 'Revolutions = 4'],
      formula: 'Pitch = Total Advance / Turns',
      steps: [
        { stepLabel: 'Step 1 — Divide distance by turns', expression: 'Pitch = 2.00 mm / 4' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'Pitch = 0.50 mm' },
      ],
      finalAnswer: '0.50 mm',
    },
  },
  {
    id: 'q-id-stretch-5',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Pipe Wall Thickness',
    prompt:
      'A Vernier caliper measures the outer diameter of a hollow metal pipe as 28.40 mm and its inner bore diameter as 21.80 mm. Compute the wall thickness on one side of the pipe in millimeters (2 decimals).',
    acceptedAnswers: ['3.3', '3.30', '3.3 mm', '3.30 mm'],
    canonicalAnswer: '3.30 mm',
    explanation: 'Subtracting inner from outer diameter spans two walls, so wall thickness t = (D_outer − D_inner) / 2 = 6.60 / 2 = 3.30 mm.',
    ladderSteps: {
      title: 'Hollow Tube Wall Thickness',
      given: ['D_outer = 28.40 mm', 'D_inner = 21.80 mm'],
      formula: 't = (D_outer − D_inner) / 2',
      steps: [
        { stepLabel: 'Step 1 — Subtract diameters', expression: '28.40 − 21.80 = 6.60 mm' },
        { stepLabel: 'Step 2 — Halve for single wall', expression: 't = 6.60 / 2 = 3.30 mm' },
      ],
      finalAnswer: '3.30 mm',
    },
  },
  {
    id: 'q-id-stretch-6',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'direct',
    topic: 'Sphere Volume',
    prompt:
      'A spherical steel ball bearing measured with a Vernier caliper has diameter D = 2.00 cm. Compute its volume in cm³ (2 decimal places).',
    acceptedAnswers: ['4.19', '4.19 cm^3', '4.19 cm3', '4.18', '4.18 cm^3'],
    canonicalAnswer: '4.19 cm³',
    explanation: 'Radius r = D/2 = 1.00 cm, so sphere volume V = (4/3)πr³ = (4/3)π(1.00)³ ≈ 4.19 cm³.',
    ladderSteps: {
      title: 'Sphere Volume from Diameter',
      given: ['D = 2.00 cm (r = 1.00 cm)'],
      formula: 'V = (4/3) π r³',
      steps: [
        { stepLabel: 'Step 1 — Substitute radius', expression: 'V = (4/3) × π × (1.00 cm)³' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'V = 4.19 cm³' },
      ],
      finalAnswer: '4.19 cm³',
    },
  },
  {
    id: 'q-id-stretch-7',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'direct',
    topic: 'Signed Force Component',
    prompt:
      'A 120-N force pulls a force-table ring at 120° counterclockwise from the +x axis. Compute its signed horizontal x-component Fₓ in Newtons.',
    acceptedAnswers: ['-60', '-60.0', '-60 N', '-60.0 N'],
    canonicalAnswer: '−60 N',
    explanation: 'Using Fₓ = F cos θ gives 120 cos 120° = 120(−0.50) = −60 N (pointing toward −x in Quadrant II).',
    ladderSteps: {
      title: 'Horizontal Force Component in Q-II',
      given: ['F = 120 N', 'θ = 120°'],
      formula: 'Fₓ = F cos θ',
      steps: [
        { stepLabel: 'Step 1 — Substitute magnitude and angle', expression: 'Fₓ = (120 N) cos 120°' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'Fₓ = 120 × (−0.50) = −60 N' },
      ],
      finalAnswer: '−60 N',
    },
  },
  {
    id: 'q-id-stretch-8',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'direct',
    topic: 'Two-Force Analytical Sum',
    prompt:
      'Two concurrent pulls act on a ring: F₁ = 100 N at 0° and F₂ = 60 N at 60°. Compute the exact magnitude of their resultant force in Newtons.',
    acceptedAnswers: ['140', '140.0', '140 N', '140.0 N'],
    canonicalAnswer: '140 N',
    explanation: 'Applying the Law of Cosines for vector addition: R = √(100² + 60² + 2·100·60 cos 60°) = √(10,000 + 3,600 + 6,000) = √19,600 = 140 N.',
    ladderSteps: {
      title: 'Resultant via Law of Cosines',
      given: ['F₁ = 100 N at 0°', 'F₂ = 60 N at 60° (Δθ = 60°)'],
      formula: 'R = √(F₁² + F₂² + 2 F₁ F₂ cos Δθ)',
      steps: [
        { stepLabel: 'Step 1 — Compute squares and dot term', expression: '100² + 60² + 2(100)(60)(0.5) = 10,000 + 3,600 + 6,000' },
        { stepLabel: 'Step 2 — Take square root', expression: 'R = √19,600 = 140 N' },
      ],
      finalAnswer: '140 N',
    },
  },
  {
    id: 'q-id-stretch-9',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'direct',
    topic: 'Equal Orthogonal Balancing Angle',
    prompt:
      'Two identical 100-N strings pull at 0° and 90° on a force table. At what standard counterclockwise angle (0°–360°) must a third string pull to balance the ring?',
    acceptedAnswers: ['225', '225°', '225 deg'],
    canonicalAnswer: '225°',
    explanation: 'Equal pulls at 0° and 90° combine into a resultant along 45°; the opposite balancing force lies 180° away at 225°.',
    ladderSteps: {
      title: 'Equilibrant Angle for Orthogonal Pulls',
      given: ['F₁ = 100 N at 0°', 'F₂ = 100 N at 90°'],
      formula: 'θ_R = tan⁻¹(F₂ / F₁) ;   θ_E = θ_R + 180°',
      steps: [
        { stepLabel: 'Step 1 — Resultant angle', expression: 'θ_R = tan⁻¹(100 / 100) = 45°' },
        { stepLabel: 'Step 2 — Reverse by 180°', expression: 'θ_E = 45° + 180° = 225°' },
      ],
      finalAnswer: '225°',
    },
  },
  {
    id: 'q-id-stretch-10',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'direct',
    topic: 'Projectile Horizontal Range',
    prompt:
      'A steel marble leaves a horizontal bench 1.25 m above the floor (use g = 10 m/s²) at v₀ = 3.20 m/s. How far horizontally (in meters, 2 decimals) from the bench edge does it strike the floor?',
    acceptedAnswers: ['1.6', '1.60', '1.6 m', '1.60 m'],
    canonicalAnswer: '1.60 m',
    explanation: 'Fall time is t = √(2Y/g) = √(2.50/10) = 0.50 s, giving range X = v₀ t = 3.20 × 0.50 = 1.60 m.',
    ladderSteps: {
      title: 'Horizontal Landing Range',
      given: ['Y = 1.25 m', 'v₀ = 3.20 m/s', 'g = 10 m/s²'],
      formula: 't = √(2Y / g) ;   X = v₀ · t',
      steps: [
        { stepLabel: 'Step 1 — Compute fall time', expression: 't = √(2 × 1.25 / 10) = √0.25 = 0.50 s' },
        { stepLabel: 'Step 2 — Multiply by launch speed', expression: 'X = (3.20 m/s)(0.50 s) = 1.60 m' },
      ],
      finalAnswer: '1.60 m',
    },
  },
  {
    id: 'q-id-stretch-11',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'direct',
    topic: 'Drop Height from Time',
    prompt:
      'Timing a ball released from rest shows it hits the floor pad after t = 0.60 s of free fall (use g = 9.8 m/s²). Compute the vertical drop height Y in meters (3 decimals).',
    acceptedAnswers: ['1.764', '1.76', '1.764 m', '1.76 m'],
    canonicalAnswer: '1.764 m',
    explanation: 'Using Y = ½gt² with g = 9.8 m/s² and t = 0.60 s yields 0.5 × 9.8 × 0.36 = 1.764 m.',
    ladderSteps: {
      title: 'Free-Fall Height from Time',
      given: ['t = 0.60 s', 'g = 9.8 m/s²'],
      formula: 'Y = ½ g t²',
      steps: [
        { stepLabel: 'Step 1 — Substitute values', expression: 'Y = 0.5 × 9.8 × (0.60)²' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'Y = 4.9 × 0.36 = 1.764 m' },
      ],
      finalAnswer: '1.764 m',
    },
  },
  {
    id: 'q-id-stretch-12',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'direct',
    topic: 'Projectile Impact Angle',
    prompt:
      'A horizontally launched marble strikes the floor with vₓ = 3.00 m/s and downward vertical velocity vᵧ = −4.00 m/s. Compute the magnitude of its impact angle below the horizontal in degrees (1 decimal).',
    acceptedAnswers: ['53.1', '53.13', '53.1°', '53.1 deg'],
    canonicalAnswer: '53.1°',
    explanation: 'The angle below horizontal satisfies tan φ = |vᵧ| / vₓ = 4.00 / 3.00, giving φ = tan⁻¹(4/3) = 53.1°.',
    ladderSteps: {
      title: 'Impact Angle Below Horizontal',
      given: ['vₓ = 3.00 m/s', '|vᵧ| = 4.00 m/s'],
      formula: 'φ = tan⁻¹(|vᵧ| / vₓ)',
      steps: [
        { stepLabel: 'Step 1 — Velocity ratio', expression: '|vᵧ| / vₓ = 4.00 / 3.00 = 1.3333' },
        { stepLabel: 'Step 2 — Inverse tangent', expression: 'φ = tan⁻¹(1.3333) = 53.1°' },
      ],
      finalAnswer: '53.1°',
    },
  },
  {
    id: 'q-id-stretch-13',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood Cord Tension',
    prompt:
      'In a frictionless, negligible-pulley Atwood setup (g = 9.8 m/s²) with M₁ = 300 g and M₂ = 200 g, the system accelerates at a = 1.96 m/s². Calculate the cord tension T in Newtons (2 decimals).',
    acceptedAnswers: ['2.35', '2.352', '2.35 N', '2.352 N'],
    canonicalAnswer: '2.35 N',
    explanation: 'For the lighter rising mass M₂ = 0.200 kg, T = M₂(g + a) = 0.200(9.8 + 1.96) = 2.35 N (matching M₁(g − a) = 2.35 N).',
    ladderSteps: {
      title: 'Atwood Cord Tension',
      given: ['M₁ = 0.300 kg', 'M₂ = 0.200 kg', 'a = 1.96 m/s²', 'g = 9.8 m/s²'],
      formula: 'T = M₂(g + a) = M₁(g − a)',
      steps: [
        { stepLabel: 'Step 1 — Sum upward acceleration on M₂', expression: 'g + a = 9.8 + 1.96 = 11.76 m/s²' },
        { stepLabel: 'Step 2 — Multiply by M₂ in kg', expression: 'T = (0.200 kg)(11.76 m/s²) = 2.35 N' },
      ],
      finalAnswer: '2.35 N',
    },
  },
  {
    id: 'q-id-stretch-14',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood Fall Distance',
    prompt:
      'Released from rest, an Atwood mass descends with constant acceleration a = 0.50 m/s² for T = 2.40 s before hitting the floor cushion. Compute its vertical drop distance Δy in meters (2 decimals).',
    acceptedAnswers: ['1.44', '1.44 m'],
    canonicalAnswer: '1.44 m',
    explanation: 'Since initial velocity is zero, Δy = ½aT² = 0.5(0.50)(2.40)² = 0.25 × 5.76 = 1.44 m.',
    ladderSteps: {
      title: 'Atwood Drop Distance',
      given: ['a = 0.50 m/s²', 'T = 2.40 s', 'v₀ = 0'],
      formula: 'Δy = ½ a T²',
      steps: [
        { stepLabel: 'Step 1 — Square time', expression: '(2.40 s)² = 5.76 s²' },
        { stepLabel: 'Step 2 — Evaluate displacement', expression: 'Δy = 0.5 × 0.50 × 5.76 = 1.44 m' },
      ],
      finalAnswer: '1.44 m',
    },
  },
  {
    id: 'q-id-stretch-15',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'direct',
    topic: 'Atwood Gravity Percent Error',
    prompt:
      'Plotting Atwood acceleration a against mass ratio x yields a least-squares slope of 9.52 m/s². Against standard g = 9.80 m/s², calculate the percentage error (in %, 2 decimals).',
    acceptedAnswers: ['2.86', '2.86%', '2.86 %', '2.9', '2.9%'],
    canonicalAnswer: '2.86%',
    explanation: 'Compare experimental slope 9.52 to 9.80: |9.52 − 9.80| / 9.80 × 100% = 0.28 / 9.80 × 100% = 2.86%.',
    ladderSteps: {
      title: 'Atwood Slope Percentage Error',
      given: ['Experimental g = 9.52 m/s²', 'Standard g = 9.80 m/s²'],
      formula: '% Error = (|g_exp − g_std| / g_std) × 100%',
      steps: [
        { stepLabel: 'Step 1 — Deviation magnitude', expression: '|9.52 − 9.80| = 0.28 m/s²' },
        { stepLabel: 'Step 2 — Divide and convert to %', expression: '(0.28 / 9.80) × 100% = 2.86%' },
      ],
      finalAnswer: '2.86%',
    },
  },
  {
    id: 'q-id-stretch-16',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Steady Kinetic Pull',
    prompt:
      'A 6.00-N wooden block glides at constant velocity across a horizontal track where μ_k = 0.35. What horizontal pulling force (in N, 2 decimals) maintains this steady glide?',
    acceptedAnswers: ['2.1', '2.10', '2.1 N', '2.10 N'],
    canonicalAnswer: '2.10 N',
    explanation: 'At constant speed on a level board, η = W = 6.00 N and pull equals kinetic friction: F_k = μ_k W = 0.35 × 6.00 = 2.10 N.',
    ladderSteps: {
      title: 'Horizontal Pull at Constant Speed',
      given: ['W = η = 6.00 N', 'μ_k = 0.35'],
      formula: 'F_k = μ_k · η',
      steps: [
        { stepLabel: 'Step 1 — Multiply coefficient by normal force', expression: 'F_k = 0.35 × 6.00 N' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'F_k = 2.10 N' },
      ],
      finalAnswer: '2.10 N',
    },
  },
  {
    id: 'q-id-stretch-17',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Weight from Static Threshold',
    prompt:
      'On a horizontal plank with static friction coefficient μ_s = 0.60, a weighted sled begins sliding just as the horizontal scale hits 4.80 N. Determine the total weight of the sled in Newtons.',
    acceptedAnswers: ['8', '8.0', '8.00', '8 N', '8.0 N', '8.00 N'],
    canonicalAnswer: '8.00 N',
    explanation: 'Because f_s,max = μ_s W on a level surface, dividing 4.80 N by μ_s = 0.60 gives W = 8.00 N.',
    ladderSteps: {
      title: 'Block Weight from Impending Slip Pull',
      given: ['f_s,max = 4.80 N', 'μ_s = 0.60'],
      formula: 'W = f_s,max / μ_s',
      steps: [
        { stepLabel: 'Step 1 — Divide friction force by μ_s', expression: 'W = 4.80 N / 0.60' },
        { stepLabel: 'Step 2 — Evaluate', expression: 'W = 8.00 N' },
      ],
      finalAnswer: '8.00 N',
    },
  },
  {
    id: 'q-id-stretch-18',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'direct',
    topic: 'Net Downhill Force',
    prompt:
      'A 10.0-N block slides freely down a 30° incline (sin 30° = 0.500, cos 30° = 0.866) where μ_k = 0.20. Compute the net force accelerating it down along the slope in Newtons (2 decimals).',
    acceptedAnswers: ['3.27', '3.27 N', '3.268'],
    canonicalAnswer: '3.27 N',
    explanation: 'Downhill gravity is W sin 30° = 5.00 N, while opposing kinetic friction is μ_k W cos 30° = 0.20(8.66) = 1.732 N; F_net = 5.00 − 1.732 = 3.27 N.',
    ladderSteps: {
      title: 'Net Downhill Force with Kinetic Friction',
      given: ['W = 10.0 N', 'θ = 30°', 'μ_k = 0.20'],
      formula: 'F_net = W sin θ − μ_k W cos θ',
      steps: [
        { stepLabel: 'Step 1 — Downhill weight component', expression: 'W sin 30° = 10.0 × 0.500 = 5.00 N' },
        { stepLabel: 'Step 2 — Opposing kinetic friction', expression: 'f_k = 0.20 × (10.0 × 0.866) = 1.732 N' },
        { stepLabel: 'Step 3 — Net force', expression: 'F_net = 5.00 − 1.732 = 3.27 N' },
      ],
      finalAnswer: '3.27 N',
    },
  },
  {
    id: 'q-id-stretch-19',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'direct',
    topic: 'Frictionless Ramp Speed',
    prompt:
      'A 20.0-g sphere starts from rest at Y_A = 1.45 m and slides down an ideal frictionless track to a horizontal lip at Y_B = 1.00 m (use g = 10 m/s², neglect spin). Calculate its theoretical speed at the lip in m/s.',
    acceptedAnswers: ['3', '3.0', '3.00', '3 m/s', '3.0 m/s'],
    canonicalAnswer: '3.0 m/s',
    explanation: 'Equating m g (Y_A − Y_B) = ½ m v_B² cancels mass, giving v_B = √[2 g (Y_A − Y_B)] = √[2(10)(0.45)] = 3.0 m/s.',
    ladderSteps: {
      title: 'Theoretical Speed from Energy Conservation',
      given: ['Y_A = 1.45 m', 'Y_B = 1.00 m', 'g = 10 m/s²'],
      formula: 'v_B = √[ 2 g (Y_A − Y_B) ]',
      steps: [
        { stepLabel: 'Step 1 — Vertical drop', expression: 'ΔY = 1.45 − 1.00 = 0.45 m' },
        { stepLabel: 'Step 2 — Evaluate speed', expression: 'v_B = √(2 × 10 × 0.45) = √9.0 = 3.0 m/s' },
      ],
      finalAnswer: '3.0 m/s',
    },
  },
  {
    id: 'q-id-stretch-20',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'direct',
    topic: 'Impact Kinetic Energy',
    prompt:
      'In Activity 6, a 10.0-g marble launches off a bench edge at Y_B = 0.80 m with speed v_B = 2.00 m/s and hits the floor (Y_C = 0 m) with negligible air drag (g = 9.8 m/s²). Compute its kinetic energy just before floor impact in Joules (4 decimals).',
    acceptedAnswers: ['0.0984', '0.0984 J', '0.0984 j'],
    canonicalAnswer: '0.0984 J',
    explanation: 'Because mechanical energy is conserved from B to C and Y_C = 0, KE_C equals E_mB = (0.010)(9.8)(0.80) + ½(0.010)(2.00)² = 0.0784 + 0.0200 = 0.0984 J.',
    ladderSteps: {
      title: 'Impact Kinetic Energy via Conservation B → C',
      given: ['m = 0.010 kg', 'Y_B = 0.80 m', 'v_B = 2.00 m/s', 'Y_C = 0'],
      formula: 'KE_C = E_mB = m g Y_B + ½ m v_B²',
      steps: [
        { stepLabel: 'Step 1 — Potential energy at edge B', expression: 'PE_B = (0.010)(9.8)(0.80) = 0.0784 J' },
        { stepLabel: 'Step 2 — Kinetic energy at edge B', expression: 'KE_B = 0.5(0.010)(2.00)² = 0.0200 J' },
        { stepLabel: 'Step 3 — Total energy equals KE_C', expression: 'KE_C = 0.0784 + 0.0200 = 0.0984 J' },
      ],
      finalAnswer: '0.0984 J',
    },
  },
  {
    id: 'q-id-stretch-21',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'direct',
    topic: 'Percent Energy Dissipated',
    prompt:
      'A marble starts at the top of a curved track with mechanical energy E_mA = 0.0800 J and leaves the track edge with E_mB = 0.0680 J. What percentage of its initial energy was dissipated along the track?',
    acceptedAnswers: ['15', '15.0', '15%', '15.0%', '15 %'],
    canonicalAnswer: '15.0%',
    explanation: 'Energy loss is 0.0800 − 0.0680 = 0.0120 J; dividing by initial E_mA = 0.0800 J yields 0.15, or 15.0%.',
    ladderSteps: {
      title: 'Percentage Energy Loss Along Ramp',
      given: ['E_mA = 0.0800 J', 'E_mB = 0.0680 J'],
      formula: '% Loss = [ (E_mA − E_mB) / E_mA ] × 100%',
      steps: [
        { stepLabel: 'Step 1 — Mechanical energy lost', expression: 'ΔE = 0.0800 − 0.0680 = 0.0120 J' },
        { stepLabel: 'Step 2 — Divide by E_mA', expression: '(0.0120 / 0.0800) × 100% = 15.0%' },
      ],
      finalAnswer: '15.0%',
    },
  },
  {
    id: 'q-id-stretch-22',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'direct',
    topic: 'Equilibrium Pointer Mark',
    prompt:
      'Fitting ruler pointer readings p (in cm) against hung load F (in N) for a vertical spring yields p = 12.0 + 0.80 F. What ruler mark (in cm) represents the spring’s unloaded reference position?',
    acceptedAnswers: ['12', '12.0', '12 cm', '12.0 cm'],
    canonicalAnswer: '12.0 cm',
    explanation: 'Setting applied load F = 0 N in the linear equation p = 12.0 + 0.80(0) yields the unloaded intercept p₀ = 12.0 cm.',
  },
  {
    id: 'q-id-stretch-23',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'direct',
    topic: 'Elongation from Fitted Slope',
    prompt:
      'A linear F-versus-x plot gives spring constant k = 84.0 N/m. Within the elastic range, how many centimeters does the spring stretch under a 4.20-N load?',
    acceptedAnswers: ['5', '5.0', '5 cm', '5.0 cm'],
    canonicalAnswer: '5.0 cm',
    explanation: 'Using x = F / k gives 4.20 / 84.0 = 0.050 m, which converts to 5.0 cm.',
    ladderSteps: {
      title: 'Spring Stretch in Centimeters',
      given: ['F = 4.20 N', 'k = 84.0 N/m'],
      formula: 'x = F / k',
      steps: [
        { stepLabel: 'Step 1 — Compute stretch in meters', expression: 'x = 4.20 / 84.0 = 0.050 m' },
        { stepLabel: 'Step 2 — Convert to cm', expression: 'x = 0.050 × 100 = 5.0 cm' },
      ],
      finalAnswer: '5.0 cm',
    },
  },
  {
    id: 'q-id-stretch-24',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Symmetric Fulcrum Balance',
    prompt:
      'A uniform meter stick is pivoted at its 50.0-cm midpoint. A 150-g mass hangs at 22.0 cm and a 210-g mass hangs to the right of the pivot. At what centimeter mark must the 210-g mass hang for horizontal balance?',
    acceptedAnswers: ['70', '70.0', '70 cm', '70.0 cm'],
    canonicalAnswer: '70.0 cm',
    explanation: 'Left torque is 150(50.0 − 22.0) = 4,200 g·cm; right lever arm is 4,200 / 210 = 20.0 cm past 50.0 cm, landing at 70.0 cm.',
    ladderSteps: {
      title: 'Right Mass Position on Centered Stick',
      given: ['Pivot = 50.0 cm', 'm₁ = 150 g at 22.0 cm', 'm₂ = 210 g'],
      formula: 'm₁(50.0 − x₁) = m₂(x₂ − 50.0)',
      steps: [
        { stepLabel: 'Step 1 — Counterclockwise torque', expression: '150 × (50.0 − 22.0) = 150 × 28.0 = 4,200' },
        { stepLabel: 'Step 2 — Right lever arm', expression: 'r₂ = 4,200 / 210 = 20.0 cm' },
        { stepLabel: 'Step 3 — Stick mark', expression: 'x₂ = 50.0 + 20.0 = 70.0 cm' },
      ],
      finalAnswer: '70.0 cm',
    },
  },
  {
    id: 'q-id-stretch-25',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Multi-Weight Torque Balance',
    prompt:
      'A uniform meter stick pivoted at 50.0 cm carries 100 g at 10.0 cm and another 100 g at 30.0 cm. At what centimeter mark must a single 200-g mass hang to restore horizontal balance?',
    acceptedAnswers: ['80', '80.0', '80 cm', '80.0 cm'],
    canonicalAnswer: '80.0 cm',
    explanation: 'Total left torque is 100(40.0) + 100(20.0) = 6,000 g·cm; dividing by 200 g gives a 30.0-cm right lever arm, so x = 50.0 + 30.0 = 80.0 cm.',
    ladderSteps: {
      title: 'Single Counterweight for Two Left Loads',
      given: ['Pivot = 50.0 cm', '100 g at 10.0 cm (r = 40 cm)', '100 g at 30.0 cm (r = 20 cm)', 'm₃ = 200 g'],
      formula: 'Στ_CCW = m₃(x₃ − 50.0)',
      steps: [
        { stepLabel: 'Step 1 — Sum left torques', expression: 'τ_CCW = 100(40.0) + 100(20.0) = 6,000 g·cm' },
        { stepLabel: 'Step 2 — Right lever arm', expression: 'r₃ = 6,000 / 200 = 30.0 cm' },
        { stepLabel: 'Step 3 — Stick reading', expression: 'x₃ = 50.0 + 30.0 = 80.0 cm' },
      ],
      finalAnswer: '80.0 cm',
    },
  },
  {
    id: 'q-id-stretch-26',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'direct',
    topic: 'Fulcrum Normal Support',
    prompt:
      'A 110-g meter stick carrying a 150-g mass at 20 cm and a 140-g mass at 80 cm rests horizontally in static equilibrium on a knife-edge fulcrum (use g = 10 m/s²). Compute the upward force exerted by the knife-edge in Newtons.',
    acceptedAnswers: ['4', '4.0', '4.00', '4 N', '4.0 N', '4.00 N'],
    canonicalAnswer: '4.00 N',
    explanation: 'By the first condition of equilibrium (ΣF_y = 0), upward pivot force equals total downward weight: (0.110 + 0.150 + 0.140) kg × 10 m/s² = 4.00 N.',
    ladderSteps: {
      title: 'Fulcrum Support via First Equilibrium Condition',
      given: ['M_stick = 110 g', 'm₁ = 150 g', 'm₂ = 140 g', 'g = 10 m/s²'],
      formula: 'F_pivot = (M_stick + m₁ + m₂) · g',
      steps: [
        { stepLabel: 'Step 1 — Sum all masses in kg', expression: 'm_total = (110 + 150 + 140) g = 400 g = 0.400 kg' },
        { stepLabel: 'Step 2 — Convert to weight', expression: 'F_pivot = (0.400 kg)(10 m/s²) = 4.00 N' },
      ],
      finalAnswer: '4.00 N',
    },
  },
  {
    id: 'q-id-stretch-27',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Multi-Cycle Duration',
    prompt:
      'A simple pendulum with effective length L = 1.00 m oscillates with period T = 2.01 s. How many seconds will it take to complete 25 full cycles?',
    acceptedAnswers: ['50.25', '50.3', '50.25 s', '50.3 s'],
    canonicalAnswer: '50.25 s',
    explanation: 'Total elapsed time equals number of cycles multiplied by single period: 25 × 2.01 s = 50.25 s.',
    ladderSteps: {
      title: 'Elapsed Time for 25 Oscillations',
      given: ['N = 25 cycles', 'T = 2.01 s'],
      formula: 't_total = N × T',
      steps: [
        { stepLabel: 'Step 1 — Multiply cycles by period', expression: 't_total = 25 × 2.01 s = 50.25 s' },
      ],
      finalAnswer: '50.25 s',
    },
  },
  {
    id: 'q-id-stretch-28',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Length Scaling Ratio',
    prompt:
      'Pendulum A swings with period T_A = 1.20 s. If Pendulum B is constructed four times longer than Pendulum A at the same location, calculate Pendulum B’s period in seconds.',
    acceptedAnswers: ['2.4', '2.40', '2.4 s', '2.40 s'],
    canonicalAnswer: '2.40 s',
    explanation: 'Because T = 2π√(L/g) scales with √L, quadrupling L multiplies period by √4 = 2: T_B = 2 × 1.20 = 2.40 s.',
    ladderSteps: {
      title: 'Pendulum Period Scaling with Length',
      given: ['T_A = 1.20 s', 'L_B = 4 L_A'],
      formula: 'T_B / T_A = √(L_B / L_A)',
      steps: [
        { stepLabel: 'Step 1 — Take square root of length ratio', expression: '√4 = 2.0' },
        { stepLabel: 'Step 2 — Multiply original period', expression: 'T_B = 2.0 × 1.20 s = 2.40 s' },
      ],
      finalAnswer: '2.40 s',
    },
  },
  {
    id: 'q-id-stretch-29',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'direct',
    topic: 'Oscillation Frequency',
    prompt:
      'A lab student counts 40 complete pendulum swings over a total stopwatch interval of 50.0 s. Calculate the oscillation frequency in Hertz (Hz, 2 decimals).',
    acceptedAnswers: ['0.8', '0.80', '0.8 Hz', '0.80 Hz', '0.8 hz', '0.80 hz'],
    canonicalAnswer: '0.80 Hz',
    explanation: 'Frequency is cycles per second: f = N / t = 40 / 50.0 s = 0.80 Hz.',
    ladderSteps: {
      title: 'Pendulum Frequency from Cycle Count',
      given: ['N = 40 cycles', 't = 50.0 s'],
      formula: 'f = N / t',
      steps: [
        { stepLabel: 'Step 1 — Divide cycles by seconds', expression: 'f = 40 / 50.0 s = 0.80 Hz' },
      ],
      finalAnswer: '0.80 Hz',
    },
  },
  {
    id: 'q-id-stretch-30',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'direct',
    topic: 'Displaced Specimen Volume',
    prompt:
      'An irregular mineral sample reads 312 g in air and 192 g when completely submerged in pure water (ρ = 1.00 g/cm³). What is the volume of the mineral sample in cm³?',
    acceptedAnswers: ['120', '120.0', '120 cm^3', '120 cm3'],
    canonicalAnswer: '120 cm³',
    explanation: 'By Archimedes’ principle, apparent mass loss (312 − 192 = 120 g) equals the mass of displaced water; dividing by 1.00 g/cm³ gives 120 cm³.',
    ladderSteps: {
      title: 'Specimen Volume via Buoyancy',
      given: ['R₁ = 312 g', 'R₂ = 192 g', 'ρ_water = 1.00 g/cm³'],
      formula: 'V = (R₁ − R₂) / ρ_water',
      steps: [
        { stepLabel: 'Step 1 — Mass of displaced water', expression: 'R₁ − R₂ = 312 − 192 = 120 g' },
        { stepLabel: 'Step 2 — Convert to volume', expression: 'V = 120 / 1.00 = 120 cm³' },
      ],
      finalAnswer: '120 cm³',
    },
  },
  {
    id: 'q-id-stretch-31',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'direct',
    topic: 'Submerged Reading in Brine',
    prompt:
      'A 400-g metal block has density 8.00 g/cm³ (volume = 50.0 cm³). What reading in grams will a balance display when the block hangs fully submerged in brine of density 1.20 g/cm³?',
    acceptedAnswers: ['340', '340.0', '340 g', '340.0 g'],
    canonicalAnswer: '340 g',
    explanation: 'Displaced brine mass is V · ρ_brine = 50.0 × 1.20 = 60.0 g, reducing the balance reading to 400 − 60 = 340 g.',
    ladderSteps: {
      title: 'Apparent Submerged Weight in Dense Brine',
      given: ['R₁ = 400 g', 'V = 50.0 cm³', 'ρ_brine = 1.20 g/cm³'],
      formula: 'R₂ = R₁ − (V · ρ_brine)',
      steps: [
        { stepLabel: 'Step 1 — Mass of displaced brine', expression: 'm_disp = 50.0 × 1.20 = 60.0 g' },
        { stepLabel: 'Step 2 — Subtract from air reading', expression: 'R₂ = 400 − 60.0 = 340 g' },
      ],
      finalAnswer: '340 g',
    },
  },
  {
    id: 'q-id-stretch-32',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'direct',
    topic: 'Specific Gravity Computation',
    prompt:
      'An alloy cylinder displaces 25.0 cm³ of pure water (ρ = 1.00 g/cm³) and reads 212.5 g in air. Compute its dimensionless relative density (specific gravity, 2 decimals).',
    acceptedAnswers: ['8.5', '8.50'],
    canonicalAnswer: '8.50',
    explanation: 'Alloy density is 212.5 g / 25.0 cm³ = 8.50 g/cm³; dividing by water density 1.00 g/cm³ yields dimensionless specific gravity 8.50.',
    ladderSteps: {
      title: 'Relative Density from Displaced Volume',
      given: ['m = 212.5 g', 'V = 25.0 cm³', 'ρ_water = 1.00 g/cm³'],
      formula: 'RD = (m / V) / ρ_water',
      steps: [
        { stepLabel: 'Step 1 — Solid density', expression: 'ρ_solid = 212.5 / 25.0 = 8.50 g/cm³' },
        { stepLabel: 'Step 2 — Divide by water density', expression: 'RD = 8.50 / 1.00 = 8.50' },
      ],
      finalAnswer: '8.50',
    },
  },

  // ================= STRETCH SITUATIONAL & BALANCED MCQs =================
  {
    id: 'q-mcq-sit-33',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Swapped Regression Axes',
    prompt:
      'A student accidentally plots spring elongation x (y-axis) against applied load F (x-axis) instead of F versus x, obtaining least-squares slope m = 0.0125 m/N. How should she recover spring constant k?',
    options: [
      'Take the reciprocal one over m',
      'Multiply the slope by gravity',
      'Read the negative y-intercept',
      'Square the regression slope',
    ],
    correctIndex: 0, // A
    explanation:
      'Because k = ΔF / Δx while her swapped plot yielded Δx / ΔF = 1/k, taking the reciprocal 1 / 0.0125 gives k = 80 N/m.',
  },
  {
    id: 'q-mcq-sit-34',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Percentage Difference Choice',
    prompt:
      'Two lab groups measure an unmarked metal alloy density using different methods, getting 8.32 g/cm³ and 8.56 g/cm³ with no handbook standard available. Which metric belongs in their comparison?',
    options: [
      'Mean square slope uncertainty',
      'Percentage difference formula',
      'Residual variance over N minus 2',
      'Absolute zero-offset correction',
    ],
    correctIndex: 1, // B
    explanation:
      'When neither reading is a certified reference value, percentage difference compares |A − B| against their average (A + B)/2.',
  },
  {
    id: 'q-mcq-sit-35',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    type: 'mcq',
    topic: 'Data Typo on Regression',
    prompt:
      'Entering five data pairs into least squares, a student types the final y-value 10 times too large by dropping a decimal point. How does that single typo affect the linear fit?',
    options: [
      'Only the y-intercept shifts down',
      'All x-values automatically rescale',
      'Slope and residuals jump steeply',
      'Denominator delta becomes negative',
    ],
    correctIndex: 2, // C
    explanation:
      'An extreme vertical outlier pulls Σxᵢyᵢ sharply upward, distorting both the fitted slope m and residual sum Σ(mxᵢ + b − yᵢ)² (while Δ depends only on x).',
  },
  {
    id: 'q-mcq-sit-36',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Parallax Reading Bias',
    prompt:
      'Reading a thick meter stick from an angled side perspective instead of looking straight down, a student consistently records values 1.5 mm below the mark. What error source causes this shift?',
    options: [
      'Thermal expansion of metal',
      'Incorrect screw pitch count',
      'Worn thimble friction stop',
      'Observer parallax alignment',
    ],
    correctIndex: 3, // D
    explanation:
      'Viewing a graduated scale at an oblique angle shifts the apparent mark position against the object edge—known as parallax error.',
  },
  {
    id: 'q-mcq-sit-37',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Negative Zero Error',
    prompt:
      'When its jaws meet cleanly, a Vernier caliper’s vernier zero mark stops slightly to the LEFT of the main-scale zero (a negative zero error of −0.05 mm). How should every specimen reading be corrected?',
    options: [
      'Subtract 0.05 mm from readings',
      'Add 0.05 mm to each reading',
      'Divide each reading by 0.05',
      'Ignore marks past 10 millimeters',
    ],
    correctIndex: 1, // B
    explanation:
      'A negative zero error (−0.05 mm) causes every raw reading to sit 0.05 mm too low, so subtracting (−0.05 mm) adds +0.05 mm.',
  },
  {
    id: 'q-mcq-sit-38',
    activityId: 1,
    lessonId: 'lesson-1-length',
    type: 'mcq',
    topic: 'Caliper Depth Measurement',
    prompt:
      'A lab pair must measure how deep a narrow blind hole is drilled into an aluminum cylinder using a standard Vernier caliper. Which part of the tool performs this measurement?',
    options: [
      'Upper pointed inside jaws',
      'Lower beveled outside jaws',
      'Rear sliding depth blade',
      'Side vernier thumb roller',
    ],
    correctIndex: 2, // C
    explanation:
      'Opening the jaws extends the thin sliding depth blade from the tail end of the main bar straight down into cavities and blind holes.',
  },
  {
    id: 'q-mcq-sit-39',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Resultant Magnitude Bounds',
    prompt:
      'Two students attach 120-N and 50-N loads to a force-table ring. Regardless of the angle separating the two strings, what range bounds the resultant magnitude?',
    options: [
      'Between 50 N and 120 N only',
      'Strictly equal to 130 N always',
      'Zero up to 170 N maximum',
      'Between 70 N and 170 N total',
    ],
    correctIndex: 3, // D
    explanation:
      'Vector sum magnitude is bounded between |A − B| = 120 − 50 = 70 N (at 180° opposite) and A + B = 120 + 50 = 170 N (at 0° aligned).',
  },
  {
    id: 'q-mcq-sit-40',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Graphical Polygon Scale',
    prompt:
      'Drawing a vector polygon on millimeter paper for ~150-N forces, Ana selects 1 cm = 10 N instead of a tiny 1 cm = 50 N scale. Why does her larger diagram yield closer agreement with components?',
    options: [
      'Ruler errors shrink proportionally',
      'Protractor angles double cleanly',
      'Vector components become equal',
      'Equilibrant vectors turn zero',
    ],
    correctIndex: 0, // A
    explanation:
      'A 15-cm arrow measured to ±0.05 cm has far smaller relative percentage uncertainty than a cramped 3-cm arrow drawn with the same ruler.',
  },
  {
    id: 'q-mcq-sit-41',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    type: 'mcq',
    topic: 'Quadrant IV Angle Correction',
    prompt:
      'Component summation yields ΣFₓ = +80.0 N and ΣFᵧ = −60.0 N, and a calculator displays tan⁻¹(−60/80) = −36.9°. How is this properly stated in standard 0°–360° notation?',
    options: [
      '143.1 degrees in Quadrant II',
      '216.9 degrees in Quadrant III',
      '323.1 degrees in Quadrant IV',
      '36.9 degrees in Quadrant I',
    ],
    correctIndex: 2, // C
    explanation:
      'Positive Fₓ and negative Fᵧ place the resultant in Quadrant IV, so adding 360° gives 360° − 36.9° = 323.1°.',
  },
  {
    id: 'q-mcq-sit-42',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Height Quadrupling Effect',
    prompt:
      'A steel marble rolls at fixed horizontal exit speed v₀ off a bench, then the drop is repeated from an elevated shelf four times higher (4Y). How does the horizontal range X change?',
    options: [
      'It increases by four times',
      'It drops to half original',
      'It remains strictly unchanged',
      'It doubles compared to bench',
    ],
    correctIndex: 3, // D
    explanation:
      'Because fall time t = √(2Y/g) scales as √Y, quadrupling drop height doubles t and therefore doubles horizontal range X = v₀ t.',
  },
  {
    id: 'q-mcq-sit-43',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Shifted Floor Carbon Sheet',
    prompt:
      'After a marble marks the carbon paper on the floor in Activity 3, a partner accidentally nudges the paper 4 cm closer to the bench before measuring X. How does their calculated launch speed v₀ err?',
    options: [
      'Calculated speed reads too low',
      'Calculated speed reads too high',
      'Calculated fall time turns zero',
      'Vertical gravity drops by half',
    ],
    correctIndex: 0, // A
    explanation:
      'Because v₀ = X / t and t depends only on height Y, under-measuring X produces an artificially low calculated launch speed.',
  },
  {
    id: 'q-mcq-sit-44',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    type: 'mcq',
    topic: 'Projectile Velocity Components',
    prompt:
      'Ignoring air resistance after a marble clears the horizontal track lip in Activity 3, how do its horizontal speed vₓ and downward vertical speed |vᵧ| change during flight?',
    options: [
      'Both increase steadily downward',
      'vₓ stays fixed while |vᵧ| grows',
      'vₓ shrinks while |vᵧ| stays fixed',
      'Both remain constant till impact',
    ],
    correctIndex: 1, // B
    explanation:
      'With zero horizontal acceleration, vₓ remains constant at v₀ while constant gravity g steadily increases downward speed |vᵧ| = g t.',
  },
  {
    id: 'q-mcq-sit-45',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'mcq',
    topic: 'Mass Transfer Protocol',
    prompt:
      'Why does Activity 4 move slotted masses from M₂ directly over to M₁ across consecutive runs instead of piling new external weights only onto M₁?',
    options: [
      'It prevents string stretching',
      'It removes pulley wheel mass',
      'It forces acceleration to zero',
      'It keeps total system mass fixed',
    ],
    correctIndex: 3, // D
    explanation:
      'Transferring mass from M₂ to M₁ increases driving difference (M₁ − M₂) while holding total inertia (M₁ + M₂ + ½M_p) constant across all trials.',
  },
  {
    id: 'q-mcq-sit-46',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'mcq',
    topic: 'Heavy Pulley Wheel Omission',
    prompt:
      'Computing theoretical Atwood acceleration, a group omits the pulley term ½M_p from the denominator even though their cast-metal wheel has significant mass. How do measured stopwatch timings compare?',
    options: [
      'Measured drops take longer time',
      'Measured drops finish much faster',
      'Measured slope exceeds 9.8 m/s²',
      'Measured tension drops to zero',
    ],
    correctIndex: 0, // A
    explanation:
      'Rotational inertia of the pulley slows down the real system below ideal massless-pulley predictions, making measured fall times noticeably longer.',
  },
  {
    id: 'q-mcq-sit-47',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    type: 'mcq',
    topic: 'Accidental Initial Push',
    prompt:
      'During one Atwood trial, a student nudges M₁ slightly downward as the timer starts rather than releasing cleanly from rest. How does that initial velocity corrupt a = 2Δy / T²?',
    options: [
      'Time T lengthens significantly',
      'Computed a turns out too high',
      'Mass ratio x becomes negative',
      'Pulley direction reverses path',
    ],
    correctIndex: 1, // B
    explanation:
      'An initial downward push shortens drop time T; plugging that shorter T into a = 2Δy / T² (which assumes v₀ = 0) overestimates acceleration.',
  },
  {
    id: 'q-mcq-sit-48',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Doubling Load on Level Track',
    prompt:
      'Stacking a matching brass weight onto a wooden block doubles its normal force against a horizontal board. How do sliding friction f_k and coefficient μ_k behave?',
    options: [
      'Both f_k and μ_k double evenly',
      'f_k stays fixed while μ_k halves',
      'f_k doubles while μ_k stays fixed',
      'Both f_k and μ_k drop by half',
    ],
    correctIndex: 2, // C
    explanation:
      'Because f_k = μ_k η, doubling normal force η doubles kinetic friction force f_k while surface-pair coefficient μ_k remains constant.',
  },
  {
    id: 'q-mcq-sit-49',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Angled Pulling Cord',
    prompt:
      'Sliding a block along a flat plank, a student tilts the spring balance 20° upward rather than keeping the string parallel to the board. How does that upward tilt affect normal force η?',
    options: [
      'Normal force drops below weight',
      'Normal force exceeds block weight',
      'Normal force equals zero Newtons',
      'Normal force doubles friction μ_k',
    ],
    correctIndex: 0, // A
    explanation:
      'An upward pull component F sin 20° helps support the block vertically, reducing the board’s normal reaction to η = W − F sin 20°.',
  },
  {
    id: 'q-mcq-sit-50',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    type: 'mcq',
    topic: 'Up-Incline vs. Down-Incline Pull',
    prompt:
      'On a 25° wooden ramp (where a block requires pulling to slide), why is the steady force needed to pull the block DOWN the incline far smaller than the pull needed UP the incline?',
    options: [
      'Normal force vanishes going down',
      'Gravity aids downward sliding',
      'Friction turns zero downhill',
      'Ramp slope doubles normal load',
    ],
    correctIndex: 1, // B
    explanation:
      'Going down, downhill weight component W sin 25° assists motion (so pull = f_k − W sin 25°), whereas going up, gravity opposes the pull (+W sin 25°).',
  },
  {
    id: 'q-mcq-sit-51',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'mcq',
    topic: 'Reference Height Choice',
    prompt:
      'If students shift their zero-potential height reference (Y = 0) from the room floor up to the tabletop lip Y_B in Activity 6, how does calculated friction work W_f = E_mB − E_mA change?',
    options: [
      'Friction work drops to zero',
      'Friction work flips positive',
      'Friction work stays identical',
      'Kinetic energy turns negative',
    ],
    correctIndex: 2, // C
    explanation:
      'Raising the reference level subtracts the exact same constant energy m g Y_B from both E_mA and E_mB, leaving their difference W_f invariant.',
  },
  {
    id: 'q-mcq-sit-52',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'mcq',
    topic: 'Energy Composition at Floor',
    prompt:
      'Taking Y_C = 0 at the floor, a marble launches off a 0.80-m table lip and reaches point C just before contact. What makes up its total mechanical energy E_mC at that instant?',
    options: [
      'Pure gravitational height energy',
      'Elastic strain inside the marble',
      'Heat generated along air flight',
      'Pure kinetic energy at the floor',
    ],
    correctIndex: 3, // D
    explanation:
      'At Y_C = 0 gravitational potential energy vanishes completely, so E_mC equals purely kinetic energy ½ m v_C².',
  },
  {
    id: 'q-mcq-sit-53',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    type: 'mcq',
    topic: 'Particle Slide Mass Independence',
    prompt:
      'Using the ideal sliding-particle model in Activity 6, why would a heavy steel marble and a light aluminum marble launched from identical height Y_A theoretically reach equal speed at Y_B?',
    options: [
      'Air push balances heavier loads',
      'Mass cancels in energy balance',
      'Gravity weakens for heavy steel',
      'Track length shrinks for brass',
    ],
    correctIndex: 1, // B
    explanation:
      'Both gravitational PE (m g ΔY) and translational KE (½ m v²) scale linearly with m, so mass cancels cleanly out of v_B = √(2 g ΔY).',
  },
  {
    id: 'q-mcq-sit-54',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'mcq',
    topic: 'Loading vs. Unloading Curve',
    prompt:
      'While staying strictly within a spring’s proportional elastic limit in Activity 7, how should extensions measured while adding slotted weights compare with those measured while unloading them?',
    options: [
      'Unloading reads noticeably higher',
      'Unloading locks at half extension',
      'Both curves match within error',
      'Loading doubles the spring slope',
    ],
    correctIndex: 2, // C
    explanation:
      'Inside the elastic limit, deformation is completely reversible, so unloading positions trace back along the loading curve without permanent set.',
  },
  {
    id: 'q-mcq-sit-55',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'mcq',
    topic: 'Parallel Springs Stiffness',
    prompt:
      'Two identical wire springs (each with constant k) are hung side by side in parallel to share a 10-N load equally. Compared with one spring holding 10 N alone, how far does the pair stretch?',
    options: [
      'Four times the single stretch',
      'Twice the single spring stretch',
      'Exactly the same single stretch',
      'Half of the single spring stretch',
    ],
    correctIndex: 3, // D
    explanation:
      'Two parallel springs share the load (5 N each), doubling effective stiffness to 2k and halving total elongation x = F / (2k).',
  },
  {
    id: 'q-mcq-sit-56',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    type: 'mcq',
    topic: 'CGS Spring Constant Units',
    prompt:
      'Students plot applied weight F in dynes along the vertical axis against elongation x in centimeters along the horizontal axis. Which unit describes the slope k of that CGS graph?',
    options: [
      'Dynes per centimeter unit',
      'Joules per meter squared',
      'Newtons times centimeter',
      'Grams per second squared',
    ],
    correctIndex: 0, // A
    explanation:
      'Slope equals rise divided by run (ΔF / Δx), giving CGS units of dynes per centimeter (dyn/cm).',
  },
  {
    id: 'q-mcq-sit-57',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'mcq',
    topic: 'Midpoint Fulcrum Cancellation',
    prompt:
      'Why does the mass M of a uniform meter stick vanish from the torque equation throughout Part I of Activity 8 when the knife-edge sits directly at 50.0 cm?',
    options: [
      'Gravity vanishes at the center',
      'Clamp weight hides stick mass',
      'Its lever arm equals zero cm',
      'Left torque cancels wood density',
    ],
    correctIndex: 2, // C
    explanation:
      'When the fulcrum sits right beneath the stick’s 50.0-cm center of gravity, the stick weight’s lever arm is zero, producing zero net torque.',
  },
  {
    id: 'q-mcq-sit-58',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'mcq',
    topic: 'Unweighted Offset Stick Tilt',
    prompt:
      'A bare uniform 100-cm stick balances at 50.0 cm. When moved onto a fulcrum at 65.0 cm with no added hanging weights, which end drops downward and why?',
    options: [
      'Right side drops due to overhang',
      'It stays level without weights',
      'Center shifts to the 65-cm mark',
      'Left end drops from c.g. torque',
    ],
    correctIndex: 3, // D
    explanation:
      'With the stick’s center of gravity at 50.0 cm (15 cm left of the 65.0-cm pivot), its own weight produces counterclockwise torque dropping the left end.',
  },
  {
    id: 'q-mcq-sit-59',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    type: 'mcq',
    topic: 'Rotational vs. Translational Equilibrium',
    prompt:
      'A suspended bar remains centered without translating sideways or vertically, yet starts rotating clockwise as soon as released. Which condition of equilibrium was violated?',
    options: [
      'Sum of torques is non-zero',
      'Sum of forces is non-zero',
      'Vertical weight turned zero',
      'Mass exceeded pivot rating',
    ],
    correctIndex: 0, // A
    explanation:
      'Zero net force keeps the center of mass stationary (translational equilibrium), while unbalanced net torque produces angular rotation.',
  },
  {
    id: 'q-mcq-sit-60',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Cycle Miscounting Error',
    prompt:
      'Starting a stopwatch as the pendulum crosses center, a student calls "one" instead of "zero" and stops at "twenty" after only 19 cycles. How does dividing total time by 20 bias computed g?',
    options: [
      'Computed T rises and g drops',
      'Computed T drops and g rises',
      'Both T and g remain unchanged',
      'Slope m rises and g vanishes',
    ],
    correctIndex: 1, // B
    explanation:
      'Dividing 19T by 20 yields an underestimated period (0.95 T), shrinking slope T²/L and pushing g = 4π²/slope artificially high.',
  },
  {
    id: 'q-mcq-sit-61',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Omitting Bob Radius on Graph',
    prompt:
      'Plotting T² against raw string length L_s instead of effective length L = L_s + R, how does omitting constant bob radius R alter the straight-line regression of T² vs. L_s?',
    options: [
      'Slope doubles across all trials',
      'Slope drops to zero near origin',
      'Slope turns negative across runs',
      'Slope stays fixed, intercept shifts',
    ],
    correctIndex: 3, // D
    explanation:
      'Writing T² = (4π²/g)L_s + (4π²R/g) keeps the slope (4π²/g) exact while introducing a positive y-intercept proportional to bob radius R.',
  },
  {
    id: 'q-mcq-sit-62',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    type: 'mcq',
    topic: 'Gravity Dependence of Period',
    prompt:
      'If the same 1.00-m pendulum from Activity 9 is operated in a high-altitude lab where gravitational acceleration g is slightly weaker, how does its oscillation period T respond?',
    options: [
      'Period becomes noticeably longer',
      'Period becomes noticeably shorter',
      'Period stays unchanged everywhere',
      'Period drops proportionally to g',
    ],
    correctIndex: 0, // A
    explanation:
      'Because T = 2π√(L/g) places g in the denominator, weaker restoring gravity slows the swing and increases oscillation period T.',
  },
  {
    id: 'q-mcq-sit-63',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'mcq',
    topic: 'Purpose of Lead Sinker',
    prompt:
      'Dry pine wood (ρ = 0.65 g/cm³) floats naturally at the water surface, preventing direct submerged weighing. Why does Activity 10 attach a dense metal sinker below the wood?',
    options: [
      'To double pine wood mass in air',
      'To pull the wood fully submerged',
      'To increase water density past 1',
      'To eliminate upward buoyant lift',
    ],
    correctIndex: 1, // B
    explanation:
      'The heavy sinker’s weight overcomes the light wood’s upward buoyancy, forcing the wood completely underwater so its displaced volume can be weighed.',
  },
  {
    id: 'q-mcq-sit-64',
    activityId: 10,
    lessonId: 'lesson-10-density',
    type: 'mcq',
    topic: 'Warm Water Density Assumption',
    prompt:
      'Running Activity 10 in warm water whose true density is 0.995 g/cm³, a student assumes 1.000 g/cm³ in ρ_solid = [R₁/(R₁ − R₂)] · ρ_water. How does this assumption affect her answer?',
    options: [
      'Air weight R₁ rises noticeably',
      'Sinker weight cancels water ρ',
      'Calculated ρ_solid shifts high',
      'Buoyant loss turns negative',
    ],
    correctIndex: 2, // C
    explanation:
      'Plugging in 1.000 g/cm³ instead of the true 0.995 g/cm³ multiplies the ratio by a slightly larger water density, shifting ρ_solid ~0.5% high.',
  },
];



