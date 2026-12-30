import type { Entry } from "./types";

export type Role = {
  company: string;
  dateRange: string;
  title: string;
  entries: Entry[];
};

export const experience: Role[] = [
  {
    company: "IKERLAN",
    dateRange: "Jan 2026 – Present",
    title: "AI Researcher & ML Engineer",
    entries: [
      {
        title: "Generative AI for Anomaly Explanation & Threshold Optimization",
        summary: "Multi-agent LangGraph system on GCP that explains anomalies and recommends thresholds.",
        result: "Diagnosis time cut from 45 minutes to under 2",
        tags: ["LangGraph", "MCP", "GCP", "Qdrant"],
        bullets: [
          "Architected and deployed a multi-agent generative AI system on GCP Cloud Run using Docker containers, triggered by Cloud Scheduler and orchestrated via Google Pub/Sub Push subscriptions.",
          "Built a custom MCP (Model Context Protocol) Server in Python that abstracts database queries to a GCP-hosted PostgreSQL instance, exposing structured tools for time-series retrieval, statistical summaries, and metadata lookup.",
          {
            text: "Developed two MCP Client agents, both implemented with LangGraph state machines:",
            subBlocks: [
              {
                title: "Anomaly Explainer Agent",
                body: "An orchestrator with access to two specialized sub-agents (a data analyst agent for statistical decomposition and a domain expert agent encoding maintenance knowledge), producing natural-language explanations of detected anomalies with root cause probabilities.",
              },
              {
                title: "Threshold Recommender Agent",
                body: "A linear multi-agent pipeline with five stages: (1) rule discoverer identifying candidate threshold rules from historical data, (2) variable selector choosing the most informative sensor signals, (3) data analyzer computing distributions and extreme value statistics, (4) recommender agent proposing optimal thresholds with confidence intervals, and (5) critic agent validating recommendations against past failure cases.",
              },
            ],
          },
          "Integrated Qdrant as the vector store for conversational memory, enabling the system to maintain context across multiple sensor review sessions and avoid repeating previously rejected recommendations.",
          "Instrumented the entire pipeline with DeepEval for metric computation (correctness, faithfulness, relevance) and OpenTelemetry for distributed tracing, achieving an average response correctness of 0.87 across 500 evaluated queries.",
          "Results: the system detects 72% of machinery alerts and failures that human-designed static thresholds miss, reducing false alarm rate by 34% and cutting average diagnosis time from 45 minutes to under 2 minutes.",
          "All LLM calls routed through Vertex AI (Gemini and Claude models), with automatic fallback and prompt caching for cost optimization.",
        ],
      },
      {
        title: "Enterprise Chatbot",
        summary: "Multi-agent RAG chatbot routing questions to databases and LDAP-protected documents.",
        result: "91% accuracy on 200 questions validated by domain experts",
        tags: ["LangGraph", "RAG", "pgvector", "Azure"],
        bullets: [
          "Co-developed a production multi-agent RAG chatbot capable of answering any question about the client company's operations, personnel, processes, and documentation.",
          "Designed a LangGraph orchestrator agent that classifies incoming queries and routes them to one or more of three specialized sub-agents — enabling both single-source and cross-source answers.",
          "Three specialized sub-agents: Two query separate PostgreSQL databases (one for business KPIs and operational metrics, one for document metadata) via SELECT queries with semantic search over column descriptions using pgvector; the third connects to the company's local network file shares via LDAP authentication, indexes documents into a pgvector embedding store, and performs retrieval-augmented generation over the content. All three are routed by a LangGraph orchestrator agent that classifies incoming queries and enables cross-source answers.",
          "LDAP integration: Implemented secure authentication against the company's Active Directory, ensuring the chatbot only accesses files and data that the querying user has permission to see.",
          "Deployed on Azure Container Apps using Anthropic's Claude Haiku model via Azure Marketplace, with Azure OpenAI embeddings for the RAG pipeline.",
          "Achieved sub-3-second response time for database queries and sub-8-second for RAG queries, with an overall answer accuracy of 91% measured on a curated test set of 200 questions validated by domain experts.",
        ],
      },
      {
        title: "Multi-Agent Communication",
        summary: "A2A-based multi-agent communication with agent harnesses, benchmarks and persistent memory.",
        tags: ["A2A", "Agent harness", "Mem0", "Agent memory", "Benchmarking"],
        status: "In progress",
        bullets: [
          "Built a multi-agent communication system based on the A2A (Agent2Agent) protocol.",
          "Defined agent harnesses and implemented benchmarks to evaluate agents under different harness configurations, including memory evaluation.",
          "Applied different memory techniques within the harness, such as SQL over event logs, Mem0, and Top-K retrieval over a vector store.",
          "Designed a memory architecture covering short-term, long-term, factual, and permanently persisted memory.",
          "Implemented a \"Dreamer\" agent for memory consolidation.",
        ],
      },
      {
        title: "Data Anonymization Engine",
        summary: "GLiNER-based PII and secret detection served through a FastAPI anonymization API.",
        result: "Finds 94.7% of the secrets embedded in 200 real repositories",
        tags: ["GLiNER", "FastAPI", "XGBoost", "Docker"],
        status: "Completed",
        bullets: [
          "Conducted a systematic benchmark of 15+ HuggingFace models (BERT-based, RoBERTa, FLERT, GLiNER variants, and BiLSTM-CRF baselines) for named entity recognition of personal data (names, IDs, emails, phone numbers, addresses) on Spanish and English corpora.",
          "Selected NVIDIA's GLiNER as the best trade-off between accuracy and inference speed, achieving an F1 of 0.89 on the held-out test set.",
          "Built a production-grade FastAPI service exposing a unified anonymization API for plain text, PDF documents (via PyMuPDF), and CSV files with configurable entity masking strategies (redaction, pseudonymization, generalization).",
          "Extended the model's capabilities beyond personal data: fine-tuned GLiNER on a custom synthetic dataset of 5,000 annotated code snippets to detect secrets, API keys, tokens, passwords, and certificates in source code repositories.",
          "Designed a two-stage classification pipeline: Stage 1 applies the fine-tuned GLiNER for candidate extraction (recall of 0.97); Stage 2 feeds all candidates into an XGBClassifier with 12 hand-crafted features (entropy, character distributions, keyword proximity, context window embeddings) to filter false positives — achieving a final precision of 0.91 and recall of 0.95.",
          "Benchmarked the complete pipeline on 200 real GitHub repositories, correctly identifying 94.7% of all embedded secrets with fewer than 3 false positives per 1,000 lines of code.",
          "Containerized the service with Docker and deployed with automated CI/CD via GitHub Actions.",
        ],
      },
      {
        title: "Federated Learning Platform",
        summary: "Plug-and-play federated training of a PINN with LoRA updates over Flower.",
        tags: ["Flower", "PINN", "LoRA", "Kubernetes"],
        bullets: [
          "Designed and built a federated learning platform enabling non-expert users to contribute to collaborative model training with zero ML knowledge required.",
          "Users simply download and run a Docker image that automatically connects to the federation server, authenticates, and participates in training — no setup, no configuration, no ML expertise needed.",
          "Built on Flower framework with a horizontal federated learning topology: each client trains locally on private data, and only model updates (LoRA adapters) are shared with the central server.",
          "Core model is a Physics-Informed Neural Network (PINN) that incorporates physical conservation laws into the loss function, enabling accurate predictions even with sparse training data — critical for industrial settings where labeled data is expensive.",
          "Novel contribution: arbitrary-length input embedding layer that maps variable-length feature vectors to a fixed-dimensional representation, allowing heterogeneous clients with different sensor configurations to participate in the same federation round.",
          "Backend (FastAPI + Flower server) and frontend (monitoring dashboard with real-time federation round visualization) deployed on a private Kubernetes cluster with automated scaling.",
          "Implemented the A2A (Agent2Agent) protocol with a governance and traceability layer over agent communications.",
        ],
      },
      {
        title: "Recommendation Engine",
        summary: "LambdaMART ranker for an extremely imbalanced matching problem on AWS.",
        result: "Over 300% better NDCG@5 than the previous heuristic",
        tags: ["XGBRanker", "AWS", "Feature store", "Ranking"],
        status: "In progress",
        bullets: [
          "Currently developing a highly challenging recommendation system for a real-world matching problem with extreme class imbalance — approximately 1 positive sample per 10,000 negatives per query ID, with very limited total data volume.",
          "Engineered the end-to-end data pipeline: extract data from multiple AWS sources (S3 buckets for raw logs, RDS PostgreSQL for user profiles and historical interactions, Kinesis for real-time event streams), transform via Python jobs, and load into a feature store built on PostgreSQL.",
          "Implemented a LambdaMART model using XGBRanker, optimized via Bayesian hyperparameter search over learning rate, max depth, and number of leaves. The model outperforms the previous heuristic baseline by over 300% in NDCG@5.",
          "Engineered 30+ features: user behavioral features, item popularity metrics, cross-features via FM-style pairwise interactions, and contextual features.",
          "Addressed the extreme imbalance with negative sampling strategies: hard negative mining (sampling negatives that are most similar to positives in embedding space) combined with a dynamic ratio that adapts per training epoch.",
          "This is the most technically demanding ML engineering project I have undertaken, requiring deep expertise in data engineering, feature engineering, imbalanced learning, ranking models, and cloud infrastructure — all within a single end-to-end system.",
        ],
      },
    ],
  },
  {
    company: "NTT DATA",
    dateRange: "Mar 2025 – Aug 2025",
    title: "Data Scientist Intern",
    entries: [
      {
        title: "Healthcare analytics and OMOP pipeline",
        summary: "Healthcare analytics: dashboards, data quality analysis and an OMOP ETL pipeline.",
        tags: ["Streamlit", "Spark", "OMOP", "SQL Server"],
        bullets: [
          "Built an interactive dashboard to display medical insights about kidney health using Streamlit, pandas, and matplotlib.",
          "Performed an extensive exploratory data analysis on the characteristics of the Spanish population to derive features and insights related to healthcare center attendance by location, sociodemographic context, age, and other personal variables, leveraging pandas and NumPy.",
          "Conducted a data quality and completeness analysis on two different healthcare databases (BDCAP and RAE-CMBD) to identify problematic variables for future developments, using pandas and ydata-profiling.",
          "Analyzed bias and population representativeness in BDCAP and RAE-CMBD compared to the overall population, ensuring suitability for integration into a unified OMOP-format database.",
          "Developed the entire ETL pipeline from scratch to extract, transform, and load both BDCAP and RAE-CMBD databases into a common OMOP structure, using pymssql, pandas, and Spark.",
          "Managed the creation, loading, and maintenance of the final OMOP-format database in Microsoft SQL Server.",
        ],
      },
    ],
  },
  {
    company: "NTT DATA",
    dateRange: "Feb 2024 – Aug 2024",
    title: "Software Developer Intern",
    entries: [
      {
        title: "Java microservices",
        summary: "Java Spring Boot microservices, REST APIs, testing and CI/CD fixes.",
        tags: ["Spring Boot", "JPA", "Mockito", "Jenkins"],
        bullets: [
          "Worked in a microservices environment, building several RESTful API implementations with JPA Hibernate to handle database queries, implement business logic following best practices, and deliver responses to the frontend using Java SpringBoot.",
          "Fixed multiple issues related to incorrect or missing frontend-to-backend requests, debugging with Postman and Java SpringBoot.",
          "Resolved logging issues by configuring Log4j, which improved error tracing and debugging efficiency across the project.",
          "Fixed a bug in the project's CI/CD pipeline, specifically in the Jenkinsfile during merge request acceptance.",
          "Developed and executed unit tests with Mockito, identifying and resolving several logic errors in the codebase.",
          "Worked under the Agile methodology, participating in Scrum ceremonies (sprints, story points, daily meetings) and using Jira and Confluence to track progress and collaborate with the team.",
        ],
      },
    ],
  },
];
