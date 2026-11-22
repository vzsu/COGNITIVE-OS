// Elo / Rasch (1PL) progression.
// Pelánek, Computers & Education 98:169–179 (2016);
// Pelánek et al., UMUAI 27:89–118 (2017).

export const LEARNER_K = { a: 0.6, c: 0.05 };
export const ITEM_K = { a: 0.4, c: 0.08 };
export const B_MIN = -4;
export const B_MAX = 4;
export const THETA_MIN = -6;
export const THETA_MAX = 6;

/** Tunable, NOT a derived result for humans. Wilson et al., Nat. Commun. 10:4646 (2019). */
export const DEFAULT_TARGET_P = 0.85;

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Uncertainty-decaying step size: K(n) = a / (1 + c·n). */
export const K = (a: number, c: number, n: number) => a / (1 + c * n);

export const pCorrect = (theta: number, b: number) => 1 / (1 + Math.exp(-(theta - b)));

export function update(theta: number, nL: number, b: number, nI: number, correct: boolean) {
  const p = pCorrect(theta, b);
  const y = correct ? 1 : 0;
  return {
    theta: clamp(theta + K(LEARNER_K.a, LEARNER_K.c, nL) * (y - p), THETA_MIN, THETA_MAX),
    b: clamp(b - K(ITEM_K.a, ITEM_K.c, nI) * (y - p), B_MIN, B_MAX),
    nL: nL + 1,
    nI: nI + 1,
    p,
  };
}

/** Ideal item difficulty for a target success rate: b = θ − ln(P* ÷ (1 − P*)). */
export const bTarget = (theta: number, targetP = DEFAULT_TARGET_P) =>
  theta - Math.log(targetP / (1 - targetP));

/** Selection band b ∈ [θ − 2.20, θ − 1.20] ⇒ P ∈ [0.77, 0.90]. */
export const band = (theta: number) => ({ lo: theta - 2.2, hi: theta - 1.2 });
