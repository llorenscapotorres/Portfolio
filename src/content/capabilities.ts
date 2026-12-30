export type Capability = {
  title: string;
  body: string;
  /** Where on the page the claim is backed up. */
  seen?: { label: string; href: string }[];
};

const anomaly = {
  label: "Anomaly explanation",
  href: "#generative-ai-for-anomaly-explanation-threshold-optimization",
};
const chatbot = { label: "Enterprise chatbot", href: "#enterprise-chatbot" };
const a2a = { label: "Multi-agent communication", href: "#multi-agent-communication" };
const anonymization = { label: "Anonymization engine", href: "#data-anonymization-engine" };
const federated = { label: "Federated learning", href: "#federated-learning-platform" };

export const capabilities: Capability[] = [
  {
    title: "Agents and orchestration",
    body: "LangGraph systems in two shapes: an orchestrator that routes each question to three specialized agents, and a five-stage pipeline that ends in a critic.",
    seen: [chatbot, anomaly],
  },
  {
    title: "Workflows",
    body: "Event-driven runs with nobody pressing a button: Cloud Scheduler publishes to Pub/Sub, and Pub/Sub pushes the work to agents on Cloud Run.",
    seen: [anomaly],
  },
  {
    title: "Harnesses",
    body: "I define agent harnesses and benchmark agents under different configurations, memory included, to find out which one is actually better.",
    seen: [a2a],
  },
  {
    title: "Skills and tools",
    body: "A custom MCP server in Python puts structured tools between agents and the database. Skills apply the same idea to know-how: instructions an agent loads only when the task needs them.",
    seen: [anomaly],
  },
  {
    title: "Memory and retrieval",
    body: "Short-term, long-term, factual and permanent memory over SQL event logs, Mem0 and vector search, with a “Dreamer” agent that consolidates it. RAG on pgvector, conversational memory on Qdrant.",
    seen: [a2a, chatbot],
  },
  {
    title: "Evaluations and tracing",
    body: "DeepEval for correctness, faithfulness and relevance: 0.87 average correctness over 500 queries. 91% accuracy on 200 questions validated by experts. OpenTelemetry traces across the whole pipeline.",
    seen: [anomaly, chatbot],
  },
  {
    title: "CI/CD and deployment",
    body: "Docker everywhere, automated CI/CD with GitHub Actions, and systems running on Cloud Run, Azure Container Apps and a private Kubernetes cluster.",
    seen: [anonymization, federated],
  },
  {
    title: "Fine-tuning",
    body: "For when a prompt is not the answer: GLiNER, picked from a benchmark of more than 15 models, then fine-tuned on 5,000 annotated snippets to find secrets in code.",
    seen: [anonymization],
  },
  {
    title: "Security, cost and governance",
    body: "Answers limited to the files each user may see through Active Directory. Model fallback and prompt caching. Agent-to-agent (A2A) messages that can be governed and traced.",
    seen: [chatbot, anomaly, federated],
  },
];
