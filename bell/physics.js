// The first output (+1) projects on the linear axis θ. All angles are degrees.
export const TSIRELSON = 2 * Math.SQRT2;
export const OPTIMAL = Object.freeze({ a: 0, ap: 45, b: 22.5, bp: 67.5, v: 1 });
export const INITIAL = Object.freeze({ bell: 'psi', ...OPTIMAL });
const clean = x => Math.abs(x) < 1e-14 ? 0 : x;
export function correlation(bell, a, b, v = 1) {
  const sign = bell === 'psi' ? -1 : 1;
  return clean(sign * v * Math.cos((a - b) * Math.PI / 90));
}
export function joint(E) {
  const same = (1 + E) / 4, opposite = (1 - E) / 4;
  // ++, +−, −+, −− (Alice, Bob)
  return [same, opposite, opposite, same];
}
export function predict({bell, a, ap, b, bp, v}) {
  const pairs = [[a,b],[a,bp],[ap,b],[ap,bp]];
  const terms = pairs.map(([x,y]) => correlation(bell,x,y,v));
  const [e, e2, e3, e4] = terms;
  const chsh = clean(e - e2 + e3 + e4);
  const p = joint(e);
  return {terms,e, p, chsh, s: Math.abs(chsh),
    alice: [p[0]+p[1],p[2]+p[3]], bob: [p[0]+p[2],p[1]+p[3]]};
}
