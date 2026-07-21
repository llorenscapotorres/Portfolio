export type EducationEntry = {
  title: string;
  meta: string;
  bullets: string[];
};

export const education: EducationEntry[] = [
  {
    title: "BSc in Mathematics",
    meta: "Universitat de les Illes Balears (UIB) · Completed",
    bullets: [
      "Strong foundation in Algebra, Probability, and Statistics, enabling rigorous reasoning and research capabilities.",
      "Problem-solving and resilience: trained to face complex and abstract problems with confidence.",
      "Hands-on experience applying mathematical concepts through Python programming.",
      "Analytical mindset, logical thinking, and ability to design solutions from first principles.",
    ],
  },
  {
    title: "MSc in Big Data Analytics",
    meta: "Universitat de les Illes Balears (UIB) · Completed",
    bullets: [
      "Practical experience in data analysis and machine learning using Python and R.",
      "Exposure to Big Data frameworks: Apache Spark for distributed data processing.",
      "Basic knowledge of Cloud Computing and Docker for scalable ML workflows.",
      "Team-based projects applying ML to real-world datasets, bridging theory with industry practice.",
    ],
  },
  {
    title: "Generative AI for Start-ups and Scale-ups",
    meta: "Glasgow · Certification",
    bullets: [
      "Hands-on course focused on applying generative AI to real business problems faced by start-ups and scale-ups, rather than generative AI theory in the abstract.",
      "Covered how to scope, design, and prototype generative AI-based solutions under the constraints typical of early-stage companies: limited data, limited budget, and the need to validate an idea quickly.",
      "Worked through the practical decisions involved in turning a generative AI idea into a viable product: choosing the right model/tooling for the problem, prompting and system design, and evaluating whether a solution is actually solving the business problem it's aimed at.",
    ],
  },
];
