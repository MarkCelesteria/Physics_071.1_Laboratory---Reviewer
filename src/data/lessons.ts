import { ActivityId, Lesson } from '../types/study';

export const ACTIVITY_LABELS: Record<ActivityId, string> = {
  0: 'Intro · Error Analysis',
  1: 'Activity 1 · Length',
  2: 'Activity 2 · Vectors',
  3: 'Activity 3 · Projectile',
  4: 'Activity 4 · Atwood’s Machine',
  5: 'Activity 5 · Friction',
  6: 'Activity 6 · Work & Energy',
  7: 'Activity 7 · Hooke’s Law',
  8: 'Activity 8 · Torque',
  9: 'Activity 9 · Pendulum SHM',
  10: 'Activity 10 · Density',
};

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-0-error-analysis',
    activityId: 0,
    activityLabel: 'Intro · Error Analysis',
    lessonNumber: 0,
    title: 'Error Propagation, Percentage Difference & Method of Least Squares',
    sourcePages: 'Pages vi–vii',
    readMinutes: 7,
    objectives: [
      'Compute standard deviation σ and report measurements as X̄ ± σ.',
      'Calculate percentage difference between experimental and standard values.',
      'Apply the Method of Least Squares to fit y = mx + b and evaluate slope uncertainty σm.',
    ],
    summaryLead:
      'Every laboratory experiment turns raw measurements into physical quantities with quantifiable uncertainty. Linear regression via the Method of Least Squares minimizes squared vertical residuals to find the most probable slope m and y-intercept b.',
    diagramId: 'least-squares',
    diagramCaption: 'Linearized regression y = mx + b minimizing vertical deviations (m·xᵢ + b − yᵢ)².',
    sections: [
      {
        heading: '1. Standard Deviation & Percentage Difference',
        paragraphs: [
          'Experimental data always contain random scatter. The sample spread around the mean X̄ is quantified by standard deviation σ, allowing you to report the final experimental value as X̄ ± σ.',
          'When comparing your experimental average against an accepted standard value, use the absolute fractional discrepancy multiplied by 100:',
        ],
        formulas: [
          {
            label: 'Standard Deviation (Eq. 2)',
            equation: 'σ = [ (1 / N) · Σ (Xᵢ − X̄)² ]^(1/2)',
            variables: ['N = number of trials', 'Xᵢ = individual reading', 'X̄ = arithmetic mean'],
          },
          {
            label: 'Percentage Difference (Eq. 3)',
            equation: '% diff = |Standard value − Experimental value| / Standard value × 100',
          },
        ],
      },
      {
        heading: '2. Method of Least Squares (Linear Regression)',
        paragraphs: [
          'When two measured variables x and y follow a linear relation y = mx + b, the Method of Least Squares computes the exact slope m and y-intercept b without visual guessing.',
          'Follow these four sequential steps in any least-squares lab computation:',
        ],
        bullets: [
          '1. Build a summation table containing columns xᵢ, yᵢ, xᵢ², and xᵢyᵢ, then sum each column.',
          '2. Compute the determinant denominator Δ = N(Σxᵢ²) − (Σxᵢ)².',
          '3. Compute slope m and y-intercept b using Δ.',
          '4. Evaluate residual variance σ² using N − 2 degrees of freedom to obtain slope uncertainty σm and intercept uncertainty σb.',
        ],
        formulas: [
          {
            label: 'Denominator Δ (Eq. 8)',
            equation: 'Δ = N(Σxᵢ²) − (Σxᵢ)²',
          },
          {
            label: 'Slope m (Eq. 4)',
            equation: 'm = [ N(Σxᵢyᵢ) − (Σxᵢ)(Σyᵢ) ] / Δ',
          },
          {
            label: 'y-Intercept b (Eq. 5)',
            equation: 'b = [ (Σyᵢ)(Σxᵢ²) − (Σxᵢyᵢ)(Σxᵢ) ] / Δ',
          },
          {
            label: 'Residual Variance & Slope Uncertainty (Eqs. 6, 7, 9)',
            equation: 'σ² = Σ(mxᵢ + b − yᵢ)² / (N − 2),   σm = √(N·σ² / Δ),   σb = √(σ²·Σxᵢ² / Δ)',
          },
        ],
        table: {
          title: 'Manual Worked Data: Potential Difference V vs. Wire Position x (N = 9)',
          headers: ['Point', 'Position xᵢ (cm)', 'Voltage Vᵢ (V)', 'xᵢ²', 'xᵢVᵢ', 'Fitted V = b + mx'],
          rows: [
            ['1', '10.0', '0.37', '100', '3.70', '0.33'],
            ['2', '20.0', '0.58', '400', '11.60', '0.60'],
            ['3', '30.0', '0.83', '900', '24.90', '0.86'],
            ['4', '40.0', '1.15', '1600', '46.00', '1.12'],
            ['5', '50.0', '1.36', '2500', '68.00', '1.38'],
            ['6', '60.0', '1.62', '3600', '97.20', '1.64'],
            ['7', '70.0', '1.90', '4900', '133.00', '1.91'],
            ['8', '80.0', '2.18', '6400', '174.40', '2.17'],
            ['9', '90.0', '2.45', '8100', '220.50', '2.43'],
            ['Totals', 'Σxᵢ = 450.0', 'ΣVᵢ = 12.44', 'Σxᵢ² = 28,500', 'ΣxᵢVᵢ = 779.30', 'y = 0.0714 + 0.0262x'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Example: Least Squares Regression for V vs. x',
      given: ['N = 9 points', 'Σxᵢ = 450.0 cm', 'ΣVᵢ = 12.44 V', 'Σxᵢ² = 28,500 cm²', 'ΣxᵢVᵢ = 779.30 cm·V'],
      formula: 'Δ = N(Σxᵢ²) − (Σxᵢ)² ;   m = [N(ΣxᵢVᵢ) − (Σxᵢ)(ΣVᵢ)] / Δ ;   b = [(ΣVᵢ)(Σxᵢ²) − (Σxᵢ)(ΣxᵢVᵢ)] / Δ',
      steps: [
        { stepLabel: 'Step 1 — Compute Δ', expression: 'Δ = 9(28,500) − (450.0)²' },
        { stepLabel: 'Step 2 — Simplify Δ', expression: 'Δ = 256,500 − 202,500' },
        { stepLabel: 'Step 3 — Value of Δ', expression: 'Δ = 54,000' },
        { stepLabel: 'Step 4 — Compute slope m', expression: 'm = [9(779.30) − (450.0)(12.44)] / 54,000' },
        { stepLabel: 'Step 5 — Simplify numerator', expression: 'm = (7,013.70 − 5,598.00) / 54,000' },
        { stepLabel: 'Step 6 — Evaluate m', expression: 'm = 1,415.70 / 54,000 = 0.0262 V/cm' },
        { stepLabel: 'Step 7 — Compute intercept b', expression: 'b = [(12.44)(28,500) − (450.0)(779.30)] / 54,000' },
        { stepLabel: 'Step 8 — Simplify numerator', expression: 'b = (354,540 − 350,685) / 54,000' },
        { stepLabel: 'Step 9 — Evaluate b', expression: 'b = 3,855 / 54,000 = 0.0714 V' },
      ],
      finalAnswer: 'Regression equation: V = 0.0714 + 0.0262x',
    },
    concreteExamples: [
      'Wire Potential Fit: With Δ = 54,000, the slope m = 0.0262 V/cm tells you the voltage drop per centimeter along the wire.',
      'Activity 5 & 7 Reuse: This exact least-squares template reappears in Atwood (Activity 4), Friction (Activity 5), Hooke’s Law (Activity 7), and Simple Pendulum (Activity 9).',
    ],
    examTraps: [
      'Confusing Σ(xᵢ²) with (Σxᵢ)²: Σxᵢ² sums the squared values first (28,500), while (Σxᵢ)² squares the total sum (450² = 202,500).',
      'Dividing variance σ² by N instead of N − 2: Linear regression fits 2 parameters (m and b), so degrees of freedom is always N − 2.',
      'Forgetting parentheses around numerator products before dividing by Δ.',
    ],
    examFocus: [
      'Memorize Δ = NΣx² − (Σx)² and the exact numerator order for m and b.',
      'Know how to plug a given summation row (Σx, Σy, Σx², Σxy, N) directly into m, b, and % difference.',
    ],
    keyTakeaways: [
      'Standard deviation σ measures scatter (precision); % difference compares against a known standard (accuracy).',
      'Least squares minimizes Σ(mxᵢ + b − yᵢ)² to eliminate hand-drawn line bias.',
    ],
    references: ['Lab Manual pp. vi–vii: Introduction — How to Minimize Error Propagation in Experiments'],
  },
  {
    id: 'lesson-1-length',
    activityId: 1,
    activityLabel: 'Activity 1 · Length',
    lessonNumber: 1,
    title: 'Activity 1: Measurement of Length (Vernier Caliper, Micrometer & Ruler)',
    sourcePages: 'Pages 1–7',
    readMinutes: 8,
    objectives: [
      'Distinguish accuracy, precision, and validity in scientific measurement.',
      'Determine the least count (LC) of a Vernier caliper and Micrometer caliper.',
      'Read total length using fixed/vernier scales and sleeve/thimble/interpolation scales.',
    ],
    summaryLead:
      'Measurement compares an unknown quantity against a standard unit. Precision instruments like the Vernier caliper (0.1 mm or 0.05 mm LC) and Micrometer caliper (0.01 mm LC) resolve fractional divisions far finer than a standard millimeter ruler.',
    diagramId: 'vernier-micrometer',
    diagramCaption: 'Figure 1.1 & 1.2: Vernier Caliper (outside jaws, inside jaws, depth bar) and Micrometer Caliper (anvil, spindle, sleeve, thimble).',
    sections: [
      {
        heading: '1. Accuracy, Precision, and Validity',
        paragraphs: [
          'Because of human and mechanical limitations, every measurement is an approximation with a certainty limit.',
        ],
        bullets: [
          '1. Accuracy: How close a measured or calculated value is to the actual (true) value.',
          '2. Precision (Reproducibility / Repeatability): How close repeated measurements are to one another.',
          '3. Valid System: A measurement system is called valid only if it is BOTH accurate and precise.',
        ],
      },
      {
        heading: '2. The Vernier Caliper',
        paragraphs: [
          'The vernier scale slides along the fixed main scale so that n divisions on the vernier equal n − 1 divisions on the fixed scale: nD = (n − 1)S.',
        ],
        formulas: [
          {
            label: 'Vernier Least Count (LC)',
            equation: 'LC = S − D = S / n',
            variables: ['S = smallest fixed scale division (usually 1 mm or 0.1 cm)', 'n = total vernier divisions (e.g., 10 or 20)'],
          },
          {
            label: 'Vernier Final Reading',
            equation: 'Final Reading = Fixed Scale Reading + (LC × # of coinciding vernier line)',
          },
        ],
      },
      {
        heading: '3. The Micrometer Caliper',
        paragraphs: [
          'A micrometer converts screw rotation into tiny linear displacement. One full revolution of the thimble advances the spindle by one pitch (0.5 mm). The thimble circumference has 50 equal divisions, and the sleeve has main 1 mm marks above and 0.5 mm half-marks below the reference line.',
          'CAUTION: The measurement limit of the lab micrometer is 2.58 cm (25.8 mm). Exceeding this limit damages the screw mechanism.',
        ],
        formulas: [
          {
            label: 'Micrometer Least Count (LC)',
            equation: 'LC = Pitch / n = 0.5 mm / 50 = 0.01 mm',
          },
          {
            label: 'Micrometer Final Reading',
            equation: 'Final Reading = Sleeve Reading + (Thimble Mark × 0.01 mm) + Interpolation',
          },
        ],
        table: {
          title: 'Activity 1 Lab Data Summary (Tables 1.1, 1.2 & 1.3)',
          headers: ['Instrument', 'Block Length (mm)', 'Block Width (mm)', 'Block Thickness / Height (mm)', 'Cylinder / Ball (mm)'],
          rows: [
            ['Vernier Caliper', '49.15', '25.25', '12.55 (or 8.6 in check)', 'Hollow ID: 7.30 · Ball: 14.20'],
            ['Micrometer Caliper', 'N/A (> 25.8 mm)', 'N/A (near limit)', '13.13', 'Cylinder: 19.48 · Ball: 16.02'],
            ['Ruler', '45', '25', '12', '—'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Examples: Reading Vernier & Micrometer Scales',
      given: [
        'Vernier Example (p. 3): Fixed scale before 0 mark = 37.0 mm, LC = 0.1 mm, coinciding line = 3rd',
        'Micrometer Example (p. 3): Sleeve = 7.50 mm, Thimble = 25th division, LC = 0.01 mm, Interpolation = 0.005 mm',
      ],
      formula: 'Vernier = Fixed + (LC × k) ;   Micrometer = Sleeve + (Thimble × LC) + Interpolation',
      steps: [
        { stepLabel: 'Vernier Step 1 — Fixed reading', expression: 'Fixed scale = 37.0 mm' },
        { stepLabel: 'Vernier Step 2 — Vernier reading', expression: 'Vernier = 0.1 mm × 3 = 0.3 mm' },
        { stepLabel: 'Vernier Step 3 — Sum scales', expression: 'Final = 37.0 mm + 0.3 mm = 37.3 mm' },
        { stepLabel: 'Micro Step 1 — Sleeve reading', expression: 'Sleeve = 7.50 mm' },
        { stepLabel: 'Micro Step 2 — Thimble reading', expression: 'Thimble = 25 × 0.01 mm = 0.25 mm' },
        { stepLabel: 'Micro Step 3 — Add interpolation', expression: 'Final = 7.50 + 0.25 + 0.005 = 7.755 mm' },
      ],
      finalAnswer: 'Vernier = 37.3 mm | Micrometer = 7.755 mm',
    },
    concreteExamples: [
      'Thickness % Difference (p. 4): Comparing Ruler (12 mm) vs. Micrometer (13.13 mm) gives |12 − 13.13| / 12 × 100 = 9.42% (written ~9%).',
      '10-division vs. 20-division Vernier: If S = 1 mm and n = 10, LC = 0.1 mm. If S = 1 mm and n = 20, LC = 0.05 mm.',
    ],
    examTraps: [
      'Missing the 0.5 mm sub-mark on the micrometer sleeve! Always check whether a half-millimeter line is visible past the last whole millimeter mark before adding the thimble reading.',
      'Reading the fixed scale at the left edge of the slider instead of directly at the ZERO ("index") mark of the vernier scale.',
      'Mixing cm and mm: S = 0.1 cm equals 1 mm, so LC = 0.01 cm equals 0.1 mm.',
    ],
    examFocus: [
      'Computing least count LC = S/n for both Vernier and Micrometer.',
      'Reading sleeve + thimble + half-division interpolation to 3 decimal places (0.001 mm).',
    ],
    keyTakeaways: [
      'Valid = Accurate AND Precise.',
      'Vernier LC = S/n; Micrometer LC = Pitch / Thimble divisions = 0.5 mm / 50 = 0.01 mm.',
    ],
    references: ['Lab Manual pp. 1–7: Activity No. 1 — Measurement of Length'],
  },
  {
    id: 'lesson-2-vectors',
    activityId: 2,
    activityLabel: 'Activity 2 · Vectors',
    lessonNumber: 2,
    title: 'Activity 2: Vectors (Graphical, Trigonometry & Component Methods)',
    sourcePages: 'Pages 8–11',
    readMinutes: 9,
    objectives: [
      'Distinguish resultant force from equilibrant force on a force table.',
      'Solve two-vector resultant magnitude and direction using Law of Cosines and Law of Sines.',
      'Resolve three or more concurrent forces using the analytical Component Method.',
    ],
    summaryLead:
      'Vector quantities combine geometrically rather than algebraically. For two forces, the parallelogram/triangle laws (Cosine & Sine laws) work cleanly; for three or more forces, resolving every force into rectangular x and y components gives exact results.',
    diagramId: 'force-table',
    diagramCaption: 'Figure 2.1: Force Table Equilibrium — Equilibrant Fₑ has equal magnitude to Resultant Fᵣ and points 180° opposite.',
    sections: [
      {
        heading: '1. Resultant vs. Equilibrant & Graphical Methods',
        paragraphs: [
          'The Resultant (R or Fᵣ) is the single force equivalent to the combined effect of all applied forces. The Equilibrant (Fₑ) is the force that balances the system in static equilibrium: equal in magnitude to Fᵣ, but opposite in direction (θₑ = θᵣ ± 180°).',
        ],
        bullets: [
          '1. Parallelogram Method: Suitable for 2 vectors drawn tail-to-tail; the diagonal from the common origin is the resultant.',
          '2. Polygon (Head-to-Tail) Method: Suitable for 2 or more vectors; the closing vector from the first tail to the last head is the resultant.',
        ],
      },
      {
        heading: '2. Analytical Method I: Law of Cosines & Law of Sines (2 Vectors)',
        paragraphs: [
          'When adding two vectors F_A and F_B head-to-tail, form a triangle with interior angle C between the two vectors:',
        ],
        formulas: [
          {
            label: 'Law of Cosines (Eq. 1)',
            equation: 'R² = F_A² + F_B² − 2·F_A·F_B·cos(C)',
            variables: ['C = interior triangle angle opposite resultant R'],
          },
          {
            label: 'Law of Sines (Eq. 2)',
            equation: 'F_A / sin(A) = F_B / sin(B) = R / sin(C)',
          },
        ],
      },
      {
        heading: '3. Analytical Method II: Component Method (3+ Vectors)',
        paragraphs: [
          'Break each force Fᵢ at standard angle θᵢ (measured counterclockwise from +x axis) into x and y components, sum them, and recombine:',
        ],
        formulas: [
          {
            label: 'Vector Components',
            equation: 'F_Rx = Σ Fᵢ cos(θᵢ) ,     F_Ry = Σ Fᵢ sin(θᵢ)',
          },
          {
            label: 'Magnitude & Direction',
            equation: 'F_R = √(F_Rx² + F_Ry²) ,     θ_ref = tan⁻¹(|F_Ry / F_Rx|)',
          },
        ],
        table: {
          title: 'Manual 3-Force Component Breakdown (p. 9 & p. 11)',
          headers: ['Force', 'Magnitude (N)', 'Angle θ', 'Fₓ = F cos θ (N)', 'Fᵧ = F sin θ (N)'],
          rows: [
            ['F₁', '100', '30°', '+86.60', '+50.00'],
            ['F₂', '150', '60°', '+75.00', '+129.90'],
            ['F₃', '200', '180°', '−200.00', '0.00'],
            ['Resultant F_R', '183.95 N', '102.05° (Q-II)', 'ΣFₓ = −38.40 N', 'ΣFᵧ = +179.90 N'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Example: Component Method for F₁, F₂, F₃',
      given: ['F₁ = 100 N at 30°', 'F₂ = 150 N at 60°', 'F₃ = 200 N at 180°'],
      formula: 'F_Rx = Σ Fᵢ cos θᵢ ;   F_Ry = Σ Fᵢ sin θᵢ ;   F_R = √(F_Rx² + F_Ry²)',
      steps: [
        { stepLabel: 'Step 1 — Resolve F₁', expression: 'F₁ₓ = 100 cos 30° = 86.60 N ,  F₁ᵧ = 100 sin 30° = 50.00 N' },
        { stepLabel: 'Step 2 — Resolve F₂', expression: 'F₂ₓ = 150 cos 60° = 75.00 N ,  F₂ᵧ = 150 sin 60° = 129.90 N' },
        { stepLabel: 'Step 3 — Resolve F₃', expression: 'F₃ₓ = 200 cos 180° = −200.00 N ,  F₃ᵧ = 200 sin 180° = 0.00 N' },
        { stepLabel: 'Step 4 — Sum x-components', expression: 'F_Rx = 86.60 + 75.00 − 200.00 = −38.40 N' },
        { stepLabel: 'Step 5 — Sum y-components', expression: 'F_Ry = 50.00 + 129.90 + 0 = +179.90 N' },
        { stepLabel: 'Step 6 — Magnitude squared sum', expression: 'F_R = √((−38.40)² + (179.90)²) = √(1,474.56 + 32,364.01)' },
        { stepLabel: 'Step 7 — Resultant magnitude', expression: 'F_R = √33,838.57 = 183.95 N' },
        { stepLabel: 'Step 8 — Quadrant II angle', expression: 'θ = 180° − tan⁻¹(179.90 / 38.40) = 180° − 77.95° = 102.05°' },
      ],
      finalAnswer: 'F_R = 183.95 N at 102.05° (Equilibrant F_E = 183.95 N at 282.05°)',
    },
    concreteExamples: [
      '2-Vector Cosine Law (p. 10): F_A = 200 N (180°) and F_B = 150 N (60°) have triangle interior angle 60°, yielding R = √(200² + 150² − 2(200)(150)cos 60°) = 180.28 N.',
      'Force Table Equilibrant (p. 11): Measured F_E = 190 N at 265° corresponds to resultant R = 190 N at 265° − 180° = 85°.',
    ],
    examTraps: [
      'Quadrant error with tan⁻¹(F_Ry / F_Rx): A calculator returns −77.95° for F_Rx < 0, F_Ry > 0. You MUST add 180° to place it in Quadrant II (102.05°)!',
      'Law of Cosines sign & angle trap: Using the tail-to-tail angle (120°) with a minus sign instead of plus, OR using the head-to-tail interior angle (60°) with the minus sign.',
      'Forgetting that Equilibrant direction is 180° opposite the Resultant, not equal to the Resultant.',
    ],
    examFocus: [
      'Component table setup (ΣFₓ, ΣFᵧ) and Quadrant I–IV angle adjustment.',
      'Converting between Resultant angle and Equilibrant angle (±180°).',
    ],
    keyTakeaways: [
      'Equilibrant = same magnitude, +180° (opposite) direction as Resultant.',
      'Always check the signs of F_Rx and F_Ry before finalizing θ.',
    ],
    references: ['Lab Manual pp. 8–11: Activity No. 2 — Vectors'],
  },
  {
    id: 'lesson-3-projectile',
    activityId: 3,
    activityLabel: 'Activity 3 · Projectile',
    lessonNumber: 3,
    title: 'Activity 3: Free Fall & Projectile Motion',
    sourcePages: 'Pages 12–14',
    readMinutes: 8,
    objectives: [
      'Separate projectile motion into constant-velocity horizontal and constant-acceleration vertical parts.',
      'Calculate experimental acceleration due to gravity g from drop height Y and fall time t.',
      'Compute horizontal launch speed v₀ and final impact speed and angle just before floor impact.',
    ],
    summaryLead:
      'A projectile combines uniform horizontal motion (aₓ = 0) with uniformly accelerated vertical free fall (aᵧ = −g). When launched horizontally from a table, a dropped marble (A) and a horizontally projected marble (B) fall the same vertical distance Y in the same theoretical time.',
    diagramId: 'projectile',
    diagramCaption: 'Figure 3.2: Simultaneous release of vertically dropped Marble A and horizontally projected Marble B from height Y.',
    sections: [
      {
        heading: '1. Independence of Horizontal and Vertical Motion',
        paragraphs: [
          'Assuming constant gravity and negligible air resistance, horizontal and vertical kinematics share only one common variable: time t.',
        ],
        formulas: [
          {
            label: 'Horizontal Motion (θ₀ = 0°)',
            equation: 'vₓ = v₀ cos θ₀ = v₀ ,     x = v₀ · t',
          },
          {
            label: 'Vertical Free Fall from Rest (v₀ᵧ = 0)',
            equation: 'Y = ½ g t²  ⇒  g = 2Y / t²  and  t = √(2Y / g)',
          },
          {
            label: 'Impact Velocity Vector',
            equation: 'vᵧ = −g t ,     v = √(vₓ² + vᵧ²) ,     θ = tan⁻¹(vᵧ / vₓ)',
          },
        ],
        table: {
          title: 'Table 3.1 Lab Measurements (Y = 0.865 m)',
          headers: ['Trial', 'Marble A Time (s)', 'Marble A g (m/s²)', 'Range X (m)', 'Marble B Time (s)', 'Marble B g (m/s²)'],
          rows: [
            ['1', '0.48', '7.51', '1.060', '0.39', '11.37'],
            ['2', '0.46', '8.17', '1.040', '0.38', '11.98'],
            ['3', '0.38', '11.98', '1.075', '0.38', '11.98'],
            ['Average', '0.44', '9.22', '1.058', '0.3833', '11.78'],
          ],
        },
      },
      {
        heading: '2. Why Do Experimental Times Sometimes Differ?',
        paragraphs: [
          'In ideal free fall without air drag, Marble A and Marble B strike the floor simultaneously because vertical acceleration g acts identically on both. In manual lab trials, stopwatch reaction time, slight release-mechanism delay, or table misalignment causes minor timing differences.',
        ],
      },
    ],
    workedLadder: {
      title: 'Manual Example: Theoretical Fall Time, Launch Speed & Impact Velocity',
      given: ['Drop height Y = 0.865 m', 'Average horizontal range X = 1.058 m', 'g = 9.8 m/s²'],
      formula: 't = √(2Y / g) ;   v₀ = X / t ;   vᵧ = −g·t ;   v = √(vₓ² + vᵧ²)',
      steps: [
        { stepLabel: 'Step 1 — Theoretical travel time', expression: 't = √(2 × 0.865 / 9.8) = √(1.730 / 9.8)' },
        { stepLabel: 'Step 2 — Evaluate t', expression: 't = √0.1765 = 0.420 s' },
        { stepLabel: 'Step 3 — Horizontal velocity v₀', expression: 'vₓ = v₀ = X / t = 1.058 m / 0.420 s = 2.52 m/s', note: 'Manual wrote 2.49 m/s using rounded X/t' },
        { stepLabel: 'Step 4 — Vertical velocity at impact', expression: 'vᵧ = −(9.8 m/s²)(0.420 s) = −4.116 m/s' },
        { stepLabel: 'Step 5 — Speed magnitude', expression: 'v = √((2.49)² + (−4.116)²) = √(6.200 + 16.941) = 4.81 m/s' },
        { stepLabel: 'Step 6 — Impact angle below horizontal', expression: 'θ = tan⁻¹(−4.116 / 2.49) = −58.8° ≈ −59°' },
      ],
      finalAnswer: 't = 0.420 s | v₀ ≈ 2.52 m/s | v_impact = 4.81 m/s at −59°',
    },
    concreteExamples: [
      'Gravity from Trial 1 (p. 13): g₁ = 2(0.865) / (0.48)² = 1.73 / 0.2304 = 7.51 m/s².',
      'Percentage Difference (p. 14): |9.8 − 9.22| / 9.8 × 100 = 5.92% for Marble A.',
    ],
    examTraps: [
      'Using range X inside t = √(2Y/g): Fall time for a horizontal launch depends ONLY on vertical height Y, never on horizontal range X!',
      'Using horizontal speed vₓ alone as the impact speed: Just before hitting the floor, the marble has BOTH vₓ and vᵧ = −gt.',
      'Forgetting the factor of 2 in g = 2Y / t².',
    ],
    examFocus: [
      'Solving for t, v₀ = X/t, vᵧ = −gt, and total speed √(vₓ² + vᵧ²) in sequence.',
      'Explaining why Marble A and Marble B theoretically land at the same time.',
    ],
    keyTakeaways: [
      'Horizontal velocity stays constant; vertical velocity grows downward at 9.8 m/s².',
      'Impact speed is the Pythagorean resultant of vₓ and vᵧ.',
    ],
    references: ['Lab Manual pp. 12–14: Activity No. 3 — Free Fall and Projectile Motion'],
  },
  {
    id: 'lesson-4-atwood',
    activityId: 4,
    activityLabel: 'Activity 4 · Atwood’s Machine',
    lessonNumber: 4,
    title: 'Activity 4: Newton’s Second Law — Simple Atwood’s Machine',
    sourcePages: 'Pages 15–17',
    readMinutes: 8,
    objectives: [
      'Compute linear acceleration a from vertical fall distance Δy and fall time T.',
      'Relate acceleration to mass difference and total mass using Newton’s Second Law.',
      'Determine experimental g from the slope of a vs. (M₁ − M₂)/(M₁ + M₂ + ½M_p).',
    ],
    summaryLead:
      'An Atwood’s machine links two unequal masses M₁ and M₂ over a pulley. Keeping total hanging mass nearly constant or plotting acceleration against the dimensionless mass ratio yields a straight line whose slope equals gravitational acceleration g.',
    diagramId: 'atwood',
    diagramCaption: 'Figure 4.1: Simple Atwood’s Machine with hanging masses M₁, M₂ and vertical fall distance Δy = y₂ − y₁.',
    sections: [
      {
        heading: '1. Kinematics & Dynamics Equations',
        paragraphs: [
          'Because the system starts from rest (v₁ = 0), the kinematic equation Δy = v₁T + ½aT² simplifies directly to a = 2Δy / T². Newton’s Second Law applied to both masses (including pulley rotational inertia ½M_p) gives:',
        ],
        formulas: [
          {
            label: 'Experimental Acceleration (from fall time T)',
            equation: 'a = 2(Δy) / T²',
            variables: ['Δy = y₂ − y₁ (in meters, e.g. 0.61 m)', 'T = average time of fall (s)'],
          },
          {
            label: 'Atwood Acceleration Law',
            equation: 'a = g · [ (M₁ − M₂) / (M₁ + M₂ + ½M_p) ]',
            variables: ['M₁, M₂ = total masses (hanger + added weights)', 'M_p = pulley mass (often neglected when M_p ≪ M₁+M₂)'],
          },
        ],
        table: {
          title: 'Table 4.1 Lab Observations (Hanger m = 50 g, Δy = 0.61 m)',
          headers: ['Trial', 'M₁ (g)', 'M₂ (g)', 'Mass Ratio x = (M₁−M₂)/(M₁+M₂)', 'Avg Time T (s)', 'Acceleration a (m/s²)'],
          rows: [
            ['1', '200', '190', '0.025', '2.08', '0.28'],
            ['2', '200', '180', '0.052', '1.37', '0.65'],
            ['3', '200', '170', '0.081', '1.14', '0.94'],
            ['4', '200', '160', '0.110', '0.89', '1.54'],
            ['5', '200', '150', '0.142', '0.78', '2.01'],
          ],
        },
      },
      {
        heading: '2. Interpreting the Graph & Slope',
        paragraphs: [
          'Plotting acceleration a on the y-axis against the mass ratio x = (M₁ − M₂)/(M₁ + M₂) on the x-axis produces a straight line through the origin. Thus a is directly proportional to the mass ratio, and the slope represents the experimental acceleration due to gravity g.',
        ],
      },
    ],
    workedLadder: {
      title: 'Manual Example: Acceleration & Least-Squares Slope for g',
      given: ['Δy = 61 cm = 0.61 m', 'Trial 1 fall time T₁ = 2.08 s', 'Least-squares sums (n = 5): Σx = 0.410, Σy = 5.42, Σx² = 0.04265, Σxy = 0.57176'],
      formula: 'a = 2Δy / T² ;   m = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²]',
      steps: [
        { stepLabel: 'Step 1 — Compute Trial 1 acceleration', expression: 'a₁ = 2(0.61 m) / (2.08 s)²' },
        { stepLabel: 'Step 2 — Simplify Trial 1', expression: 'a₁ = 1.22 / 4.3264 = 0.28 m/s²' },
        { stepLabel: 'Step 3 — Compute slope denominator Δ', expression: 'Δ = 5(0.04265) − (0.410)² = 0.21325 − 0.16810 = 0.04515' },
        { stepLabel: 'Step 4 — Compute slope numerator', expression: 'Num = 5(0.57176) − (0.410)(5.42) = 2.8588 − 2.2222 = 0.6366' },
        { stepLabel: 'Step 5 — Slope = experimental g', expression: 'g_exp = m = 0.6366 / 0.04515 = 14.10 m/s²' },
      ],
      finalAnswer: 'a₁ = 0.28 m/s² | Least-squares slope (g_exp) ≈ 14.10 m/s² (manual recorded 14.42 m/s²)',
    },
    concreteExamples: [
      'As the mass difference (M₁ − M₂) increases from 10 g to 50 g, acceleration climbs sharply from 0.28 m/s² to 2.01 m/s².',
      'Large % error in slope (e.g., 14.42 vs 9.8 m/s²) points to systematic timing error when fall times are short (< 1 s).',
    ],
    examTraps: [
      'Forgetting to add the weight hanger mass (50 g) to the slotted masses when calculating M₁ and M₂!',
      'Using Δy in centimeters (61 cm) instead of meters (0.61 m), which yields acceleration in cm/s² instead of m/s².',
      'Assuming M₁ + M₂ stays constant when only M₂ is reduced: notice M₁+M₂ changes from 390 g to 350 g across Trials 1–5.',
    ],
    examFocus: [
      'Deriving and applying a = 2Δy / T² and recognizing what the slope of a vs. (M₁−M₂)/(M₁+M₂) represents (g).',
      'Explaining how increasing M₁ − M₂ affects acceleration a.',
    ],
    keyTakeaways: [
      'a is proportional to the net driving force (M₁ − M₂)g divided by total inertia (M₁ + M₂ + ½M_p).',
      'Slope of a vs. mass ratio equals experimental g.',
    ],
    references: ['Lab Manual pp. 15–17: Activity No. 4 — Simple Atwood’s Machine'],
  },
  {
    id: 'lesson-5-friction',
    activityId: 5,
    activityLabel: 'Activity 5 · Friction',
    lessonNumber: 5,
    title: 'Activity 5: Kinetic and Static Friction (Horizontal & Inclined)',
    sourcePages: 'Pages 18–22',
    readMinutes: 9,
    objectives: [
      'Differentiate static friction (0 ≤ f_s ≤ μ_s·η) from kinetic friction (f_k = μ_k·η).',
      'Determine μ_s and μ_k from the least-squares slope of friction force vs. normal force.',
      'Resolve forces on an inclined plane to compute normal force η = W cos θ and friction f_s = F_s − mg sin θ.',
    ],
    summaryLead:
      'Friction opposes relative motion parallel to the contact surface and is independent of contact surface area. On a horizontal board, normal force equals weight (η = W), so the slope of f vs. W gives μ directly. On an incline, you must subtract the parallel weight component.',
    diagramId: 'inclined-friction',
    diagramCaption: 'Figure 5.2: Free-body diagram of a block pulled up an incline at angle θ (η = mg cos θ, f_s = F_s − mg sin θ).',
    sections: [
      {
        heading: '1. Static vs. Kinetic Friction on a Horizontal Plane',
        paragraphs: [
          'Static friction f_s prevents motion up to a maximum threshold f_s,max = μ_s·η. Once sliding begins, kinetic friction f_k = μ_k·η opposes uniform motion. Because breaking microscopic surface welds requires more force than maintaining sliding, μ_s > μ_k.',
        ],
        formulas: [
          {
            label: 'Horizontal Normal & Friction Forces',
            equation: 'η = W = mg ,     f_s,max = μ_s · η ,     f_k = μ_k · η',
          },
          {
            label: 'Inclined Plane (pulling block UP at angle θ)',
            equation: 'η = W cos θ ,     f_s = F_s − W sin θ ,     μ_s = f_s / η',
          },
        ],
        table: {
          title: 'Tables 5.1 & 5.2 Comparison (Wooden Block, Horizontal)',
          headers: ['Surface Condition', 'ΣW (N)', 'Σf_s (N)', 'Σf_k (N)', 'Slope μ_s ± σ_ms', 'Slope μ_k ± σ_mk'],
          rows: [
            ['Without Rubber Sole', '20.96', '14.50', '7.52', '0.77 ± 0.020', '0.42 ± 0.029'],
            ['With Rubber Sole', '20.96', '14.30', '7.97', '0.64', '0.41'],
          ],
        },
      },
      {
        heading: '2. Inclined Friction Board Analysis (θ = 30°)',
        paragraphs: [
          'When pulling the block upward at constant threshold along a 30° incline, the spring balance reading F_s must overcome BOTH the downhill component of weight (W sin 30°) AND static friction f_s.',
        ],
      },
    ],
    workedLadder: {
      title: 'Manual Example: Inclined Plane Normal Force & Static Friction (θ = 30°)',
      given: ['Block weight W = 3.77 N', 'Incline angle θ = 30°', 'Average spring balance pull F_s = 3.67 N'],
      formula: 'η = W cos θ ;   f_s = F_s − W sin θ ;   μ_s = f_s / η',
      steps: [
        { stepLabel: 'Step 1 — Compute normal force η', expression: 'η = (3.77 N) · cos 30° = 3.77 × 0.8660 = 3.26 N' },
        { stepLabel: 'Step 2 — Downhill weight component', expression: 'W sin 30° = (3.77 N) × 0.500 = 1.885 N ≈ 1.89 N' },
        { stepLabel: 'Step 3 — Subtract from applied pull', expression: 'f_s = 3.67 N − 1.89 N = 1.78 N' },
        { stepLabel: 'Step 4 — Coefficient of static friction', expression: 'μ_s = 1.78 N / 3.26 N = 0.546 ≈ 0.55' },
      ],
      finalAnswer: 'η = 3.26 N | f_s = 1.78 N | μ_s = 0.55',
    },
    concreteExamples: [
      'Horizontal Table 5.1 Least Squares: Δ = 4(114.6) − (20.96)² = 19.078, giving m_s = μ_s = 0.77 and m_k = μ_k = 0.42.',
      'Horizontal vs. Inclined % Difference (p. 22): |0.77 − 0.55| / 0.77 × 100 = 28.57%.',
    ],
    examTraps: [
      'Setting μ_s = F_s / η directly on an incline! You MUST subtract W sin θ from F_s first when pulling up the incline.',
      'Mixing up cos θ and sin θ on an inclined plane: Normal force uses cos θ; parallel weight component uses sin θ.',
      'Thinking larger contact area increases friction: Both μ_s and μ_k are independent of surface area.',
    ],
    examFocus: [
      'Drawing the inclined plane free-body diagram (η, mg sin θ, mg cos θ, F_s, f_s).',
      'Computing μ_s and μ_k via least squares and comparing horizontal vs. inclined results.',
    ],
    keyTakeaways: [
      'Static friction is always greater than kinetic friction (μ_s > μ_k) for the same surfaces.',
      'On an incline, η = W cos θ (not W).',
    ],
    references: ['Lab Manual pp. 18–22: Activity No. 5 — Kinetic and Static Friction'],
  },
  {
    id: 'lesson-6-energy',
    activityId: 6,
    activityLabel: 'Activity 6 · Work & Energy',
    lessonNumber: 6,
    title: 'Activity 6: Work, Kinetic/Potential Energy & Conservation',
    sourcePages: 'Pages 23–25',
    readMinutes: 8,
    objectives: [
      'Calculate translational kinetic energy E_k = ½mv² and gravitational potential energy E_p = mgh.',
      'Verify mechanical energy conservation during free-flight projectile motion (B → C).',
      'Compute non-conservative work done by friction along a curved track (A → B) using W_f = E_mB − E_mA.',
    ],
    summaryLead:
      'Total mechanical energy E_m = E_k + E_p stays constant whenever only conservative forces (gravity) perform work. Along the curved ramp (A → B), track friction removes energy (W_f = ΔE_m < 0); in free flight (B → C), E_m is conserved.',
    diagramId: 'work-energy',
    diagramCaption: 'Figure 6.1: Curved track release at A (height Y_A), horizontal launch at B (height Y_B), and floor impact at C (range X).',
    sections: [
      {
        heading: '1. Energy Equations & Work-Energy Theorem',
        paragraphs: [
          'Work done by the resultant force changes kinetic energy (W_r = ΔE_k), whereas work done by non-conservative forces W′ (friction and air drag) equals the change in total mechanical energy ΔE_m.',
        ],
        formulas: [
          {
            label: 'Mechanical Energies',
            equation: 'E_k = ½ m v² ,     E_p = m g h ,     E_m = E_k + E_p',
          },
          {
            label: 'Work by Non-Conservative Forces',
            equation: 'W_f = W′ = E_m2 − E_m1 = ΔE_m',
          },
        ],
        table: {
          title: 'Table 6.2 Energy Audit (Marble m = 5.18 g = 0.00518 kg)',
          headers: ['Position', 'Height (m)', 'Speed (m/s)', 'E_p = mgh (J)', 'E_k = ½mv² (J)', 'Total E_m (J)'],
          rows: [
            ['A (Top of track)', '1.165', '0', '0.05914', '0.00000', '0.05914'],
            ['B (Table edge)', '0.850', '1.866', '0.04315', '0.00902', '0.05217'],
            ['C (Floor impact)', '0.000', '4.488', '0.00000', '0.05217', '0.05217'],
          ],
        },
      },
      {
        heading: '2. Comparing A → B vs. B → C',
        paragraphs: [
          'From B to C, the marble travels through air as a projectile where only conservative gravity does work, so E_mB = E_mC (PE lost equals KE gained). From A to B, the marble rolls on the track where friction and drag dissipate energy as heat and sound, making E_mA > E_mB.',
        ],
      },
    ],
    workedLadder: {
      title: 'Manual Example: Energy Conservation & Frictional Work (m = 0.00518 kg)',
      given: ['m = 5.18 g = 0.00518 kg', 'Y_A = 1.165 m', 'Y_B = 0.85 m', 'X = 0.777 m', 'g = 9.8 m/s²'],
      formula: 't = √(2Y_B / g) ;   v_B = X / t ;   E_m = mgh + ½mv² ;   W_f = E_mB − E_mA',
      steps: [
        { stepLabel: 'Step 1 — Free-fall time B → C', expression: 't = √(2 × 0.85 / 9.8) = √0.17347 = 0.4165 s' },
        { stepLabel: 'Step 2 — Launch speed at B', expression: 'v_B = 0.777 m / 0.4165 s = 1.866 m/s' },
        { stepLabel: 'Step 3 — Total energy at A', expression: 'E_mA = (0.00518)(9.8)(1.165) + 0 = 0.05914 J', note: 'Manual rounded to 0.05896 J' },
        { stepLabel: 'Step 4 — PE at B', expression: 'E_pB = (0.00518)(9.8)(0.85) = 0.04315 J' },
        { stepLabel: 'Step 5 — KE at B', expression: 'E_kB = ½(0.00518)(1.866)² = 0.00902 J' },
        { stepLabel: 'Step 6 — Total energy at B', expression: 'E_mB = 0.04315 + 0.00902 = 0.05217 J' },
        { stepLabel: 'Step 7 — Work by friction A → B', expression: 'W_f = 0.05217 − 0.05914 = −0.00697 J' },
      ],
      finalAnswer: 'E_mB = E_mC = 0.0522 J | W_f ≈ −0.0070 J (energy lost to friction)',
    },
    concreteExamples: [
      'Speed at C check: vᵧ = 9.8(0.4165) = 4.082 m/s, v_C = √(1.866² + 4.082²) = 4.488 m/s, giving E_kC = ½(0.00518)(4.488)² = 0.05217 J = E_mB.',
    ],
    examTraps: [
      'Forgetting to convert mass from grams (5.18 g) to kilograms (0.00518 kg) before computing Joules!',
      'Using Y_A instead of Y_B to find projectile fall time t from B to C.',
      'Omitting the negative sign on frictional work W_f = E_mB − E_mA (friction removes energy, so W_f < 0).',
    ],
    examFocus: [
      'Converting mass to kg and computing E_p, E_k, and E_m at points A, B, and C.',
      'Explaining why E_mB = E_mC while E_mA > E_mB.',
    ],
    keyTakeaways: [
      'Gravity is conservative (E_mB = E_mC); friction is non-conservative (W_f = E_mB − E_mA < 0).',
      'Always convert grams to kg (÷ 1000) for Joules.',
    ],
    references: ['Lab Manual pp. 23–25: Activity No. 6 — Work and Energy'],
  },
  {
    id: 'lesson-7-hooke',
    activityId: 7,
    activityLabel: 'Activity 7 · Hooke’s Law',
    lessonNumber: 7,
    title: 'Activity 7: Elasticity of Matter — Hooke’s Law',
    sourcePages: 'Pages 26–28',
    readMinutes: 7,
    objectives: [
      'Define elasticity, elastic limit, and permanent deformation.',
      'Apply Hooke’s Law F = kx to relate applied load to spring elongation.',
      'Find spring constant k and its uncertainty S_m using least squares on loading data.',
    ],
    summaryLead:
      'Within a material’s elastic limit, elongation x is directly proportional to stretching force F (F = kx). Plotting F (vertical) against x (horizontal) yields a straight line through the origin whose slope equals the force constant k (in N/m).',
    diagramId: 'hooke-law',
    diagramCaption: 'Activity 7: Hooke’s Law apparatus measuring displacement x under loads F = mg for stainless steel and steel wire springs.',
    sections: [
      {
        heading: '1. Elastic Limit & Hooke’s Law',
        paragraphs: [
          'Elasticity is the ability of a body to return to its original size and shape after deforming stresses are removed. The maximum stress a body can withstand without permanent deformation is its elastic limit.',
          'When unloading curves retrace loading curves closely, the spring remained strictly within its elastic limit.',
        ],
        formulas: [
          {
            label: 'Hooke’s Law',
            equation: 'F = k · x   (where F = m · g)',
            variables: ['k = force/spring constant (N/m)', 'x = displacement from equilibrium (m)', 'g = 10 m/s² (specified in Activity 7 tables)'],
          },
        ],
        table: {
          title: 'Tables 7.1 & 7.3 Loading Data (g = 10 m/s², N = 5)',
          headers: ['Mass m (kg)', 'Load F = mg (N)', 'Stainless Spring x (m)', 'Steel Wire x (m)'],
          rows: [
            ['0.100', '1.0', '0.0060', '0.010'],
            ['0.200', '2.0', '0.0110', '0.020'],
            ['0.300', '3.0', '0.0165', '0.030'],
            ['0.400', '4.0', '0.0220', '0.040'],
            ['0.500', '5.0', '0.0270', '0.050'],
            ['Least-Squares k', '—', 'k = 188.6 ± 2.1 N/m', 'k = 100.0 ± 0.0 N/m'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Example: Least-Squares Force Constant k (Stainless Steel Spring)',
      given: ['N = 5', 'Σx = 0.0825 m', 'Σx² = 0.001642 m²', 'Σy = ΣF = 15.0 N', 'Σxy = 0.3005 N·m'],
      formula: 'k = m = [N(Σxy) − (Σx)(Σy)] / [N(Σx²) − (Σx)²]',
      steps: [
        { stepLabel: 'Step 1 — Denominator Δ', expression: 'Δ = 5(0.001642) − (0.0825)² = 0.008210 − 0.00680625' },
        { stepLabel: 'Step 2 — Simplify Δ', expression: 'Δ = 0.00140375' },
        { stepLabel: 'Step 3 — Numerator', expression: 'Num = 5(0.3005) − (0.0825)(15.0) = 1.5025 − 1.2375 = 0.2650' },
        { stepLabel: 'Step 4 — Force constant k', expression: 'k = 0.2650 / 0.00140375 = 188.78 ≈ 188.6 N/m' },
        { stepLabel: 'Step 5 — Intercept b', expression: 'b = [15.0 − 188.6(0.0825)] / 5 = −0.112 N' },
      ],
      finalAnswer: 'k = 188.6 ± 2.1 N/m (Stiffer than the 100 N/m steel wire spring)',
    },
    concreteExamples: [
      'Steel Wire Spring (p. 28): Exact linear spacing (1.0 N per 0.01 m) gives k = 100 N/m with S_m = 0 N/m.',
      'Loading vs. Unloading curves: Ideally identical because elastic springs return to the same position at equal loads.',
    ],
    examTraps: [
      'Using g = 9.8 m/s² when Activity 7 explicitly specifies g = 10 m/s² in Tables 7.1 and 7.3—always check the given g!',
      'Plotting x as y-axis and F as x-axis gives slope = 1/k instead of k! Standard F vs. x has slope = k.',
      'Keeping displacement x in cm instead of meters gives N/cm instead of N/m.',
    ],
    examFocus: [
      'Calculating k from least squares and interpreting the physical meaning of the F-vs-x slope.',
      'Definitions of elastic limit and permanent deformation.',
    ],
    keyTakeaways: [
      'Larger k means a stiffer spring (stainless steel k = 188.6 N/m > steel wire k = 100 N/m).',
      'Ideally, loading and unloading curves coincide within the elastic limit.',
    ],
    references: ['Lab Manual pp. 26–28: Activity No. 7 — Elasticity of Matter: Hooke’s Law'],
  },
  {
    id: 'lesson-8-torque',
    activityId: 8,
    activityLabel: 'Activity 8 · Torque',
    lessonNumber: 8,
    title: 'Activity 8: Torque & Simple Demonstration Balance',
    sourcePages: 'Pages 29–31',
    readMinutes: 8,
    objectives: [
      'Apply the rotational equilibrium condition Στ = 0 around a pivot fulcrum.',
      'Solve two simultaneous torque equations to find two unknown masses W₁ and W₂.',
      'Determine the mass M of a meter stick by offsetting the pivot from its center of gravity.',
    ],
    summaryLead:
      'For a body to stay in rotational equilibrium, the sum of counterclockwise torques equals the sum of clockwise torques (Στ = 0). By balancing unknown weights and then offsetting the fulcrum from the meter stick’s center of gravity (50 cm), you can weigh objects and even the meter stick itself.',
    diagramId: 'torque-balance',
    diagramCaption: 'Figure 8.1 & 8.3: Meter stick balanced on a triangular fulcrum; stick weight M acts at c.g. = 50 cm.',
    sections: [
      {
        heading: '1. Torque Equations & Center of Gravity',
        paragraphs: [
          'The weight of a uniform meter stick acts downward at its center of gravity (c.g. ≈ 50 cm). Every lever arm r is the distance from the force’s position to the fulcrum: r = |x − x_pivot|.',
        ],
        formulas: [
          {
            label: 'Rotational Equilibrium',
            equation: 'Στ_CCW = Στ_CW   ⇒   Σ (Wᵢ · |xᵢ − x_pivot|) = 0',
          },
          {
            label: 'Stick Mass M with Offset Pivot (e.g. x_pivot = 75 cm)',
            equation: 'M · |x_pivot − x_cg| = m_known · |x_known − x_pivot|',
          },
        ],
        table: {
          title: 'Activity 8 Experimental Positions & Results (c.g. = 50 cm)',
          headers: ['Setup', 'Pivot (cm)', 'Left Torque Term', 'Right Torque Term', 'Result'],
          rows: [
            ['Eq. 8.1 (W₁ & W₂)', '50.0', 'W₁(50 − 1) = 49W₁', 'W₂(82.5 − 50) = 32.5W₂', 'W₁ = 64.8 g (meas. 67 g)'],
            ['Eq. 8.2 (W₁ & W₂+50g)', '50.0', 'W₁(50 − 1) = 49W₁', '(W₂ + 50)(71.5 − 50) = 21.5(W₂ + 50)', 'W₂ = 97.7 g (meas. 100 g)'],
            ['Eq. 8.3 (Stick M & 300g)', '75.0', 'M(75 − 50) = 25M', '300(83.75 − 75) = 2625', 'M = 105.0 g (meas. 101.7 g)'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Example: Simultaneous Unknown Masses & Stick Mass M',
      given: [
        'c.g. = 50 cm, W₁ at 1 cm, W₂ at 82.5 cm, W₃ = W₂ + 50 g at 71.5 cm',
        'Offset balance: Pivot at 75 cm, 300 g mass at 83.75 cm',
      ],
      formula: '49 W₁ = 32.5 W₂  and  49 W₁ = 21.5(W₂ + 50) ;   M(75 − 50) = 300(83.75 − 75)',
      steps: [
        { stepLabel: 'Step 1 — Equate right-hand sides', expression: '32.5 W₂ = 21.5(W₂ + 50)' },
        { stepLabel: 'Step 2 — Expand parentheses', expression: '32.5 W₂ = 21.5 W₂ + 1,075' },
        { stepLabel: 'Step 3 — Solve for W₂', expression: '11.0 W₂ = 1,075  ⇒  W₂ = 97.73 g' },
        { stepLabel: 'Step 4 — Back-substitute for W₁', expression: 'W₁ = (32.5 / 49)(97.73) = 64.82 g' },
        { stepLabel: 'Step 5 — Stick mass torque equation', expression: 'M(75 − 50) = 300(83.75 − 75)' },
        { stepLabel: 'Step 6 — Solve for stick mass M', expression: '25 M = 2,625  ⇒  M = 2,625 / 25 = 105.0 g' },
      ],
      finalAnswer: 'W₁ = 64.8 g | W₂ = 97.7 g | Meter stick M = 105.0 g',
    },
    concreteExamples: [
      'Percentage Difference Check (p. 31): Stick M = 105 g vs. measured 101.70 g gives |101.70 − 105| / 101.70 × 100 = 3.24%.',
    ],
    examTraps: [
      'Using the ruler mark (e.g. 82.5 cm) as the lever arm instead of subtracting the pivot position (82.5 − 50 = 32.5 cm)!',
      'Forgetting the meter stick’s own weight M at the 50 cm mark whenever the pivot is NOT at the center of gravity.',
    ],
    examFocus: [
      'Computing lever arms relative to the pivot: r = |position − pivot|.',
      'Solving simultaneous torque equations and stick-mass equilibrium.',
    ],
    keyTakeaways: [
      'Lever arm is always distance from the fulcrum, never the raw meter-stick mark (unless pivot = 0).',
      'At equilibrium, sum of CCW torques equals sum of CW torques.',
    ],
    references: ['Lab Manual pp. 29–31: Activity No. 8 — Torque: Simple Demonstration Balance'],
  },
  {
    id: 'lesson-9-shm',
    activityId: 9,
    activityLabel: 'Activity 9 · Pendulum SHM',
    lessonNumber: 9,
    title: 'Activity 9: Simple Harmonic Motion (Simple Pendulum)',
    sourcePages: 'Pages 32–34',
    readMinutes: 8,
    objectives: [
      'Define a complete cycle/vibration and total pendulum length L = L_s + D/2.',
      'Calculate period T from 50-oscillation timing and linearize T² = (4π²/g)L.',
      'Compute experimental gravity g from the least-squares slope of T² vs. L.',
    ],
    summaryLead:
      'For small angular displacements (~5°), a simple pendulum executes simple harmonic motion with period T = 2π√(L/g). Squaring both sides gives T² = (4π²/g)L, so plotting T² (y) versus length L (x) produces a straight line with slope m = 4π²/g.',
    diagramId: 'pendulum',
    diagramCaption: 'Figure 9.1: Simple Pendulum showing total length L = L_s + D/2 and one full cycle (0 → A → 0 → −A → 0).',
    sections: [
      {
        heading: '1. Pendulum Period & Total Length',
        paragraphs: [
          'Total length L is measured from the suspension point to the center of mass of the spherical bob: L = string length L_s + radius D/2. One complete vibration is a full round trip (A → 0 → −A → 0 → A); going from −A to A is only a half-cycle.',
        ],
        formulas: [
          {
            label: 'Pendulum Period & Linearized Form',
            equation: 'T = 2π √(L / g)   ⇒   T² = (4π² / g) · L',
          },
          {
            label: 'Gravity g from T²-vs-L Slope',
            equation: 'slope m = 4π² / g   ⇒   g = 4π² / m',
          },
        ],
        table: {
          title: 'Table 9.1 Pendulum Data (Bob Diameter D = 3.84 cm, 50 Cycles)',
          headers: ['Length L (cm)', 'L² (cm²)', 't₅₀ (s)', 'Period T = t₅₀/50 (s)', 'T² (s²)', 'L·T²'],
          rows: [
            ['120', '14,400', '109.16', '2.1832', '4.7664', '571.96'],
            ['100', '10,000', '99.02', '1.9804', '3.9220', '392.20'],
            ['80', '6,400', '87.80', '1.7560', '3.0835', '246.68'],
            ['60', '3,600', '74.14', '1.4828', '2.1987', '131.92'],
            ['40', '1,600', '58.37', '1.1674', '1.3628', '54.51'],
            ['20', '400', '43.40', '0.8680', '0.7534', '15.07'],
            ['Sums (N = 6)', 'ΣL = 420', 'ΣL² = 36,400', '—', 'ΣT² = 16.0868', 'Σ(L·T²) = 1,412.35'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Example: Computing g from Least-Squares Slope of T² vs. L',
      given: ['N = 6', 'ΣL = 420 cm', 'ΣL² = 36,400 cm²', 'ΣT² = 16.0868 s²', 'Σ(L·T²) = 1,412.35 cm·s²'],
      formula: 'm = [NΣ(LT²) − (ΣL)(ΣT²)] / [NΣL² − (ΣL)²] ;   g = 4π² / m',
      steps: [
        { stepLabel: 'Step 1 — Compute Δ', expression: 'Δ = 6(36,400) − (420)² = 218,400 − 176,400 = 42,000' },
        { stepLabel: 'Step 2 — Compute numerator', expression: 'Num = 6(1,412.35) − (420)(16.0868) = 8,474.10 − 6,756.46 = 1,717.64' },
        { stepLabel: 'Step 3 — Slope m', expression: 'm = 1,717.64 / 42,000 = 0.04090 s²/cm' },
        { stepLabel: 'Step 4 — Solve for g (cm/s²)', expression: 'g = 4π² / 0.04090 = 39.4784 / 0.04090 = 965.24 cm/s²' },
        { stepLabel: 'Step 5 — Convert to m/s²', expression: 'g = 9.65 m/s²  (% diff vs 980 cm/s² = 1.50%)' },
      ],
      finalAnswer: 'slope = 0.04090 s²/cm | g = 965.2 cm/s² (9.65 m/s²)',
    },
    concreteExamples: [
      'Period from 50 cycles: At L = 120 cm, t₅₀ = 109.16 s ⇒ T = 109.16 / 50 = 2.1832 s ⇒ T² = 4.7664 s².',
    ],
    examTraps: [
      'Measuring string length only instead of L = L_string + D/2 (half the bob diameter)!',
      'Counting half a swing (−A to A) as 1 full cycle instead of a round trip (−A → A → −A).',
      'Unit mismatch in g = 4π² / m: If L is in cm, slope is in s²/cm, so g comes out in cm/s² (compare to 980 cm/s², NOT 9.8!).',
    ],
    examFocus: [
      'Finding T = t₅₀ / 50, computing T² vs. L slope, and extracting g = 4π² / slope.',
      'Checking unit consistency (cm/s² vs m/s²).',
    ],
    keyTakeaways: [
      'Pendulum period depends on length L and gravity g, NOT on bob mass (for small angles ~5°).',
      'Slope of T² vs. L equals 4π²/g.',
    ],
    references: ['Lab Manual pp. 32–34: Activity No. 9 — Simple Harmonic Motion'],
  },
  {
    id: 'lesson-10-density',
    activityId: 10,
    activityLabel: 'Activity 10 · Density',
    lessonNumber: 10,
    title: 'Activity 10: Density of Solids (Direct Measurement & Archimedes’ Principle)',
    sourcePages: 'Pages 35–37',
    readMinutes: 8,
    objectives: [
      'Determine solid volume via geometry, water displacement, and Archimedes’ Principle.',
      'Apply buoyancy readings (R₁, R₂ for heavy solids; R₁, R₂, R₃ with sinker for light solids).',
      'Compute mass density ρ = m/V and relative density RD = ρ_solid / ρ_water.',
    ],
    summaryLead:
      'Archimedes’ Principle states that a submerged body experiences an upward buoyant force equal to the weight of displaced fluid. For solids denser than water, lost weight (R₁ − R₂) gives displaced water volume; for solids lighter than water, a sinker pulls the solid underwater so (R₂ − R₃) isolates the buoyant force on the light solid.',
    diagramId: 'archimedes',
    diagramCaption: 'Figure 10.1 & 10.2: Spring-balance readings for heavy solids (R₁, R₂) and light solids using a sinker (R₁, R₂, R₃).',
    sections: [
      {
        heading: '1. Direct Measurement vs. Archimedes’ Principle',
        paragraphs: [
          'Regular shapes allow direct volume calculation (block V = lwh, cylinder V = πr²h). Irregular heavy solids displace their exact volume in a graduated beaker. Archimedes’ Principle finds volume indirectly via buoyancy:',
        ],
        formulas: [
          {
            label: 'Density & Relative Density',
            equation: 'ρ = m / V ,     RD = ρ_solid / ρ_water   (ρ_water = 1.00 g/cm³)',
          },
          {
            label: 'Archimedes — Heavier than Water',
            equation: 'V = (R₁ − R₂) / ρ_water ,     ρ = R₁ / (R₁ − R₂) · ρ_water',
            variables: ['R₁ = weight/mass reading in air', 'R₂ = apparent reading submerged in water'],
          },
          {
            label: 'Archimedes — Lighter than Water (with Sinker)',
            equation: 'V = (R₂ − R₃) / ρ_water ,     ρ = R₁ / (R₂ − R₃) · ρ_water',
            variables: ['R₁ = light solid in air', 'R₂ = light solid in air + sinker in water', 'R₃ = both submerged'],
          },
        ],
        table: {
          title: 'Activity 10 Summary: Measured vs. Standard Densities (g/cm³)',
          headers: ['Material', 'Direct ρ (g/cm³)', 'Archimedes ρ (g/cm³)', 'Standard ρ (g/cm³)'],
          rows: [
            ['Styrofoam', '0.0088', '0.015', '0.01'],
            ['Cork', '0.049', '0.031', '0.12'],
            ['Bamboo', '0.19', '0.17', '0.50'],
            ['Wood', '0.50', '0.81', '0.70'],
            ['Aluminum', '1.90', '2.00', '2.70'],
            ['Brass', '2.13', '2.00', '8.40'],
            ['Rock (Granite)', '2.44', '2.50', '2.65'],
          ],
        },
      },
    ],
    workedLadder: {
      title: 'Manual Examples: Direct Cylinder Density & Archimedes Light-Solid Density',
      given: [
        'Aluminum cylinder: r = 2.00 cm, h = 9.48 cm, mass m = 226.4 g',
        'Wood (lighter than water, using sinker): R₁ = 20 g, R₂ = 105 g, R₃ = 80.3 g',
      ],
      formula: 'V_cyl = π r² h ;   ρ = m / V ;   ρ_light = [ R₁ / (R₂ − R₃) ] · ρ_water',
      steps: [
        { stepLabel: 'Step 1 — Direct cylinder volume (Al)', expression: 'V = π(2.00 cm)²(9.48 cm) = 119.13 cm³' },
        { stepLabel: 'Step 2 — Aluminum direct density', expression: 'ρ_Al = 226.4 g / 119.13 cm³ = 1.90 g/cm³' },
        { stepLabel: 'Step 3 — Archimedes wood buoyant loss', expression: 'Buoyant loss = R₂ − R₃ = 105 − 80.3 = 24.7 g' },
        { stepLabel: 'Step 4 — Archimedes wood density', expression: 'ρ_wood = (20 g / 24.7 g) × 1.00 g/cm³ = 0.81 g/cm³' },
        { stepLabel: 'Step 5 — Relative density (Wood)', expression: 'RD = 0.81 / 1.00 = 0.81 (dimensionless)' },
      ],
      finalAnswer: 'Direct ρ_Al = 1.90 g/cm³ | Archimedes ρ_wood = 0.81 g/cm³ (RD = 0.81)',
    },
    concreteExamples: [
      'Irregular Rock Displacement (p. 36): Rock displaces 90 mL (= 90 cm³) of water and has mass 220 g ⇒ ρ = 220 / 90 = 2.44 g/cm³.',
      'Aluminum % Difference (p. 37): |2.70 − 2.00| / 2.70 × 100 = 25.93%.',
    ],
    examTraps: [
      'Subtracting R₁ − R₃ instead of R₂ − R₃ for a light solid! Using R₁ − R₃ wrongly includes the sinker’s own buoyant force.',
      'Adding units to Relative Density (RD): RD is a dimensionless ratio (ρ_solid / ρ_water).',
      'Using diameter instead of radius in V = πr²h!',
    ],
    examFocus: [
      'Identifying R₁, R₂, and R₃ in Figure 10.2 and computing ρ = R₁/(R₂ − R₃).',
      'Direct regular volume formulas (lwh, πr²h) and water displacement.',
    ],
    keyTakeaways: [
      'Heavy solids: ρ = R₁ / (R₁ − R₂) · ρ_water.',
      'Light solids with sinker: ρ = R₁ / (R₂ − R₃) · ρ_water.',
    ],
    references: ['Lab Manual pp. 35–37: Activity No. 10 — Density of Solids'],
  },
];
