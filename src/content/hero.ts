export const hero = {
  lead: "I'm an AI engineer and mathematician at IKERLAN. I design the whole system around the model: orchestration, workflows, skills, harnesses, memory, evaluations and CI/CD, deployed on Azure, GCP and AWS.",
  facts:
    "MSc in Big Data Analytics, BSc in Mathematics. Based in Menorca, Spain, and open to relocating to Switzerland.",
};

export type Rung = {
  layer: string;
  text: string;
  evidence?: { label: string; href: string };
};

/** The headline, followed by one answer for each time the visitor asks "Why?". */
export const ladder: Rung[] = [
  {
    layer: "Agents",
    text: "I build AI agents that work in production.",
  },
  {
    layer: "Harness",
    text: "Because I engineer everything around the model: the tools it can use, what it remembers, how it is evaluated and when it has to stop.",
    evidence: { label: "Multi-agent communication", href: "#multi-agent-communication" },
  },
  {
    layer: "Model",
    text: "Because on its own, a language model does one thing: it predicts the next token.",
  },
  {
    layer: "Training",
    text: "Because that is what it was trained for. Gradient descent adjusted its weights, step by step, to make one number smaller: the loss.",
    evidence: { label: "Gradient descent in plain C", href: "#lowml" },
  },
  {
    layer: "Calculus",
    text: "Because the gradient points uphill, so a small step the other way goes down.",
    evidence: { label: "Mathematics degree", href: "#bsc-in-mathematics" },
  },
  {
    layer: "Arithmetic",
    text: "Because up close, every smooth curve is almost a straight line, and a line is only a multiplication and an addition. A chip can do both with adders.",
    evidence: { label: "My 8-bit ALU, running on this page", href: "#alu" },
  },
  {
    layer: "Logic gates",
    text: "Because adding two bits is an XOR and carrying is an AND, and both can be built from a single gate: NAND. That is as deep as I have built so far.",
    evidence: { label: "The rest of my low-level work", href: "#low-level" },
  },
];
