import { DataTableCell, GeneratedProblemInstance, ProblemAnswerField, ProblemTemplate } from '../types/study';

function roundTo(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

function fmt(val: number, decimals = 2): string {
  return roundTo(val, decimals).toFixed(decimals);
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildLeastSquaresInstance(
  n: number,
  sumX: number,
  sumY: number,
  sumX2: number,
  sumXY: number,
  xUnit: string,
  yUnit: string,
  contextDesc: string,
  decimals = 4,
  dataTable?: GeneratedProblemInstance['dataTable'],
  extraAnswerFields: ProblemAnswerField[] = [],
  practiceGivenList?: string[]
): GeneratedProblemInstance {
  const delta = n * sumX2 - sumX * sumX;
  const numM = n * sumXY - sumX * sumY;
  const m = numM / delta;
  const numB = sumY * sumX2 - sumX * sumXY;
  const b = numB / delta;

  return {
    prompt: contextDesc,
    givenList: [
      `N = ${n} data points`,
      `Σxᵢ = ${sumX} ${xUnit}`,
      `Σyᵢ = ${sumY} ${yUnit}`,
      `Σxᵢ² = ${sumX2} ${xUnit}²`,
      `Σxᵢyᵢ = ${sumXY} ${xUnit}·${yUnit}`,
    ],
    practiceGivenList,
    dataTable,
    answerFields: [
      ...extraAnswerFields,
      {
        key: 'm',
        label: 'Slope (m)',
        unit: `${yUnit}/${xUnit}`,
        expectedValue: roundTo(m, decimals),
        tolerance: Math.max(0.002, Math.abs(m) * 0.03),
        decimals,
      },
      {
        key: 'b',
        label: 'y-Intercept (b)',
        unit: yUnit,
        expectedValue: roundTo(b, decimals),
        tolerance: Math.max(0.01, Math.abs(b) * 0.05),
        decimals,
      },
    ],
    ladders: [
      {
        title: 'Least Squares Regression — Δ, Slope m, and Intercept b',
        given: [`N = ${n}`, `Σx = ${sumX}`, `Σy = ${sumY}`, `Σx² = ${sumX2}`, `Σxy = ${sumXY}`],
        formula: 'Δ = N(Σx²) − (Σx)² ;   m = [N(Σxy) − (Σx)(Σy)] / Δ ;   b = [(Σy)(Σx²) − (Σx)(Σxy)] / Δ',
        steps: [
          { stepLabel: 'Step 1 — Compute Δ', expression: `Δ = ${n}(${sumX2}) − (${sumX})²` },
          { stepLabel: 'Step 2 — Evaluate Δ', expression: `Δ = ${fmt(n * sumX2, 2)} − ${fmt(sumX * sumX, 2)} = ${fmt(delta, 2)}` },
          { stepLabel: 'Step 3 — Slope numerator', expression: `Num_m = ${n}(${sumXY}) − (${sumX})(${sumY})` },
          { stepLabel: 'Step 4 — Simplify numerator', expression: `Num_m = ${fmt(n * sumXY, 2)} − ${fmt(sumX * sumY, 2)} = ${fmt(numM, 2)}` },
          { stepLabel: 'Step 5 — Divide by Δ for m', expression: `m = ${fmt(numM, 2)} / ${fmt(delta, 2)} = ${fmt(m, decimals)} ${yUnit}/${xUnit}` },
          { stepLabel: 'Step 6 — Intercept numerator', expression: `Num_b = (${sumY})(${sumX2}) − (${sumX})(${sumXY})` },
          { stepLabel: 'Step 7 — Simplify numerator', expression: `Num_b = ${fmt(sumY * sumX2, 2)} − ${fmt(sumX * sumXY, 2)} = ${fmt(numB, 2)}` },
          { stepLabel: 'Step 8 — Divide by Δ for b', expression: `b = ${fmt(numB, 2)} / ${fmt(delta, 2)} = ${fmt(b, decimals)} ${yUnit}` },
        ],
        finalAnswer: `y = ${fmt(b, decimals)} + ${fmt(m, decimals)}x`,
      },
    ],
  };
}

function buildLengthInstance(
  S: number,
  nVernier: number,
  fixedMm: number,
  coincidingLine: number,
  sleeveMm: number,
  thimbleDiv: number,
  interpMm: number
): GeneratedProblemInstance {
  const lcVernier = roundTo(S / nVernier, 3);
  const vernierReading = roundTo(fixedMm + lcVernier * coincidingLine, 3);
  const lcMicro = 0.01;
  const microReading = roundTo(sleeveMm + thimbleDiv * lcMicro + interpMm, 3);
  const pctDiff = roundTo((Math.abs(vernierReading - microReading) / microReading) * 100, 2);

  return {
    prompt:
      'Determine the Vernier caliper reading, the Micrometer caliper reading (pitch = 0.5 mm, 50 thimble divisions), and the percentage difference between them (using Micrometer as the reference value).',
    givenList: [
      `Vernier: smallest fixed division S = ${S} mm, vernier divisions n = ${nVernier}`,
      `Vernier scale: fixed mark before zero = ${fixedMm.toFixed(1)} mm, coinciding vernier mark = ${coincidingLine}`,
      `Micrometer: sleeve reading = ${sleeveMm.toFixed(2)} mm, thimble mark = ${thimbleDiv}, interpolation = ${interpMm.toFixed(3)} mm`,
    ],
    dataTable: {
      title: 'Instrument Scale Readings',
      headers: ['Instrument', 'Scale / Pitch', 'Subdivisions', 'Main / Sleeve Mark', 'Coinciding / Thimble', 'Interp'],
      rows: [
        ['Vernier Caliper', `${S} mm/div`, `${nVernier} vernier div`, `${fixedMm.toFixed(1)} mm`, `k = ${coincidingLine}`, '—'],
        ['Micrometer Caliper', '0.50 mm pitch', '50 thimble div', `${sleeveMm.toFixed(2)} mm`, `${thimbleDiv} div`, `+${interpMm.toFixed(3)} mm`],
      ],
    },
    answerFields: [
      { key: 'vernier', label: 'Vernier Reading', unit: 'mm', expectedValue: vernierReading, tolerance: 0.02, decimals: 2 },
      { key: 'micro', label: 'Micrometer Reading', unit: 'mm', expectedValue: microReading, tolerance: 0.005, decimals: 3 },
      { key: 'pct', label: '% Difference', unit: '%', expectedValue: pctDiff, tolerance: 0.2, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Part A — Vernier Caliper Reading',
        given: [`S = ${S} mm`, `n = ${nVernier}`, `Fixed = ${fixedMm.toFixed(1)} mm`, `k = ${coincidingLine}`],
        formula: 'LC = S / n ;   Final = Fixed + (LC × k)',
        steps: [
          { stepLabel: 'Step 1 — Least Count', expression: `LC = ${S} mm / ${nVernier} = ${lcVernier} mm` },
          { stepLabel: 'Step 2 — Vernier fractional part', expression: `Vernier = ${lcVernier} mm × ${coincidingLine} = ${fmt(lcVernier * coincidingLine, 2)} mm` },
          { stepLabel: 'Step 3 — Total Vernier reading', expression: `Final = ${fixedMm.toFixed(1)} mm + ${fmt(lcVernier * coincidingLine, 2)} mm = ${fmt(vernierReading, 2)} mm` },
        ],
        finalAnswer: `Vernier Reading = ${fmt(vernierReading, 2)} mm`,
      },
      {
        title: 'Part B — Micrometer Reading & Percentage Difference',
        given: [`Sleeve = ${sleeveMm.toFixed(2)} mm`, `Thimble = ${thimbleDiv} × 0.01 mm`, `Interp = ${interpMm.toFixed(3)} mm`],
        formula: 'Micro = Sleeve + (Thimble × 0.01) + Interp ;   % diff = |Ref − Exp| / Ref × 100',
        steps: [
          { stepLabel: 'Step 1 — Thimble contribution', expression: `Thimble = ${thimbleDiv} × 0.01 mm = ${fmt(thimbleDiv * 0.01, 2)} mm` },
          { stepLabel: 'Step 2 — Sum micrometer scales', expression: `Micro = ${sleeveMm.toFixed(2)} + ${fmt(thimbleDiv * 0.01, 2)} + ${interpMm.toFixed(3)}` },
          { stepLabel: 'Step 3 — Final Micrometer reading', expression: `Micro = ${fmt(microReading, 3)} mm` },
          { stepLabel: 'Step 4 — Percentage difference', expression: `% diff = |${fmt(microReading, 3)} − ${fmt(vernierReading, 2)}| / ${fmt(microReading, 3)} × 100` },
          { stepLabel: 'Step 5 — Evaluate % difference', expression: `% diff = ${fmt(pctDiff, 2)}%` },
        ],
        finalAnswer: `Micrometer = ${fmt(microReading, 3)} mm | % diff = ${fmt(pctDiff, 2)}%`,
      },
    ],
  };
}

function buildTwoVectorInstance(fA: number, thetaA: number, fB: number, thetaB: number): GeneratedProblemInstance {
  // Law of cosines with triangle interior angle between head-to-tail vectors:
  // Tail-to-tail angle diff = |thetaA - thetaB|; interior angle C = 180 - tailToTail (if <=180)
  const rawDiff = Math.abs(thetaA - thetaB) % 360;
  const tailAngle = rawDiff > 180 ? 360 - rawDiff : rawDiff;
  const interiorC = 180 - tailAngle;
  const radC = (interiorC * Math.PI) / 180;
  const rSq = fA * fA + fB * fB - 2 * fA * fB * Math.cos(radC);
  const R = Math.sqrt(rSq);
  // Law of sines / cosines check for angle alpha opposite fB (handles obtuse alpha cleanly)
  const sinAlpha = (fB * Math.sin(radC)) / R;
  const acuteAlpha = (Math.asin(Math.min(1, Math.max(-1, sinAlpha))) * 180) / Math.PI;
  const alpha = fB * fB > rSq + fA * fA ? 180 - acuteAlpha : acuteAlpha;

  // Exact vector check for standard angle
  const rx = fA * Math.cos((thetaA * Math.PI) / 180) + fB * Math.cos((thetaB * Math.PI) / 180);
  const ry = fA * Math.sin((thetaA * Math.PI) / 180) + fB * Math.sin((thetaB * Math.PI) / 180);
  let thetaR = (Math.atan2(ry, rx) * 180) / Math.PI;
  if (thetaR < 0) thetaR += 360;

  return {
    prompt:
      'Using the Law of Cosines and Law of Sines, compute the magnitude R of the resultant of two concurrent forces F_A and F_B, and find the interior triangle angle α opposite F_B (along with the standard direction θ_R).',
    givenList: [
      `F_A = ${fA} N at ${thetaA}°`,
      `F_B = ${fB} N at ${thetaB}°`,
      `Angle between tails = ${tailAngle}° → Triangle interior angle C = 180° − ${tailAngle}° = ${interiorC}°`,
    ],
    dataTable: {
      title: 'Force Table Input Vectors',
      headers: ['Force Vector', 'Magnitude (N)', 'Standard Angle θ (°)'],
      rows: [
        ['F_A', String(fA), `${thetaA}°`],
        ['F_B', String(fB), `${thetaB}°`],
      ],
    },
    answerFields: [
      { key: 'R', label: 'Resultant Magnitude (R)', unit: 'N', expectedValue: roundTo(R, 2), tolerance: 1.5, decimals: 2 },
      { key: 'alpha', label: 'Triangle Angle α (opp. F_B)', unit: 'deg', expectedValue: roundTo(alpha, 2), tolerance: 0.8, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Two-Vector Resultant via Law of Cosines & Law of Sines',
        given: [`F_A = ${fA} N`, `F_B = ${fB} N`, `Interior angle C = ${interiorC}°`],
        formula: 'R = √(F_A² + F_B² − 2·F_A·F_B·cos C) ;   sin(α) / F_B = sin(C) / R',
        steps: [
          { stepLabel: 'Step 1 — Substitute into Law of Cosines', expression: `R = √(${fA}² + ${fB}² − 2(${fA})(${fB}) cos ${interiorC}°)` },
          { stepLabel: 'Step 2 — Evaluate squared terms', expression: `R = √(${fA * fA} + ${fB * fB} − ${fmt(2 * fA * fB * Math.cos(radC), 2)})` },
          { stepLabel: 'Step 3 — Simplify inside root', expression: `R = √${fmt(rSq, 2)}` },
          { stepLabel: 'Step 4 — Resultant magnitude R', expression: `R = ${fmt(R, 2)} N` },
          { stepLabel: 'Step 5 — Apply Law of Sines for α', expression: `sin α = (${fB} · sin ${interiorC}°) / ${fmt(R, 2)}` },
          { stepLabel: 'Step 6 — Inverse sine for α', expression: `α = sin⁻¹(${fmt(sinAlpha, 4)}) = ${fmt(alpha, 2)}°` },
          { stepLabel: 'Step 7 — Standard direction θ_R', expression: `θ_R = ${fmt(thetaR, 2)}°` },
        ],
        finalAnswer: `R = ${fmt(R, 2)} N | α = ${fmt(alpha, 2)}° (θ_R = ${fmt(thetaR, 2)}°)`,
      },
    ],
  };
}

function buildThreeVectorInstance(
  f1: number,
  t1: number,
  f2: number,
  t2: number,
  f3: number,
  t3: number
): GeneratedProblemInstance {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const f1x = f1 * Math.cos(toRad(t1));
  const f1y = f1 * Math.sin(toRad(t1));
  const f2x = f2 * Math.cos(toRad(t2));
  const f2y = f2 * Math.sin(toRad(t2));
  const f3x = f3 * Math.cos(toRad(t3));
  const f3y = f3 * Math.sin(toRad(t3));

  const rx = f1x + f2x + f3x;
  const ry = f1y + f2y + f3y;
  const fr = Math.sqrt(rx * rx + ry * ry);
  let thetaR = (Math.atan2(ry, rx) * 180) / Math.PI;
  if (thetaR < 0) thetaR += 360;
  const thetaE = (thetaR + 180) % 360;

  return {
    prompt:
      'Use the Component Method to complete the force-resolution table (Fₓ, Fᵧ, and sums F_Rx, F_Ry), then find the resultant magnitude F_R and standard resultant angle θ_R (0°–360°).',
    givenList: [`F₁ = ${f1} N at ${t1}°`, `F₂ = ${f2} N at ${t2}°`, `F₃ = ${f3} N at ${t3}°`],
    dataTable: {
      title: 'Component Method Resolution Table (Calculate Fₓ, Fᵧ & Totals)',
      headers: ['Force Vector', 'Magnitude (N)', 'Direction θ (°)', 'Fₓ = F cos θ (N)', 'Fᵧ = F sin θ (N)'],
      rows: [
        ['F₁', String(f1), `${t1}°`, { inputKey: 'f1x', exampleValue: fmt(f1x, 2), placeholder: 'F₁ₓ', decimals: 2 }, { inputKey: 'f1y', exampleValue: fmt(f1y, 2), placeholder: 'F₁ᵧ', decimals: 2 }],
        ['F₂', String(f2), `${t2}°`, { inputKey: 'f2x', exampleValue: fmt(f2x, 2), placeholder: 'F₂ₓ', decimals: 2 }, { inputKey: 'f2y', exampleValue: fmt(f2y, 2), placeholder: 'F₂ᵧ', decimals: 2 }],
        ['F₃', String(f3), `${t3}°`, { inputKey: 'f3x', exampleValue: fmt(f3x, 2), placeholder: 'F₃ₓ', decimals: 2 }, { inputKey: 'f3y', exampleValue: fmt(f3y, 2), placeholder: 'F₃ᵧ', decimals: 2 }],
        ['Totals (F_Rx, F_Ry)', '—', '—', { inputKey: 'rx', exampleValue: fmt(rx, 2), placeholder: 'ΣFₓ', decimals: 2 }, { inputKey: 'ry', exampleValue: fmt(ry, 2), placeholder: 'ΣFᵧ', decimals: 2 }],
      ],
    },
    answerFields: [
      { key: 'f1x', label: 'F₁ₓ', unit: 'N', expectedValue: roundTo(f1x, 2), tolerance: 0.6, decimals: 2 },
      { key: 'f1y', label: 'F₁ᵧ', unit: 'N', expectedValue: roundTo(f1y, 2), tolerance: 0.6, decimals: 2 },
      { key: 'f2x', label: 'F₂ₓ', unit: 'N', expectedValue: roundTo(f2x, 2), tolerance: 0.6, decimals: 2 },
      { key: 'f2y', label: 'F₂ᵧ', unit: 'N', expectedValue: roundTo(f2y, 2), tolerance: 0.6, decimals: 2 },
      { key: 'f3x', label: 'F₃ₓ', unit: 'N', expectedValue: roundTo(f3x, 2), tolerance: 0.6, decimals: 2 },
      { key: 'f3y', label: 'F₃ᵧ', unit: 'N', expectedValue: roundTo(f3y, 2), tolerance: 0.6, decimals: 2 },
      { key: 'rx', label: 'F_Rx (ΣFₓ)', unit: 'N', expectedValue: roundTo(rx, 2), tolerance: 1.0, decimals: 2 },
      { key: 'ry', label: 'F_Ry (ΣFᵧ)', unit: 'N', expectedValue: roundTo(ry, 2), tolerance: 1.0, decimals: 2 },
      { key: 'fr', label: 'Resultant Magnitude (F_R)', unit: 'N', expectedValue: roundTo(fr, 2), tolerance: 1.5, decimals: 2 },
      { key: 'thetaR', label: 'Resultant Angle (θ_R)', unit: 'deg', expectedValue: roundTo(thetaR, 2), tolerance: 1.0, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Component Method — Resolve, Sum, and Recombine',
        given: [`F₁ = ${f1} N ∠ ${t1}°`, `F₂ = ${f2} N ∠ ${t2}°`, `F₃ = ${f3} N ∠ ${t3}°`],
        formula: 'F_Rx = ΣFᵢ cos θᵢ ;   F_Ry = ΣFᵢ sin θᵢ ;   F_R = √(F_Rx² + F_Ry²)',
        steps: [
          { stepLabel: 'Step 1 — Resolve F₁', expression: `F₁ₓ = ${f1} cos ${t1}° = ${fmt(f1x, 2)} N ,   F₁ᵧ = ${f1} sin ${t1}° = ${fmt(f1y, 2)} N` },
          { stepLabel: 'Step 2 — Resolve F₂', expression: `F₂ₓ = ${f2} cos ${t2}° = ${fmt(f2x, 2)} N ,   F₂ᵧ = ${f2} sin ${t2}° = ${fmt(f2y, 2)} N` },
          { stepLabel: 'Step 3 — Resolve F₃', expression: `F₃ₓ = ${f3} cos ${t3}° = ${fmt(f3x, 2)} N ,   F₃ᵧ = ${f3} sin ${t3}° = ${fmt(f3y, 2)} N` },
          { stepLabel: 'Step 4 — Sum x-components', expression: `F_Rx = ${fmt(f1x, 2)} + (${fmt(f2x, 2)}) + (${fmt(f3x, 2)}) = ${fmt(rx, 2)} N` },
          { stepLabel: 'Step 5 — Sum y-components', expression: `F_Ry = ${fmt(f1y, 2)} + (${fmt(f2y, 2)}) + (${fmt(f3y, 2)}) = ${fmt(ry, 2)} N` },
          { stepLabel: 'Step 6 — Resultant magnitude', expression: `F_R = √((${fmt(rx, 2)})² + (${fmt(ry, 2)})²) = ${fmt(fr, 2)} N` },
          { stepLabel: 'Step 7 — Quadrant-adjusted angle', expression: `θ_R = ${fmt(thetaR, 2)}°   (Equilibrant θ_E = ${fmt(thetaE, 2)}°)` },
        ],
        finalAnswer: `F_R = ${fmt(fr, 2)} N at ${fmt(thetaR, 2)}°`,
      },
    ],
  };
}

function buildProjectileInstance(Y: number, X: number, tMeasured: number): GeneratedProblemInstance {
  const g = 9.8;
  const gExp = (2 * Y) / (tMeasured * tMeasured);
  const tTheo = Math.sqrt((2 * Y) / g);
  const v0 = X / tTheo;
  const vy = -g * tTheo;
  const vImpact = Math.sqrt(v0 * v0 + vy * vy);
  const angle = (Math.atan2(vy, v0) * 180) / Math.PI;

  return {
    prompt:
      'A marble rolls horizontally off a table of height Y and lands at horizontal distance X. Meanwhile, a second marble dropped vertically takes measured time t_meas. Compute: (1) experimental g from t_meas, (2) theoretical fall time t_theo using g = 9.8 m/s², (3) horizontal launch speed v₀, and (4) impact speed v just before hitting the floor.',
    givenList: [`Table height Y = ${Y.toFixed(3)} m`, `Horizontal range X = ${X.toFixed(3)} m`, `Measured drop time t_meas = ${tMeasured.toFixed(2)} s`, 'Standard g = 9.8 m/s²'],
    answerFields: [
      { key: 'gExp', label: 'Experimental g', unit: 'm/s²', expectedValue: roundTo(gExp, 2), tolerance: 0.1, decimals: 2 },
      { key: 'tTheo', label: 'Theoretical Time (t)', unit: 's', expectedValue: roundTo(tTheo, 3), tolerance: 0.01, decimals: 3 },
      { key: 'v0', label: 'Launch Speed (v₀)', unit: 'm/s', expectedValue: roundTo(v0, 2), tolerance: 0.05, decimals: 2 },
      { key: 'vImpact', label: 'Impact Speed (v)', unit: 'm/s', expectedValue: roundTo(vImpact, 2), tolerance: 0.08, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Projectile Kinematics — Experimental g, Time, v₀ & Impact Velocity',
        given: [`Y = ${Y.toFixed(3)} m`, `X = ${X.toFixed(3)} m`, `t_meas = ${tMeasured.toFixed(2)} s`, `g = 9.8 m/s²`],
        formula: 'g_exp = 2Y / t_meas² ;   t = √(2Y / g) ;   v₀ = X / t ;   v = √(v₀² + (−gt)²)',
        steps: [
          { stepLabel: 'Step 1 — Experimental g', expression: `g_exp = 2(${Y.toFixed(3)}) / (${tMeasured.toFixed(2)})² = ${fmt(2 * Y, 4)} / ${fmt(tMeasured * tMeasured, 4)} = ${fmt(gExp, 2)} m/s²` },
          { stepLabel: 'Step 2 — Theoretical time t', expression: `t = √(2 × ${Y.toFixed(3)} / 9.8) = √${fmt((2 * Y) / g, 4)} = ${fmt(tTheo, 3)} s` },
          { stepLabel: 'Step 3 — Horizontal velocity v₀', expression: `v₀ = vₓ = ${X.toFixed(3)} m / ${fmt(tTheo, 3)} s = ${fmt(v0, 2)} m/s` },
          { stepLabel: 'Step 4 — Vertical impact velocity vᵧ', expression: `vᵧ = −(9.8 m/s²)(${fmt(tTheo, 3)} s) = ${fmt(vy, 3)} m/s` },
          { stepLabel: 'Step 5 — Total impact speed v', expression: `v = √((${fmt(v0, 2)})² + (${fmt(vy, 3)})²) = ${fmt(vImpact, 2)} m/s` },
          { stepLabel: 'Step 6 — Impact angle θ', expression: `θ = tan⁻¹(${fmt(vy, 3)} / ${fmt(v0, 2)}) = ${fmt(angle, 1)}°` },
        ],
        finalAnswer: `g_exp = ${fmt(gExp, 2)} m/s² | t = ${fmt(tTheo, 3)} s | v₀ = ${fmt(v0, 2)} m/s | v = ${fmt(vImpact, 2)} m/s at ${fmt(angle, 1)}°`,
      },
    ],
  };
}

function buildAtwoodInstance(deltaY: number, T: number, M1: number, M2: number): GeneratedProblemInstance {
  const aExp = (2 * deltaY) / (T * T);
  const ratio = (M1 - M2) / (M1 + M2);
  const aTheo = 9.8 * ratio;

  return {
    prompt:
      'In a Simple Atwood’s Machine experiment, mass M₁ falls from rest through vertical distance Δy in average time T. Compute: (1) experimental acceleration a_exp, (2) dimensionless mass ratio x = (M₁ − M₂)/(M₁ + M₂), and (3) ideal theoretical acceleration a_theo (neglecting pulley inertia, g = 9.8 m/s²).',
    givenList: [`M₁ = ${M1} g`, `M₂ = ${M2} g`, `Vertical fall Δy = ${deltaY.toFixed(2)} m`, `Average fall time T = ${T.toFixed(2)} s`],
    answerFields: [
      { key: 'aExp', label: 'Experimental a', unit: 'm/s²', expectedValue: roundTo(aExp, 2), tolerance: 0.04, decimals: 2 },
      { key: 'ratio', label: 'Mass Ratio x', unit: '', expectedValue: roundTo(ratio, 3), tolerance: 0.005, decimals: 3 },
      { key: 'aTheo', label: 'Theoretical a', unit: 'm/s²', expectedValue: roundTo(aTheo, 2), tolerance: 0.04, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Atwood’s Machine — Kinematic vs. Dynamic Acceleration',
        given: [`Δy = ${deltaY.toFixed(2)} m`, `T = ${T.toFixed(2)} s`, `M₁ = ${M1} g`, `M₂ = ${M2} g`],
        formula: 'a_exp = 2Δy / T² ;   x = (M₁ − M₂)/(M₁ + M₂) ;   a_theo = g · x',
        steps: [
          { stepLabel: 'Step 1 — Substitute into kinematic formula', expression: `a_exp = 2(${deltaY.toFixed(2)} m) / (${T.toFixed(2)} s)²` },
          { stepLabel: 'Step 2 — Simplify numerator & T²', expression: `a_exp = ${fmt(2 * deltaY, 2)} / ${fmt(T * T, 4)} = ${fmt(aExp, 2)} m/s²` },
          { stepLabel: 'Step 3 — Compute mass ratio x', expression: `x = (${M1} − ${M2}) / (${M1} + ${M2}) = ${M1 - M2} / ${M1 + M2} = ${fmt(ratio, 3)}` },
          { stepLabel: 'Step 4 — Theoretical acceleration', expression: `a_theo = (9.8 m/s²)(${fmt(ratio, 3)}) = ${fmt(aTheo, 2)} m/s²` },
        ],
        finalAnswer: `a_exp = ${fmt(aExp, 2)} m/s² | x = ${fmt(ratio, 3)} | a_theo = ${fmt(aTheo, 2)} m/s²`,
      },
    ],
  };
}

function buildInclinedFrictionInstance(W: number, thetaDeg: number, Fs: number, muHoriz: number): GeneratedProblemInstance {
  const rad = (thetaDeg * Math.PI) / 180;
  const normal = W * Math.cos(rad);
  const wSin = W * Math.sin(rad);
  const fs = Fs - wSin;
  const muIncline = fs / normal;
  const pctDiff = (Math.abs(muHoriz - muIncline) / muHoriz) * 100;

  return {
    prompt:
      'A wooden block of weight W is pulled UP an inclined friction board tilted at angle θ. The spring balance reads F_s just as the block starts moving. Compute: (1) normal force η, (2) static friction force f_s, (3) inclined coefficient μ_s, and (4) % difference relative to the horizontal μ_s.',
    givenList: [
      `Block weight W = ${W.toFixed(2)} N`,
      `Incline angle θ = ${thetaDeg}°`,
      `Spring balance pull F_s = ${Fs.toFixed(2)} N`,
      `Horizontal μ_s (reference) = ${muHoriz.toFixed(2)}`,
    ],
    answerFields: [
      { key: 'normal', label: 'Normal Force (η)', unit: 'N', expectedValue: roundTo(normal, 2), tolerance: 0.05, decimals: 2 },
      { key: 'fs', label: 'Friction Force (f_s)', unit: 'N', expectedValue: roundTo(fs, 2), tolerance: 0.05, decimals: 2 },
      { key: 'mu', label: 'Inclined μ_s', unit: '', expectedValue: roundTo(muIncline, 2), tolerance: 0.03, decimals: 2 },
      { key: 'pct', label: '% Difference', unit: '%', expectedValue: roundTo(pctDiff, 2), tolerance: 1.0, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Inclined Plane Friction — Free-Body Decomposition',
        given: [`W = ${W.toFixed(2)} N`, `θ = ${thetaDeg}°`, `F_s = ${Fs.toFixed(2)} N`, `μ_horiz = ${muHoriz.toFixed(2)}`],
        formula: 'η = W cos θ ;   f_s = F_s − W sin θ ;   μ_s = f_s / η',
        steps: [
          { stepLabel: 'Step 1 — Normal force η', expression: `η = (${W.toFixed(2)} N) cos ${thetaDeg}° = ${fmt(normal, 2)} N` },
          { stepLabel: 'Step 2 — Parallel weight component', expression: `W sin θ = (${W.toFixed(2)} N) sin ${thetaDeg}° = ${fmt(wSin, 2)} N` },
          { stepLabel: 'Step 3 — Static friction force f_s', expression: `f_s = ${Fs.toFixed(2)} N − ${fmt(wSin, 2)} N = ${fmt(fs, 2)} N` },
          { stepLabel: 'Step 4 — Coefficient μ_s', expression: `μ_s = ${fmt(fs, 2)} / ${fmt(normal, 2)} = ${fmt(muIncline, 2)}` },
          { stepLabel: 'Step 5 — % Difference vs horizontal', expression: `% diff = |${muHoriz.toFixed(2)} − ${fmt(muIncline, 2)}| / ${muHoriz.toFixed(2)} × 100 = ${fmt(pctDiff, 2)}%` },
        ],
        finalAnswer: `η = ${fmt(normal, 2)} N | f_s = ${fmt(fs, 2)} N | μ_s = ${fmt(muIncline, 2)} (% diff = ${fmt(pctDiff, 2)}%)`,
      },
    ],
  };
}

function buildWorkEnergyInstance(massGrams: number, yA: number, yB: number, X: number): GeneratedProblemInstance {
  const g = 9.8;
  const m = massGrams / 1000;
  const t = Math.sqrt((2 * yB) / g);
  const vB = X / t;
  const emA = m * g * yA;
  const epB = m * g * yB;
  const ekB = 0.5 * m * vB * vB;
  const emB = epB + ekB;
  const wf = emB - emA;

  return {
    prompt:
      'A marble of mass m is released from rest at height Y_A on a curved track, leaves the table horizontally at height Y_B, and lands at horizontal distance X. Compute: (1) speed v_B at the table edge, (2) total mechanical energy at A (E_mA), (3) total mechanical energy at B (E_mB), and (4) work done by friction W_f from A to B.',
    givenList: [
      `Marble mass m = ${massGrams.toFixed(2)} g = ${m.toFixed(5)} kg`,
      `Release height Y_A = ${yA.toFixed(3)} m`,
      `Table edge height Y_B = ${yB.toFixed(2)} m`,
      `Horizontal range X = ${X.toFixed(3)} m`,
    ],
    answerFields: [
      { key: 'vB', label: 'Speed at B (v_B)', unit: 'm/s', expectedValue: roundTo(vB, 3), tolerance: 0.04, decimals: 3 },
      { key: 'emA', label: 'Total Energy at A (E_mA)', unit: 'J', expectedValue: roundTo(emA, 5), tolerance: 0.001, decimals: 5 },
      { key: 'emB', label: 'Total Energy at B (E_mB)', unit: 'J', expectedValue: roundTo(emB, 5), tolerance: 0.001, decimals: 5 },
      { key: 'wf', label: 'Frictional Work (W_f)', unit: 'J', expectedValue: roundTo(wf, 5), tolerance: 0.001, decimals: 5 },
    ],
    ladders: [
      {
        title: 'Work & Mechanical Energy — Curved Track to Floor',
        given: [`m = ${m.toFixed(5)} kg`, `Y_A = ${yA.toFixed(3)} m`, `Y_B = ${yB.toFixed(2)} m`, `X = ${X.toFixed(3)} m`],
        formula: 't = √(2Y_B/g) ;   v_B = X/t ;   E_m = mgh + ½mv² ;   W_f = E_mB − E_mA',
        steps: [
          { stepLabel: 'Step 1 — Free-fall time B → C', expression: `t = √(2 × ${yB.toFixed(2)} / 9.8) = ${fmt(t, 4)} s` },
          { stepLabel: 'Step 2 — Speed leaving track at B', expression: `v_B = ${X.toFixed(3)} / ${fmt(t, 4)} = ${fmt(vB, 3)} m/s` },
          { stepLabel: 'Step 3 — Total energy at A (v_A = 0)', expression: `E_mA = (${m.toFixed(5)})(9.8)(${yA.toFixed(3)}) = ${fmt(emA, 5)} J` },
          { stepLabel: 'Step 4 — Potential energy at B', expression: `E_pB = (${m.toFixed(5)})(9.8)(${yB.toFixed(2)}) = ${fmt(epB, 5)} J` },
          { stepLabel: 'Step 5 — Kinetic energy at B', expression: `E_kB = ½(${m.toFixed(5)})(${fmt(vB, 3)})² = ${fmt(ekB, 5)} J` },
          { stepLabel: 'Step 6 — Total energy at B', expression: `E_mB = ${fmt(epB, 5)} + ${fmt(ekB, 5)} = ${fmt(emB, 5)} J` },
          { stepLabel: 'Step 7 — Work done by friction', expression: `W_f = ${fmt(emB, 5)} − ${fmt(emA, 5)} = ${fmt(wf, 5)} J` },
        ],
        finalAnswer: `v_B = ${fmt(vB, 3)} m/s | E_mA = ${fmt(emA, 5)} J | E_mB = ${fmt(emB, 5)} J | W_f = ${fmt(wf, 5)} J`,
      },
    ],
  };
}

function buildTorqueSimultaneousInstance(
  cg: number,
  pos1: number,
  pos2: number,
  addedMass: number,
  pos3: number
): GeneratedProblemInstance {
  const arm1 = Math.abs(cg - pos1);
  const arm2 = Math.abs(pos2 - cg);
  const arm3 = Math.abs(pos3 - cg);
  const w2 = (arm3 * addedMass) / (arm2 - arm3);
  const w1 = (arm2 * w2) / arm1;

  return {
    prompt:
      'A uniform meter stick balances at its center of gravity (c.g.). Unknown weight W₁ hangs at mark x₁, while unknown weight W₂ balances at mark x₂. When an extra known mass m_add is added to W₂ (making W₃ = W₂ + m_add), equilibrium is restored at mark x₃. Solve simultaneously for W₂ and W₁.',
    givenList: [
      `Center of gravity (pivot) = ${cg} cm`,
      `W₁ position x₁ = ${pos1} cm  (lever arm = ${arm1.toFixed(1)} cm)`,
      `W₂ position x₂ = ${pos2} cm  (lever arm = ${arm2.toFixed(1)} cm)`,
      `Added mass m_add = ${addedMass} g; new balance position x₃ = ${pos3} cm  (lever arm = ${arm3.toFixed(1)} cm)`,
    ],
    dataTable: {
      title: `Meter Stick Equilibrium Trials (Pivot c.g. = ${cg} cm)`,
      headers: ['Balance Trial', 'Left Load & Mark', 'Right Load', 'Right Balance Mark'],
      rows: [
        ['Trial 1 (Initial)', `W₁ at ${pos1} cm`, 'W₂', `${pos2.toFixed(1)} cm`],
        ['Trial 2 (+m_add)', `W₁ at ${pos1} cm`, `W₂ + ${addedMass} g`, `${pos3.toFixed(1)} cm`],
      ],
    },
    answerFields: [
      { key: 'w2', label: 'Unknown Mass W₂', unit: 'g', expectedValue: roundTo(w2, 2), tolerance: 1.0, decimals: 2 },
      { key: 'w1', label: 'Unknown Mass W₁', unit: 'g', expectedValue: roundTo(w1, 2), tolerance: 1.0, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Simultaneous Torque Equations for W₁ and W₂',
        given: [`Arm₁ = ${arm1} cm`, `Arm₂ = ${arm2} cm`, `Arm₃ = ${arm3} cm`, `m_add = ${addedMass} g`],
        formula: 'Eq 1: Arm₁·W₁ = Arm₂·W₂ ;   Eq 2: Arm₁·W₁ = Arm₃·(W₂ + m_add)',
        steps: [
          { stepLabel: 'Step 1 — Write Eq 1 (CCW = CW)', expression: `${arm1} W₁ = ${arm2} W₂` },
          { stepLabel: 'Step 2 — Write Eq 2 with added mass', expression: `${arm1} W₁ = ${arm3}(W₂ + ${addedMass})` },
          { stepLabel: 'Step 3 — Equate right sides', expression: `${arm2} W₂ = ${arm3} W₂ + ${fmt(arm3 * addedMass, 1)}` },
          { stepLabel: 'Step 4 — Group W₂ terms', expression: `(${fmt(arm2 - arm3, 1)}) W₂ = ${fmt(arm3 * addedMass, 1)}` },
          { stepLabel: 'Step 5 — Solve for W₂', expression: `W₂ = ${fmt(arm3 * addedMass, 1)} / ${fmt(arm2 - arm3, 1)} = ${fmt(w2, 2)} g` },
          { stepLabel: 'Step 6 — Substitute W₂ into Eq 1', expression: `W₁ = (${arm2} / ${arm1}) × ${fmt(w2, 2)} = ${fmt(w1, 2)} g` },
        ],
        finalAnswer: `W₂ = ${fmt(w2, 2)} g | W₁ = ${fmt(w1, 2)} g`,
      },
    ],
  };
}

function buildStickMassInstance(
  cg: number,
  pivot: number,
  knownMass: number,
  knownPos: number,
  measuredM: number
): GeneratedProblemInstance {
  const armStick = Math.abs(pivot - cg);
  const armKnown = Math.abs(knownPos - pivot);
  const M = (knownMass * armKnown) / armStick;
  const pctDiff = (Math.abs(measuredM - M) / measuredM) * 100;

  return {
    prompt:
      'To find the mass M of a meter stick (c.g. at 50 cm), the stick is supported at an offset fulcrum x_pivot and balanced by hanging a known mass m_known at position x_known. Compute the stick mass M and its % difference from the platform-balance value M_meas.',
    givenList: [
      `Stick c.g. = ${cg} cm`,
      `Offset pivot position = ${pivot} cm`,
      `Known mass m_known = ${knownMass} g placed at ${knownPos} cm`,
      `Measured mass M_meas = ${measuredM.toFixed(2)} g`,
    ],
    answerFields: [
      { key: 'M', label: 'Computed Stick Mass (M)', unit: 'g', expectedValue: roundTo(M, 2), tolerance: 0.8, decimals: 2 },
      { key: 'pct', label: '% Difference', unit: '%', expectedValue: roundTo(pctDiff, 2), tolerance: 0.5, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Torque Equation 8.3 — Meter Stick Mass M',
        given: [`Pivot = ${pivot} cm`, `c.g. = ${cg} cm`, `m_known = ${knownMass} g at ${knownPos} cm`],
        formula: 'M · |x_pivot − x_cg| = m_known · |x_known − x_pivot|',
        steps: [
          { stepLabel: 'Step 1 — Lever arm of stick weight', expression: `r_stick = |${pivot} − ${cg}| = ${armStick.toFixed(2)} cm` },
          { stepLabel: 'Step 2 — Lever arm of known mass', expression: `r_known = |${knownPos} − ${pivot}| = ${armKnown.toFixed(2)} cm` },
          { stepLabel: 'Step 3 — Set torques equal', expression: `${armStick.toFixed(2)} M = ${knownMass} × ${armKnown.toFixed(2)} = ${fmt(knownMass * armKnown, 2)}` },
          { stepLabel: 'Step 4 — Solve for M', expression: `M = ${fmt(knownMass * armKnown, 2)} / ${armStick.toFixed(2)} = ${fmt(M, 2)} g` },
          { stepLabel: 'Step 5 — Percentage difference', expression: `% diff = |${measuredM.toFixed(2)} − ${fmt(M, 2)}| / ${measuredM.toFixed(2)} × 100 = ${fmt(pctDiff, 2)}%` },
        ],
        finalAnswer: `M = ${fmt(M, 2)} g (% diff = ${fmt(pctDiff, 2)}%)`,
      },
    ],
  };
}

function buildPendulumInstance(
  L: number,
  cycles: number,
  tTotal: number,
  slopeCm: number,
  runs?: { L: number; cycles: number; tTotal: number }[]
): GeneratedProblemInstance {
  const T = tTotal / cycles;
  const T2 = T * T;
  const gCm = (4 * Math.PI * Math.PI) / slopeCm;
  const gM = gCm / 100;
  const pctDiff = (Math.abs(gCm - 980) / 980) * 100;

  const extraFields: ProblemAnswerField[] = [];
  let sumL = 0;
  let sumT2 = 0;
  let sumLT2 = 0;

  const tableRows: DataTableCell[][] = runs
    ? runs.map((r, idx): DataTableCell[] => {
        const runT = r.tTotal / r.cycles;
        const runT2 = runT * runT;
        const runLT2 = r.L * runT2;
        sumL += r.L;
        sumT2 += roundTo(runT2, 4);
        sumLT2 += roundTo(runLT2, 2);

        const isTarget = r.L === L;
        const keyT = isTarget ? 'T' : `T_${r.L}`;
        const keyT2 = isTarget ? 'T2' : `T2_${r.L}`;
        const keyLT2 = `LT2_${r.L}`;

        if (!isTarget) {
          extraFields.push(
            { key: keyT, label: `T (${r.L} cm)`, unit: 's', expectedValue: roundTo(runT, 4), tolerance: 0.006, decimals: 4 },
            { key: keyT2, label: `T² (${r.L} cm)`, unit: 's²', expectedValue: roundTo(runT2, 4), tolerance: 0.025, decimals: 4 }
          );
        }
        extraFields.push({
          key: keyLT2,
          label: `L·T² (${r.L} cm)`,
          unit: 'cm·s²',
          expectedValue: roundTo(runLT2, 2),
          tolerance: Math.max(0.6, runLT2 * 0.015),
          decimals: 2,
        });

        return [
          isTarget ? `${idx + 1} (Target)` : String(idx + 1),
          String(r.L),
          String(r.cycles),
          r.tTotal.toFixed(2),
          { inputKey: keyT, exampleValue: fmt(runT, 4), placeholder: 'T', decimals: 4 },
          { inputKey: keyT2, exampleValue: fmt(runT2, 4), placeholder: 'T²', decimals: 4 },
          { inputKey: keyLT2, exampleValue: fmt(runLT2, 2), placeholder: 'L·T²', decimals: 2 },
        ];
      })
    : [];

  if (runs && runs.length > 0) {
    extraFields.push(
      { key: 'sumL', label: 'ΣL', unit: 'cm', expectedValue: sumL, tolerance: 0.5, decimals: 0 },
      { key: 'sumT2', label: 'ΣT²', unit: 's²', expectedValue: roundTo(sumT2, 4), tolerance: 0.06, decimals: 4 },
      { key: 'sumLT2', label: 'Σ(L·T²)', unit: 'cm·s²', expectedValue: roundTo(sumLT2, 2), tolerance: 2.0, decimals: 2 }
    );
    tableRows.push([
      `Totals (N = ${runs.length})`,
      { inputKey: 'sumL', exampleValue: String(sumL), placeholder: 'ΣL', decimals: 0 },
      '—',
      '—',
      '—',
      { inputKey: 'sumT2', exampleValue: fmt(sumT2, 4), placeholder: 'ΣT²', decimals: 4 },
      { inputKey: 'sumLT2', exampleValue: fmt(sumLT2, 2), placeholder: 'Σ(L·T²)', decimals: 2 },
    ]);
  }

  return {
    prompt:
      'In a Simple Pendulum experiment, keep the measured lengths, cycles, and total times from Table 9.1, calculate every row’s T, T², and L·T² plus the dataset Totals inside the table, and determine experimental g in cm/s² and its % difference vs. 980 cm/s².',
    givenList: [
      `Target pendulum length L = ${L} cm`,
      `Time for ${cycles} complete vibrations t_total = ${tTotal.toFixed(2)} s`,
      `Least-squares slope of T² vs. L: m = ${slopeCm.toFixed(5)} s²/cm`,
    ],
    practiceGivenList: [
      `Measured runs: N = ${runs?.length ?? 6} lengths (${cycles} cycles per run)`,
      `Least-squares slope of T² vs. L: m = ${slopeCm.toFixed(5)} s²/cm`,
    ],
    dataTable: runs
      ? {
          title: `Pendulum Multi-Length Timing Data (${cycles} Cycles per Run)`,
          headers: ['Run', 'Length L (cm)', 'Cycles (N)', 'Total Time t (s)', 'Period T (s)', 'T² (s²)', 'L·T² (cm·s²)'],
          rows: tableRows,
        }
      : undefined,
    answerFields: [
      { key: 'T', label: 'Period (T)', unit: 's', expectedValue: roundTo(T, 4), tolerance: 0.005, decimals: 4 },
      { key: 'T2', label: 'T²', unit: 's²', expectedValue: roundTo(T2, 4), tolerance: 0.02, decimals: 4 },
      ...extraFields,
      { key: 'gCm', label: 'Experimental g', unit: 'cm/s²', expectedValue: roundTo(gCm, 1), tolerance: 5.0, decimals: 1 },
      { key: 'pct', label: '% Difference', unit: '%', expectedValue: roundTo(pctDiff, 2), tolerance: 0.5, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Simple Harmonic Motion — Period & Gravity from Slope',
        given: [`Cycles = ${cycles}`, `t_total = ${tTotal.toFixed(2)} s`, `Slope m = ${slopeCm.toFixed(5)} s²/cm`],
        formula: 'T = t_total / cycles ;   g = 4π² / slope',
        steps: [
          { stepLabel: 'Step 1 — Period T', expression: `T = ${tTotal.toFixed(2)} s / ${cycles} = ${fmt(T, 4)} s` },
          { stepLabel: 'Step 2 — Square the period', expression: `T² = (${fmt(T, 4)})² = ${fmt(T2, 4)} s²` },
          { stepLabel: 'Step 3 — Compute 4π²', expression: `4π² = 4 × (3.14159)² = 39.4784` },
          { stepLabel: 'Step 4 — Experimental g (cm/s²)', expression: `g = 39.4784 / ${slopeCm.toFixed(5)} = ${fmt(gCm, 1)} cm/s² (${fmt(gM, 2)} m/s²)` },
          { stepLabel: 'Step 5 — % Difference vs 980 cm/s²', expression: `% diff = |980 − ${fmt(gCm, 1)}| / 980 × 100 = ${fmt(pctDiff, 2)}%` },
        ],
        finalAnswer: `T = ${fmt(T, 4)} s | T² = ${fmt(T2, 4)} s² | g = ${fmt(gCm, 1)} cm/s² (${fmt(pctDiff, 2)}% diff)`,
      },
    ],
  };
}

function buildDensityInstance(
  rCyl: number,
  hCyl: number,
  mCyl: number,
  R1: number,
  R2: number,
  R3: number
): GeneratedProblemInstance {
  const vCyl = Math.PI * rCyl * rCyl * hCyl;
  const rhoCyl = mCyl / vCyl;
  const buoyantLoss = R2 - R3;
  const rhoLight = (R1 / buoyantLoss) * 1.0;

  return {
    prompt:
      'Part A (Direct Measurement): Find the volume and density of a solid cylinder of radius r, height h, and mass m. Part B (Archimedes’ Principle with Sinker): A light solid has reading R₁ in air; with a sinker submerged while the solid is in air, reading is R₂; with both submerged, reading is R₃. Compute the light solid’s density (ρ_water = 1.00 g/cm³).',
    givenList: [
      `Cylinder: r = ${rCyl.toFixed(2)} cm, h = ${hCyl.toFixed(2)} cm, mass m = ${mCyl.toFixed(1)} g`,
      `Light solid (Archimedes): R₁ = ${R1.toFixed(1)} g, R₂ = ${R2.toFixed(1)} g, R₃ = ${R3.toFixed(1)} g`,
    ],
    dataTable: {
      title: 'Density Lab Measurements (Direct & Archimedes Sinker)',
      headers: ['Method / Part', 'Measured Quantity', 'Value'],
      rows: [
        ['Part A: Solid Cylinder', 'Radius (r)', `${rCyl.toFixed(2)} cm`],
        ['Part A: Solid Cylinder', 'Height (h)', `${hCyl.toFixed(2)} cm`],
        ['Part A: Solid Cylinder', 'Mass (m)', `${mCyl.toFixed(1)} g`],
        ['Part B: Light Solid', 'R₁ (solid in air)', `${R1.toFixed(1)} g`],
        ['Part B: Light Solid', 'R₂ (sinker in water, solid in air)', `${R2.toFixed(1)} g`],
        ['Part B: Light Solid', 'R₃ (sinker & solid both submerged)', `${R3.toFixed(1)} g`],
      ],
    },
    answerFields: [
      { key: 'vCyl', label: 'Cylinder Volume (V)', unit: 'cm³', expectedValue: roundTo(vCyl, 2), tolerance: 0.6, decimals: 2 },
      { key: 'rhoCyl', label: 'Cylinder Density (ρ_cyl)', unit: 'g/cm³', expectedValue: roundTo(rhoCyl, 2), tolerance: 0.04, decimals: 2 },
      { key: 'rhoLight', label: 'Light Solid Density (ρ_light)', unit: 'g/cm³', expectedValue: roundTo(rhoLight, 2), tolerance: 0.03, decimals: 2 },
    ],
    ladders: [
      {
        title: 'Density — Direct Cylinder & Archimedes Sinker Method',
        given: [`r = ${rCyl.toFixed(2)} cm, h = ${hCyl.toFixed(2)} cm, m = ${mCyl.toFixed(1)} g`, `R₁ = ${R1.toFixed(1)} g, R₂ = ${R2.toFixed(1)} g, R₃ = ${R3.toFixed(1)} g`],
        formula: 'V = π r² h ;   ρ = m / V ;   ρ_light = [R₁ / (R₂ − R₃)] · ρ_water',
        steps: [
          { stepLabel: 'Step 1 — Cylinder volume V', expression: `V = π(${rCyl.toFixed(2)})²(${hCyl.toFixed(2)}) = ${fmt(vCyl, 2)} cm³` },
          { stepLabel: 'Step 2 — Cylinder density ρ_cyl', expression: `ρ_cyl = ${mCyl.toFixed(1)} g / ${fmt(vCyl, 2)} cm³ = ${fmt(rhoCyl, 2)} g/cm³` },
          { stepLabel: 'Step 3 — Buoyant weight loss of light solid', expression: `R₂ − R₃ = ${R2.toFixed(1)} − ${R3.toFixed(1)} = ${fmt(buoyantLoss, 2)} g` },
          { stepLabel: 'Step 4 — Light solid density', expression: `ρ_light = (${R1.toFixed(1)} / ${fmt(buoyantLoss, 2)}) × 1.00 g/cm³ = ${fmt(rhoLight, 2)} g/cm³` },
        ],
        finalAnswer: `V = ${fmt(vCyl, 2)} cm³ | ρ_cyl = ${fmt(rhoCyl, 2)} g/cm³ | ρ_light = ${fmt(rhoLight, 2)} g/cm³`,
      },
    ],
  };
}

export const PROBLEM_TEMPLATES: ProblemTemplate[] = [
  {
    id: 'prob-least-squares',
    activityId: 0,
    lessonId: 'lesson-0-error-analysis',
    activityLabel: 'Intro · Pages vi–vii',
    title: 'Least Squares Linear Regression (Wire Potential vs. Position)',
    sourcePage: 'Page vii',
    difficulty: 'Multi-Step',
    conceptTag: 'Linear Regression & Slope',
    examTip: 'Always compute Δ = NΣx² − (Σx)² first so you can reuse it in both m and b.',
    originalProblem: (() => {
      const points = [
        { x: 10.0, y: 0.37 },
        { x: 20.0, y: 0.58 },
        { x: 30.0, y: 0.83 },
        { x: 40.0, y: 1.15 },
        { x: 50.0, y: 1.36 },
        { x: 60.0, y: 1.62 },
        { x: 70.0, y: 1.9 },
        { x: 80.0, y: 2.18 },
        { x: 90.0, y: 2.45 },
      ];
      const extraFields: ProblemAnswerField[] = [];
      const rows: DataTableCell[][] = points.map((pt, idx) => {
        const i = idx + 1;
        const x2 = pt.x * pt.x;
        const xy = roundTo(pt.x * pt.y, 2);
        const kX2 = `x2_${i}`;
        const kXY = `xy_${i}`;
        extraFields.push(
          { key: kX2, label: `x${i}²`, unit: 'cm²', expectedValue: x2, tolerance: 0.5, decimals: 0 },
          { key: kXY, label: `x${i}V${i}`, unit: 'cm·V', expectedValue: xy, tolerance: 0.15, decimals: 2 }
        );
        return [
          String(i),
          pt.x.toFixed(1),
          pt.y.toFixed(2),
          { inputKey: kX2, exampleValue: String(x2), placeholder: 'x²', decimals: 0 },
          { inputKey: kXY, exampleValue: xy.toFixed(2), placeholder: 'x·V', decimals: 2 },
        ];
      });
      extraFields.push(
        { key: 'sumX', label: 'Σxᵢ', unit: 'cm', expectedValue: 450.0, tolerance: 0.5, decimals: 1 },
        { key: 'sumY', label: 'ΣVᵢ', unit: 'V', expectedValue: 12.44, tolerance: 0.05, decimals: 2 },
        { key: 'sumX2', label: 'Σxᵢ²', unit: 'cm²', expectedValue: 28500, tolerance: 1.0, decimals: 0 },
        { key: 'sumXY', label: 'ΣxᵢVᵢ', unit: 'cm·V', expectedValue: 779.3, tolerance: 0.5, decimals: 2 }
      );
      rows.push([
        'Totals (Σ)',
        { inputKey: 'sumX', exampleValue: '450.0', placeholder: 'Σx', decimals: 1 },
        { inputKey: 'sumY', exampleValue: '12.44', placeholder: 'ΣV', decimals: 2 },
        { inputKey: 'sumX2', exampleValue: '28500', placeholder: 'Σx²', decimals: 0 },
        { inputKey: 'sumXY', exampleValue: '779.30', placeholder: 'Σ(xV)', decimals: 2 },
      ]);
      return buildLeastSquaresInstance(
        9,
        450.0,
        12.44,
        28500,
        779.3,
        'cm',
        'V',
        'A student measures potential difference V (in V) at 9 positions x (in cm) along a current-carrying wire. Compute every row’s xᵢ² and xᵢVᵢ plus all column Totals in the table, then calculate the slope m and y-intercept b of V = mx + b.',
        4,
        {
          title: 'Wire Potential Difference Data (N = 9)',
          headers: ['Trial i', 'Position xᵢ (cm)', 'Voltage Vᵢ (V)', 'xᵢ² (cm²)', 'xᵢVᵢ (cm·V)'],
          rows,
        },
        extraFields,
        ['N = 9 measured (xᵢ, Vᵢ) pairs shown in the table']
      );
    })(),
    generateVariant: () => {
      const n = randChoice([6, 7, 8, 9]);
      const trueM = roundTo(0.018 + Math.random() * 0.025, 4);
      const trueB = roundTo(0.03 + Math.random() * 0.12, 3);
      let sx = 0,
        sy = 0,
        sx2 = 0,
        sxy = 0;
      const extraFields: ProblemAnswerField[] = [];
      const rows: DataTableCell[][] = [];
      for (let i = 1; i <= n; i++) {
        const x = i * 10;
        const noise = (Math.random() - 0.5) * 0.06;
        const y = roundTo(trueM * x + trueB + noise, 2);
        const x2 = x * x;
        const xy = roundTo(x * y, 2);
        sx += x;
        sy += y;
        sx2 += x2;
        sxy += xy;
        const kX2 = `x2_${i}`;
        const kXY = `xy_${i}`;
        extraFields.push(
          { key: kX2, label: `x${i}²`, unit: 'cm²', expectedValue: x2, tolerance: 0.5, decimals: 0 },
          { key: kXY, label: `x${i}V${i}`, unit: 'cm·V', expectedValue: xy, tolerance: 0.15, decimals: 2 }
        );
        rows.push([
          String(i),
          x.toFixed(1),
          y.toFixed(2),
          { inputKey: kX2, exampleValue: String(x2), placeholder: 'x²', decimals: 0 },
          { inputKey: kXY, exampleValue: xy.toFixed(2), placeholder: 'x·V', decimals: 2 },
        ]);
      }
      const sumXRounded = roundTo(sx, 1);
      const sumYRounded = roundTo(sy, 2);
      const sumX2Rounded = roundTo(sx2, 1);
      const sumXYRounded = roundTo(sxy, 2);
      extraFields.push(
        { key: 'sumX', label: 'Σxᵢ', unit: 'cm', expectedValue: sumXRounded, tolerance: 0.5, decimals: 1 },
        { key: 'sumY', label: 'ΣVᵢ', unit: 'V', expectedValue: sumYRounded, tolerance: 0.05, decimals: 2 },
        { key: 'sumX2', label: 'Σxᵢ²', unit: 'cm²', expectedValue: sumX2Rounded, tolerance: 1.0, decimals: 0 },
        { key: 'sumXY', label: 'ΣxᵢVᵢ', unit: 'cm·V', expectedValue: sumXYRounded, tolerance: 0.5, decimals: 2 }
      );
      rows.push([
        'Totals (Σ)',
        { inputKey: 'sumX', exampleValue: sumXRounded.toFixed(1), placeholder: 'Σx', decimals: 1 },
        { inputKey: 'sumY', exampleValue: sumYRounded.toFixed(2), placeholder: 'ΣV', decimals: 2 },
        { inputKey: 'sumX2', exampleValue: String(sumX2Rounded), placeholder: 'Σx²', decimals: 0 },
        { inputKey: 'sumXY', exampleValue: sumXYRounded.toFixed(2), placeholder: 'Σ(xV)', decimals: 2 },
      ]);
      return buildLeastSquaresInstance(
        n,
        sumXRounded,
        sumYRounded,
        sumX2Rounded,
        sumXYRounded,
        'cm',
        'V',
        `A student measures potential difference V at ${n} equally spaced positions x along a wire. Compute every row’s xᵢ² and xᵢVᵢ plus all column Totals in the table, then solve for slope m and y-intercept b.`,
        4,
        {
          title: `Generated Wire Potential Measurements (N = ${n})`,
          headers: ['Trial i', 'Position xᵢ (cm)', 'Voltage Vᵢ (V)', 'xᵢ² (cm²)', 'xᵢVᵢ (cm·V)'],
          rows,
        },
        extraFields,
        [`N = ${n} measured (xᵢ, Vᵢ) pairs shown in the table`]
      );
    },
  },
  {
    id: 'prob-act1-length',
    activityId: 1,
    lessonId: 'lesson-1-length',
    activityLabel: 'Activity 1 · Pages 3–4',
    title: 'Vernier Caliper, Micrometer Caliper & Percentage Difference',
    sourcePage: 'Pages 3–4',
    difficulty: 'Core',
    conceptTag: 'Least Count & Scale Reading',
    examTip: 'Micrometer LC is 0.01 mm; don’t forget half-millimeter marks (0.50 mm) on the sleeve.',
    originalProblem: buildLengthInstance(1, 10, 37.0, 3, 7.5, 25, 0.005),
    generateVariant: () => {
      const nVernier = randChoice([10, 20]);
      const fixedMm = randInt(12, 48);
      const k = randInt(1, nVernier - 1);
      const halfMark = randChoice([0, 0.5]);
      const sleeveMm = randInt(8, 22) + halfMark;
      const thimbleDiv = randInt(4, 46);
      const interp = randChoice([0, 0.005]);
      return buildLengthInstance(1, nVernier, fixedMm, k, sleeveMm, thimbleDiv, interp);
    },
  },
  {
    id: 'prob-act2-two-vectors',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    activityLabel: 'Activity 2 · Page 10',
    title: 'Two-Vector Resultant (Law of Cosines & Law of Sines)',
    sourcePage: 'Page 10',
    difficulty: 'Standard',
    conceptTag: 'Triangle Trigonometry',
    examTip: 'When vectors are drawn head-to-tail, the interior angle C is 180° minus the angle between their tails.',
    originalProblem: buildTwoVectorInstance(200, 180, 150, 60),
    generateVariant: () => {
      const fA = randInt(12, 28) * 10;
      const fB = randInt(8, 22) * 10;
      const thetaA = randChoice([0, 180]);
      const thetaB = randChoice([30, 45, 60, 120, 135]);
      return buildTwoVectorInstance(fA, thetaA, fB, thetaB);
    },
  },
  {
    id: 'prob-act2-components',
    activityId: 2,
    lessonId: 'lesson-2-vectors',
    activityLabel: 'Activity 2 · Page 11',
    title: 'Three-Force Resultant & Equilibrant (Component Method)',
    sourcePage: 'Page 11',
    difficulty: 'Multi-Step',
    conceptTag: 'Vector Resolution & Quadrants',
    examTip: 'Always check the signs of F_Rx and F_Ry! If F_Rx < 0 and F_Ry > 0 (Q-II), add 180° to negative calculator atan().',
    originalProblem: buildThreeVectorInstance(100, 30, 150, 60, 200, 180),
    generateVariant: () => {
      const f1 = randInt(6, 16) * 10;
      const t1 = randChoice([20, 30, 35, 45]);
      const f2 = randInt(9, 20) * 10;
      const t2 = randChoice([55, 60, 70, 75]);
      const f3 = randInt(15, 28) * 10;
      const t3 = randChoice([180, 195, 210]);
      return buildThreeVectorInstance(f1, t1, f2, t2, f3, t3);
    },
  },
  {
    id: 'prob-act3-projectile',
    activityId: 3,
    lessonId: 'lesson-3-projectile',
    activityLabel: 'Activity 3 · Pages 13–14',
    title: 'Free Fall Gravity, Launch Speed & Impact Velocity',
    sourcePage: 'Pages 13–14',
    difficulty: 'Multi-Step',
    conceptTag: 'Horizontal Projectile',
    examTip: 'Time of flight t depends ONLY on height Y (t = √(2Y/g)), never on horizontal range X.',
    originalProblem: buildProjectileInstance(0.865, 1.058, 0.44),
    generateVariant: () => {
      const Y = roundTo(0.65 + Math.random() * 0.65, 3);
      const tIdeal = Math.sqrt((2 * Y) / 9.8);
      const tMeas = roundTo(tIdeal + (Math.random() - 0.45) * 0.06, 2);
      const v0Target = 1.8 + Math.random() * 1.6;
      const X = roundTo(v0Target * tIdeal, 3);
      return buildProjectileInstance(Y, X, tMeas);
    },
  },
  {
    id: 'prob-act4-atwood',
    activityId: 4,
    lessonId: 'lesson-4-atwood',
    activityLabel: 'Activity 4 · Pages 16–17',
    title: 'Atwood’s Machine Acceleration & Mass Ratio',
    sourcePage: 'Pages 16–17',
    difficulty: 'Core',
    conceptTag: 'Newton’s Second Law',
    examTip: 'Remember to include the 50-g weight hanger mass inside M₁ and M₂, and convert Δy to meters.',
    originalProblem: buildAtwoodInstance(0.61, 2.08, 200, 190),
    generateVariant: () => {
      const deltaY = roundTo(0.5 + Math.random() * 0.4, 2);
      const M1 = randChoice([200, 220, 250]);
      const diff = randChoice([10, 20, 30, 40, 50]);
      const M2 = M1 - diff;
      const aIdeal = (9.8 * diff) / (M1 + M2);
      const tIdeal = Math.sqrt((2 * deltaY) / aIdeal);
      const T = roundTo(tIdeal * (0.85 + Math.random() * 0.25), 2);
      return buildAtwoodInstance(deltaY, T, M1, M2);
    },
  },
  {
    id: 'prob-act5-incline',
    activityId: 5,
    lessonId: 'lesson-5-friction',
    activityLabel: 'Activity 5 · Pages 21–22',
    title: 'Inclined Friction Board (Normal Force, f_s & μ_s)',
    sourcePage: 'Pages 21–22',
    difficulty: 'Standard',
    conceptTag: 'Inclined Plane FBD',
    examTip: 'Pulling UP an incline requires overcoming both gravity (W sin θ) and friction, so f_s = F_s − W sin θ.',
    originalProblem: buildInclinedFrictionInstance(3.77, 30, 3.67, 0.77),
    generateVariant: () => {
      const W = roundTo(3.2 + Math.random() * 3.0, 2);
      const theta = randChoice([20, 25, 30, 35]);
      const muTrue = roundTo(0.45 + Math.random() * 0.22, 2);
      const rad = (theta * Math.PI) / 180;
      const Fs = roundTo(muTrue * W * Math.cos(rad) + W * Math.sin(rad), 2);
      const muHoriz = roundTo(muTrue + 0.12 + Math.random() * 0.1, 2);
      return buildInclinedFrictionInstance(W, theta, Fs, muHoriz);
    },
  },
  {
    id: 'prob-act6-energy',
    activityId: 6,
    lessonId: 'lesson-6-energy',
    activityLabel: 'Activity 6 · Pages 24–25',
    title: 'Curved Track Work, Mechanical Energy & Frictional Loss',
    sourcePage: 'Pages 24–25',
    difficulty: 'Multi-Step',
    conceptTag: 'Conservation of Energy',
    examTip: 'Convert marble mass from grams to kilograms (÷ 1000) before computing Joules!',
    originalProblem: buildWorkEnergyInstance(5.18, 1.165, 0.85, 0.777),
    generateVariant: () => {
      const massG = roundTo(4.5 + Math.random() * 4.5, 2);
      const yB = roundTo(0.7 + Math.random() * 0.3, 2);
      const yA = roundTo(yB + 0.22 + Math.random() * 0.22, 3);
      const t = Math.sqrt((2 * yB) / 9.8);
      const vBTarget = Math.sqrt(2 * 9.8 * (yA - yB) * (0.68 + Math.random() * 0.14));
      const X = roundTo(vBTarget * t, 3);
      return buildWorkEnergyInstance(massG, yA, yB, X);
    },
  },
  {
    id: 'prob-act7-hooke',
    activityId: 7,
    lessonId: 'lesson-7-hooke',
    activityLabel: 'Activity 7 · Pages 27–28',
    title: 'Hooke’s Law Least-Squares Force Constant (k)',
    sourcePage: 'Page 27',
    difficulty: 'Multi-Step',
    conceptTag: 'Elasticity & Spring Constant',
    examTip: 'In F = kx, plotting Load F (N) as y and Displacement x (m) as x makes the slope directly equal k (N/m).',
    originalProblem: (() => {
      const trials = [
        { m: 0.1, x: 0.006 },
        { m: 0.2, x: 0.011 },
        { m: 0.3, x: 0.0165 },
        { m: 0.4, x: 0.022 },
        { m: 0.5, x: 0.027 },
      ];
      const extraFields: ProblemAnswerField[] = [];
      const rows: DataTableCell[][] = trials.map((t, idx) => {
        const i = idx + 1;
        const F = roundTo(t.m * 10, 1);
        const x2 = roundTo(t.x * t.x, 6);
        const xF = roundTo(t.x * F, 4);
        extraFields.push(
          { key: `F_${i}`, label: `F${i}`, unit: 'N', expectedValue: F, tolerance: 0.05, decimals: 1 },
          { key: `x2_${i}`, label: `x${i}²`, unit: 'm²', expectedValue: x2, tolerance: 0.00001, decimals: 6 },
          { key: `xF_${i}`, label: `x${i}·F${i}`, unit: 'N·m', expectedValue: xF, tolerance: 0.0005, decimals: 4 }
        );
        return [
          String(i),
          t.m.toFixed(3),
          { inputKey: `F_${i}`, exampleValue: F.toFixed(1), placeholder: 'mg', decimals: 1 },
          t.x.toFixed(4),
          { inputKey: `x2_${i}`, exampleValue: x2.toFixed(6), placeholder: 'x²', decimals: 6 },
          { inputKey: `xF_${i}`, exampleValue: xF.toFixed(4), placeholder: 'x·F', decimals: 4 },
        ];
      });
      extraFields.push(
        { key: 'sumF', label: 'ΣF', unit: 'N', expectedValue: 15.0, tolerance: 0.1, decimals: 1 },
        { key: 'sumX', label: 'Σx', unit: 'm', expectedValue: 0.0825, tolerance: 0.0005, decimals: 4 },
        { key: 'sumX2', label: 'Σx²', unit: 'm²', expectedValue: 0.001642, tolerance: 0.00002, decimals: 6 },
        { key: 'sumXY', label: 'Σ(xF)', unit: 'N·m', expectedValue: 0.3005, tolerance: 0.002, decimals: 4 }
      );
      rows.push([
        'Totals (Σ)',
        '—',
        { inputKey: 'sumF', exampleValue: '15.0', placeholder: 'ΣF', decimals: 1 },
        { inputKey: 'sumX', exampleValue: '0.0825', placeholder: 'Σx', decimals: 4 },
        { inputKey: 'sumX2', exampleValue: '0.001642', placeholder: 'Σx²', decimals: 6 },
        { inputKey: 'sumXY', exampleValue: '0.3005', placeholder: 'Σ(xF)', decimals: 4 },
      ]);
      return buildLeastSquaresInstance(
        5,
        0.0825,
        15.0,
        0.001642,
        0.3005,
        'm',
        'N',
        'Five 100-g masses (taking g = 10 m/s²) are hung sequentially on a stainless steel spring. Keep the measured masses m and displacements x, calculate Load F = mg, x², x·F, and all column Totals in Table 7.1, then solve for spring constant k (slope m) and y-intercept b.',
        2,
        {
          title: 'Table 7.1 — Stainless Steel Spring Loading Data (g = 10 m/s²)',
          headers: ['Trial', 'Mass m (kg)', 'Load F = mg (N)', 'Disp. x (m)', 'x² (m²)', 'x·F (N·m)'],
          rows,
        },
        extraFields,
        ['N = 5 loading trials', 'Acceleration g = 10 m/s² (compute F = mg, x², x·F, and Totals in table)']
      );
    })(),
    generateVariant: () => {
      const n = 5;
      const trueK = randInt(85, 220);
      let sx = 0,
        sy = 0,
        sx2 = 0,
        sxy = 0;
      const extraFields: ProblemAnswerField[] = [];
      const rows: DataTableCell[][] = [];
      for (let i = 1; i <= n; i++) {
        const mKg = i * 0.1;
        const F = roundTo(mKg * 10, 1);
        const x = roundTo(F / trueK + (Math.random() - 0.5) * 0.0008, 4);
        const x2 = roundTo(x * x, 6);
        const xF = roundTo(x * F, 4);
        sx += x;
        sy += F;
        sx2 += x * x;
        sxy += x * F;
        extraFields.push(
          { key: `F_${i}`, label: `F${i}`, unit: 'N', expectedValue: F, tolerance: 0.05, decimals: 1 },
          { key: `x2_${i}`, label: `x${i}²`, unit: 'm²', expectedValue: x2, tolerance: 0.00001, decimals: 6 },
          { key: `xF_${i}`, label: `x${i}·F${i}`, unit: 'N·m', expectedValue: xF, tolerance: 0.0005, decimals: 4 }
        );
        rows.push([
          String(i),
          mKg.toFixed(3),
          { inputKey: `F_${i}`, exampleValue: F.toFixed(1), placeholder: 'mg', decimals: 1 },
          x.toFixed(4),
          { inputKey: `x2_${i}`, exampleValue: x2.toFixed(6), placeholder: 'x²', decimals: 6 },
          { inputKey: `xF_${i}`, exampleValue: xF.toFixed(4), placeholder: 'x·F', decimals: 4 },
        ]);
      }
      const sumXRounded = roundTo(sx, 4);
      const sumYRounded = roundTo(sy, 1);
      const sumX2Rounded = roundTo(sx2, 6);
      const sumXYRounded = roundTo(sxy, 4);
      extraFields.push(
        { key: 'sumF', label: 'ΣF', unit: 'N', expectedValue: sumYRounded, tolerance: 0.1, decimals: 1 },
        { key: 'sumX', label: 'Σx', unit: 'm', expectedValue: sumXRounded, tolerance: 0.0005, decimals: 4 },
        { key: 'sumX2', label: 'Σx²', unit: 'm²', expectedValue: sumX2Rounded, tolerance: 0.00002, decimals: 6 },
        { key: 'sumXY', label: 'Σ(xF)', unit: 'N·m', expectedValue: sumXYRounded, tolerance: 0.002, decimals: 4 }
      );
      rows.push([
        'Totals (Σ)',
        '—',
        { inputKey: 'sumF', exampleValue: sumYRounded.toFixed(1), placeholder: 'ΣF', decimals: 1 },
        { inputKey: 'sumX', exampleValue: sumXRounded.toFixed(4), placeholder: 'Σx', decimals: 4 },
        { inputKey: 'sumX2', exampleValue: sumX2Rounded.toFixed(6), placeholder: 'Σx²', decimals: 6 },
        { inputKey: 'sumXY', exampleValue: sumXYRounded.toFixed(4), placeholder: 'Σ(xF)', decimals: 4 },
      ]);
      return buildLeastSquaresInstance(
        n,
        sumXRounded,
        sumYRounded,
        sumX2Rounded,
        sumXYRounded,
        'm',
        'N',
        'Five standard masses stretch a spiral spring (g = 10 m/s²). Calculate Load F = mg, x², x·F, and all Totals inside the table, then solve for spring constant k (slope m) and intercept b.',
        2,
        {
          title: 'Generated Spring Loading Data (g = 10 m/s²)',
          headers: ['Trial', 'Mass m (kg)', 'Load F = mg (N)', 'Disp. x (m)', 'x² (m²)', 'x·F (N·m)'],
          rows,
        },
        extraFields,
        ['N = 5 loading trials', 'Acceleration g = 10 m/s² (compute F = mg, x², x·F, and Totals in table)']
      );
    },
  },
  {
    id: 'prob-act8-simultaneous',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    activityLabel: 'Activity 8 · Page 30',
    title: 'Simultaneous Torque Equations for Two Unknown Masses',
    sourcePage: 'Page 30',
    difficulty: 'Multi-Step',
    conceptTag: 'Static Rotational Equilibrium',
    examTip: 'Lever arm is ALWAYS |position − pivot|. Subtract 50 cm from every mark before multiplying!',
    originalProblem: buildTorqueSimultaneousInstance(50, 1, 82.5, 50, 71.5),
    generateVariant: () => {
      const cg = 50;
      const pos1 = randChoice([1, 2, 4, 5]);
      const arm1 = cg - pos1;
      const arm2 = randInt(24, 44);
      const trueW2 = randInt(60, 120);
      const addM = randChoice([40, 50, 60]);
      const arm3 = roundTo((arm2 * trueW2) / (trueW2 + addM), 1);
      const pos2 = cg + arm2;
      const pos3 = roundTo(cg + arm3, 1);
      return buildTorqueSimultaneousInstance(cg, pos1, pos2, addM, pos3);
    },
  },
  {
    id: 'prob-act8-stick',
    activityId: 8,
    lessonId: 'lesson-8-torque',
    activityLabel: 'Activity 8 · Page 31',
    title: 'Meter Stick Mass M via Offset Fulcrum',
    sourcePage: 'Page 31',
    difficulty: 'Core',
    conceptTag: 'Center of Gravity Torque',
    examTip: 'The entire weight M of a uniform meter stick acts downward right at its center of gravity (50 cm).',
    originalProblem: buildStickMassInstance(50, 75, 300, 83.75, 101.7),
    generateVariant: () => {
      const cg = 50;
      const pivot = randChoice([70, 72, 75, 78]);
      const knownMass = randChoice([200, 250, 300]);
      const trueM = randInt(85, 130);
      const armStick = pivot - cg;
      const armKnown = roundTo((trueM * armStick) / knownMass, 2);
      const knownPos = roundTo(pivot + armKnown, 2);
      const measM = roundTo(trueM * (0.96 + Math.random() * 0.08), 2);
      return buildStickMassInstance(cg, pivot, knownMass, knownPos, measM);
    },
  },
  {
    id: 'prob-act9-pendulum',
    activityId: 9,
    lessonId: 'lesson-9-shm',
    activityLabel: 'Activity 9 · Pages 33–34',
    title: 'Simple Pendulum Period & Gravity g from T²-vs-L Slope',
    sourcePage: 'Pages 33–34',
    difficulty: 'Standard',
    conceptTag: 'Simple Harmonic Motion',
    examTip: 'If L is in cm, slope is in s²/cm, so g = 4π² / slope comes out in cm/s² (compare against 980 cm/s²).',
    originalProblem: buildPendulumInstance(120, 50, 109.16, 0.0409, [
      { L: 120, cycles: 50, tTotal: 109.16 },
      { L: 100, cycles: 50, tTotal: 99.02 },
      { L: 80, cycles: 50, tTotal: 87.8 },
      { L: 60, cycles: 50, tTotal: 74.14 },
      { L: 40, cycles: 50, tTotal: 58.37 },
      { L: 20, cycles: 50, tTotal: 43.4 },
    ]),
    generateVariant: () => {
      const cycles = randChoice([40, 50]);
      const gSim = 955 + Math.random() * 50;
      const runs = [120, 100, 80, 60, 40, 20].map((len) => {
        const idealT = cycles * 2 * Math.PI * Math.sqrt(len / gSim);
        const jitter = (Math.random() - 0.5) * 1.2;
        return { L: len, cycles, tTotal: roundTo(idealT + jitter, 2) };
      });
      let sL = 0,
        sL2 = 0,
        sT2 = 0,
        sLT2 = 0;
      for (const r of runs) {
        const T = r.tTotal / r.cycles;
        const T2 = T * T;
        sL += r.L;
        sL2 += r.L * r.L;
        sT2 += T2;
        sLT2 += r.L * T2;
      }
      const n = runs.length;
      const slopeCm = roundTo((n * sLT2 - sL * sT2) / (n * sL2 - sL * sL), 5);
      const target = randChoice(runs.slice(0, 4));
      return buildPendulumInstance(target.L, target.cycles, target.tTotal, slopeCm, runs);
    },
  },
  {
    id: 'prob-act10-density',
    activityId: 10,
    lessonId: 'lesson-10-density',
    activityLabel: 'Activity 10 · Pages 36–37',
    title: 'Direct Cylinder Density & Archimedes Sinker Method',
    sourcePage: 'Pages 36–37',
    difficulty: 'Standard',
    conceptTag: 'Buoyancy & Relative Density',
    examTip: 'For solids lighter than water, buoyant volume equals (R₂ − R₃), NEVER (R₁ − R₃)!',
    originalProblem: buildDensityInstance(2.0, 9.48, 226.4, 20.0, 105.0, 80.3),
    generateVariant: () => {
      const r = roundTo(1.2 + Math.random() * 1.4, 2);
      const h = roundTo(5.0 + Math.random() * 6.0, 2);
      const trueRho = randChoice([1.9, 2.5, 2.7, 7.8]);
      const m = roundTo(Math.PI * r * r * h * trueRho, 1);
      const R1 = roundTo(12 + Math.random() * 18, 1);
      const lightRho = roundTo(0.45 + Math.random() * 0.38, 2);
      const vLight = R1 / lightRho;
      const R3 = roundTo(65 + Math.random() * 35, 1);
      const R2 = roundTo(R3 + vLight, 1);
      return buildDensityInstance(r, h, m, R1, R2, R3);
    },
  },
];
