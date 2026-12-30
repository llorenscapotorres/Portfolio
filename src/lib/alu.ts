/**
 * Gate-level port of the 8-bit ALU in KapOS (hardware/ALU/ALU8.hdl), including
 * its two-level carry look-ahead adder. Every signal comes out of `nand`.
 * Bit 0 is the least significant one, as in the HDL.
 */
type Bit = 0 | 1;

export const OPS = ["ADD", "SUB", "AND", "OR", "XOR", "NOT"] as const;
export type Op = (typeof OPS)[number];

export type AluResult = {
  out: number;
  overflow: Bit;
  carry: Bit;
  zero: Bit;
  negative: Bit;
  nands: number;
};

export function alu8(x: number, y: number, op: Op): AluResult {
  let nands = 0;

  const nand = (a: Bit, b: Bit): Bit => {
    nands++;
    return a && b ? 0 : 1;
  };
  const not = (a: Bit) => nand(a, a);
  const and = (a: Bit, b: Bit) => not(nand(a, b));
  const or = (a: Bit, b: Bit) => nand(not(a), not(b));
  const xor = (a: Bit, b: Bit) => and(nand(a, b), or(a, b));
  const and3 = (a: Bit, b: Bit, c: Bit) => and(and(a, b), c);
  const and4 = (a: Bit, b: Bit, c: Bit, d: Bit) => and(and(a, b), and(c, d));
  const or3 = (a: Bit, b: Bit, c: Bit) => or(or(a, b), c);
  const or4 = (a: Bit, b: Bit, c: Bit, d: Bit) => or(or(a, b), or(c, d));
  const mux = (a: Bit, b: Bit, sel: Bit) => nand(nand(a, not(sel)), nand(b, sel));
  const mux8 = (a: Bit[], b: Bit[], sel: Bit) => a.map((bit, i) => mux(bit, b[i], sel));

  // GP4: propagate and generate signals for a 4-bit block.
  const gp4 = (a: Bit[], b: Bit[]) => {
    const p = a.map((bit, i) => xor(bit, b[i]));
    const g = a.map((bit, i) => and(bit, b[i]));
    return {
      p,
      g,
      G: or4(g[3], and(p[3], g[2]), and3(p[3], p[2], g[1]), and4(p[3], p[2], p[1], g[0])),
      P: and4(p[3], p[2], p[1], p[0]),
    };
  };

  // Sum4: the four sums of a block, with every carry computed from p, g and cin.
  const sum4 = (p: Bit[], g: Bit[], cin: Bit) => {
    const c1 = or(g[0], and(p[0], cin));
    const c2 = or3(g[1], and(p[1], g[0]), and3(p[1], p[0], cin));
    const c3 = or4(
      g[2],
      and(p[2], g[1]),
      and3(p[2], p[1], g[0]),
      and4(p[2], p[1], p[0], cin),
    );
    return { sum: [xor(p[0], cin), xor(p[1], c1), xor(p[2], c2), xor(p[3], c3)], c3 };
  };

  const adder8 = (a: Bit[], b: Bit[], cin: Bit) => {
    const lo = gp4(a.slice(0, 4), b.slice(0, 4));
    const hi = gp4(a.slice(4), b.slice(4));
    const c4 = or(lo.G, and(lo.P, cin));
    const c8 = or3(hi.G, and(hi.P, lo.G), and3(hi.P, lo.P, cin));
    const low = sum4(lo.p, lo.g, cin);
    const high = sum4(hi.p, hi.g, c4);
    return { sum: [...low.sum, ...high.sum], c7: high.c3, c8 };
  };

  const xs = toBits(x);
  const ys = toBits(y);
  const [op0, op1, op2] = toBits(OPS.indexOf(op));

  const isArithmetic = and(not(op2), not(op1));
  const subtract = and(isArithmetic, op0);

  const { sum, c7, c8 } = adder8(xs, ys.map((bit) => xor(bit, subtract)), subtract);
  const andOut = xs.map((bit, i) => and(bit, ys[i]));
  const orOut = xs.map((bit, i) => or(bit, ys[i]));
  const xorOut = xs.map((bit, i) => xor(bit, ys[i]));
  const notOut = xs.map((bit) => not(bit));
  const none = toBits(0);

  // Mux8Way8: pick one result with the three bits of `op`.
  const out = mux8(
    mux8(mux8(sum, sum, op0), mux8(andOut, orOut, op0), op1),
    mux8(mux8(xorOut, notOut, op0), mux8(none, none, op0), op1),
    op2,
  );

  const any = or(
    or(or(out[0], out[1]), or(out[2], out[3])),
    or(or(out[4], out[5]), or(out[6], out[7])),
  );

  return {
    out: fromBits(out),
    zero: not(any),
    negative: out[7],
    overflow: and(xor(c7, c8), isArithmetic),
    carry: and(c8, isArithmetic),
    nands,
  };
}

export function toBits(value: number): Bit[] {
  return Array.from({ length: 8 }, (_, i) => ((value >> i) & 1) as Bit);
}

function fromBits(bits: Bit[]): number {
  return bits.reduce<number>((total, bit, i) => total + bit * 2 ** i, 0);
}

/** One sentence on why the result is what it is. */
export function explain(x: number, y: number, op: Op, { out, carry, overflow }: AluResult): string {
  switch (op) {
    case "ADD":
      if (carry) {
        return `Why ${out}? ${x} + ${y} is ${x + y}, and that needs nine bits. Only eight fit, and the ninth leaves as the carry.`;
      }
      if (overflow) {
        return `Why ${out}, with an overflow? As unsigned numbers it fits. As signed ones the maximum is 127, so it wraps to −${256 - out}.`;
      }
      return `Why ${out}? The sum bits come from XOR gates, the carries from AND and OR gates, and the total fits in eight bits.`;
    case "SUB":
      return x < y
        ? `Why ${out}? ${x} − ${y} is −${y - x}, and in eight bits that wraps around to ${out}.`
        : `Why ${out}? There is no subtractor. The ALU flips the bits of ${y}, adds one, and adds the result to ${x}.`;
    case "NOT":
      return `Why ${out}? Every bit of ${x} is flipped, and Y is ignored.`;
    case "AND":
      return `Why ${out}? A bit is 1 only where X and Y both have a 1.`;
    case "OR":
      return `Why ${out}? A bit is 1 where X or Y has a 1.`;
    case "XOR":
      return `Why ${out}? A bit is 1 only where X and Y differ.`;
  }
}
