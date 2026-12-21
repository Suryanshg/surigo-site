// Screenshot images — imported as ES modules so Vite bundles them correctly
// and resolves paths properly when deployed to GitHub Pages (/surigo-site/ base).
import imgSoftPrompts from './assets/images/SoftPromptsDiagram.webp';
import imgAnizenith from './assets/images/Anizenith.webp';
import imgAgenticGraphRAG from './assets/images/AgenticGraphRAG.svg';
import imgAICarRacing from './assets/images/AI-CarRacing.webp';
import imgWPISeal from './assets/images/WPI-seal.webp';

// Used by every Contact / Email button and the contact dialog
export const contactEmail = "sgoyal@wpi.edu";

export const heroAboutText = `
MS CS at WPI (Dec 2026, 4.0 GPA), with 3 years building reactive, high-throughput payment systems at Visa.
I work across distributed systems and applied AI. My research covers LLM interpretability (EACL 2027)
and self-querying ASR for meeting assistants.
`

// Short proof points shown as chips under the intro
export const heroStats = [
    { strong: "3 yrs", text: "SWE @ Visa Inc." },
    { strong: "EACL 2027", text: "Co-first author" },
    { strong: "4.0 GPA", text: "MS CS @ WPI" }
];

export const funFacts = {
    title: "Beyond the Code",
    intro: "When I'm not building systems or debugging issues, you'll find me...",
    items: [
        { emoji: "⚽", label: "Cheering for Real Madrid" },
        { emoji: "💪🏼", label: "Hypertrophy Training" },
        { emoji: "🍔", label: "Culinary Exploration" },
        { emoji: "🧑‍🍳", label: "Kitchen Alchemist" },
        { emoji: "🎱", label: "Cue sports tactician" },
        { emoji: "♟️", label: "Hunting for checkmates" },
    ]
};


// Experience entries use `highlights`: grouped bullet lists, one group per
// sub-project. main.js falls back to a plain `description` string if present.
// `summary` is the one-liner shown while the role is collapsed.
export const experienceData = [
    {
        title: "Senior Software Engineer",
        company: "Visa Inc.",
        logoIcon: "cc-visa",
        date: "July 2024 – June 2025",
        summary: "Delivered a reactive FX-rate matching service, a REST API simulator adopted by 10+ teams, and an agentic CLI that fixes SonarQube code smells.",
        highlights: [
            {
                heading: "Dynamic Currency Conversion",
                points: [
                    "Built, on a team, a reactive microservice (Java, Spring WebFlux, reactive PostgreSQL) that lets users register a target foreign-exchange rate, matches live market rates against those standing requests, and notifies users on fulfillment. Delivered feature-complete ahead of launch.",
                    "Owned the rate-ingestion path end to end: a scheduled 30-minute integration with Visa's internal EFX rate service feeding an async Caffeine cache across 55 currencies, chosen so cache refresh never stalls the reactive request path."
                ]
            },
            {
                heading: "ResponseMan: Programmable REST API Simulator",
                points: [
                    "Built a programmable REST API simulator (GraalVM JavaScript, Spring WebFlux, MongoDB) that unblocked integration testing against downstream services that were still in delivery, unavailable or flaky. Adopted by 10+ teams to mock 100+ endpoints, replacing the ~1 day each team spent hand-rolling throwaway simulators."
                ]
            },
            {
                heading: "Agentic SonarQube Remediation CLI",
                points: [
                    "Built an agentic CLI (Python, LangChain, GPT-4o, Mistral NeMo) that remediates SonarQube code smells, with human-in-the-loop review on every run. It reduced a ~1-day-per-repo manual chore each monthly release.",
                    "Shipped the first version in 2 weeks against a ~1-month estimate, despite deliberately unclear PoC requirements.",
                    "Drove adoption across 5 pilot teams, reaching 10+ findings remediated per session per team. Pilot use mapped what the agent could handle: info and minor findings worked zero-shot, while major and critical ones needed human correction."
                ]
            },
            {
                heading: "LLM-based Developer Tooling Prototypes",
                points: [
                    "Prototyped an LLM-powered IntelliJ code-search plugin (TreeSitter, MongoDB text search) over access-restricted internal repos, removing cross-timezone dependencies on library-owning teams for API usage examples.",
                    "Built a RAG chatbot proof of concept (GPT-4o, text-embedding-ada-002) over PDFs and Confluence to centralize scattered product documentation for PMs."
                ]
            },
            {
                heading: "Engineering Culture",
                points: [
                    "Drove GenAI adoption across ~30 engineers through internal tech talks on giving LLM tools the right context, and onboarded developers onto GitHub Copilot and internal LLM tooling.",
                    "Led detail-oriented pull request reviews to enforce code quality and mentor peers."
                ]
            }
        ],
        skills: ["Java (Spring WebFlux)", "Python", "LangChain", "Agentic AI", "RAG", "MongoDB", "Caffeine"]
    },
    {
        title: "Software Engineer",
        company: "Visa Inc.",
        logoIcon: "cc-visa",
        date: "June 2022 – June 2024",
        summary: "Shipped reactive microservices for Visa's Alias Directory (100+ client banks), tuned them under load, and de-risked its migration to GCP.",
        highlights: [
            {
                heading: "Alias Directory Service: Reactive Microservices",
                points: [
                    "Engineered reactive microservices (Spring WebFlux) for Visa's multi-datacenter Alias Directory Service, which resolves a consumer's email or phone number into card and bank account details for 100+ client banks across CEMEA.",
                    "Load-tested to 500 TPS per service against 250 TPS production volume, at P99 latencies from ~10 ms on stateless services to ~200 ms on stateful, database-backed ones.",
                    "Load testing surfaced race conditions in read-then-conditional-write paths that were invisible at production volume. Fixed them by converting those paths to atomic upserts.",
                    "Used VisualVM profiling to trace event-loop threads blocked inside shared platform libraries documented as non-blocking. An experiment excluding them raised throughput 50% and cut CPU 21% and P99 latency 30%, evidence that drove the platform team toward reactive support.",
                    "Built the services' first consolidated observability stack (Prometheus, Micrometer, Grafana)."
                ]
            },
            {
                heading: "Data Migration & Directory Consolidation",
                points: [
                    "De-risked migrating Alias Directory data from Visa's datacenter to GCP, consolidating a directory inherited through an acquisition. Load-tested realistic client traffic (JMeter) and implemented message-level encryption (Nimbus JOSE) and mTLS for transit over the public internet.",
                    "Migrated client banks in phases, smallest first, with both datacenters live for 6 weeks. Wrote a client-agnostic rollback script in advance, so one bank's migration could be undone without affecting the other 99+."
                ]
            },
            {
                heading: "Engineering Quality & Delivery",
                points: [
                    "Cut build times 72% by stripping legacy repos of dead code, unused dependencies and redundant Maven plugins.",
                    "Built automated test pipelines (Postman, Newman, Bash) targeting API contract drift and DB write inconsistencies, reducing reported production bugs 75%.",
                    "Sustained 90%+ test coverage and met release-gate compliance through Checkstyle, SonarQube and NexusIQ remediation."
                ]
            },
            {
                heading: "Production Support & Stakeholders",
                points: [
                    "Root-caused production incidents through Splunk and Loki log tracing with correlation-ID distributed tracing across the datacenter and GCP, shipping code fixes and per-client DB repair scripts.",
                    "Demoed every Alias Directory feature to VPs, Senior Directors and PMs, and co-drafted release notes and client-facing communications for the migration."
                ]
            }
        ],
        skills: ["Java (Spring Boot / Spring WebFlux)", "Load Testing", "Prometheus & Grafana", "CI/CD Automation", "Latency & Throughput Optimization", "Distributed Tracing"]
    },
    {
        title: "Software Engineer Intern",
        company: "Visa Inc.",
        logoIcon: "cc-visa",
        date: "May 2020 – July 2020, May 2021 – August 2021",
        summary: "Raised Alias Directory throughput 25% by tuning outbound HTTP calls, and built a Spring Boot e-gift card app.",
        highlights: [
            {
                points: [
                    "Optimized outbound HTTP call configurations for Visa's Alias Directory service through performance testing, boosting throughput 25%.",
                    "Built \"Visa Touch\", a Spring Boot + PostgreSQL web app for sending personalized e-gift cards, and authored a white paper proposing facial-recognition-based contactless payments."
                ]
            }
        ],
        skills: ["Java (Spring Boot)", "PostgreSQL", "Performance Testing", "RESTful APIs"]
    }
];

export const skillsData = [
    {
        skillType: "Programming Languages",
        icon: "code",
        skillsList: ["Java", "Python", "JavaScript", "C++", "C", "Bash"]
    },
    {
        skillType: "AI/ML",
        icon: "brain",
        skillsList: ["PyTorch", "vLLM", "NumPy", "LangChain", "LangGraph", "Hugging Face", "Tensorboard", "Pandas", "RAG", "LoRA / QLoRA", "LLM-as-a-Judge", "Gymnasium"]
    },
    {
        skillType: "Backend & Web",
        icon: "server",
        skillsList: ["Spring Boot", "Spring WebFlux", "FastAPI", "GraalVM", "Maven", "Postman", "Mockito", "Apache Kafka", "Caffeine", "REST APIs"]
    },
    {
        skillType: "Databases",
        icon: "database",
        skillsList: ["MongoDB", "MySQL", "PostgreSQL", "Neo4j", "ChromaDB"]
    },
    {
        skillType: "DevOps & Observability",
        icon: "gears",
        skillsList: ["Git", "Linux", "Docker", "GitHub Actions", "AWS", "GCP", "Azure", "SLURM", "Grafana", "Prometheus", "Splunk", "Loki", "JMeter", "VisualVM", "Distributed Tracing"]
    },
    {
        skillType: "Agentic Engineering",
        icon: "robot",
        skillsList: ["Claude Code", "Antigravity", "GitHub Copilot", "MCP", "Spec-driven workflows (CLAUDE.md / AGENTS.md)", "Human-in-the-loop guardrails"]
    },

];

export const educationData = [
    {
        institution: "Worcester Polytechnic Institute",
        logo: imgWPISeal,
        location: "Worcester, MA",
        degree: "M.S. Computer Science",
        date: "Dec 2026",
        coursework: "Generative AI, Natural Language Processing, Reinforcement Learning, MLDevOps",
        awards: "Best Paper Presentation (Generative AI course)",
        gpa: "4.0"
    },
    {
        institution: "Worcester Polytechnic Institute",
        logo: imgWPISeal,
        location: "Worcester, MA",
        degree: "B.S. Computer Science",
        date: "May 2022",
        coursework: "Machine Learning, Artificial Intelligence, Analysis of Algorithms, Data Visualization, Software Engineering",
        awards: "High Distinction, Presidential Merit Scholarship, Provost's Major Qualifying Project Award (Honorable Mention), Charles O. Thompson Scholar",
        gpa: "3.93"
    }
];

// Projects use `points` (bullet list, shown when expanded) and `summary`
// (always visible). `category` is the small label above the title.
// Optional links: `link` (GitHub), `pdfLink` (paper), `hfLink` (Hugging Face).
// `screenshotFit: "contain"` shows the whole image (for diagrams) instead of cropping it;
// `screenshotBg` fills the space around a contained image (default white);
// `screenshotLayout: "wide"` puts a very wide image across the top of the card.
export const projectsData = [
    {
        title: "Learning to Translate from Soft to Hard LLM Prompts",
        category: "Research · EACL 2027",
        summary: "Fine-tuned Llama-3.1-8B (LoRA) to decode soft prompt embeddings into readable task descriptions, beating the prior state of the art on every evaluation suite.",
        points: [
            "Co-first-authored a paper accepted at EACL 2027 that trains a translator (LoRA fine-tuned Llama-3.1-8B-Instruct) to decode soft prompt embeddings into fluent natural-language task descriptions.",
            "Outperformed the prior state of the art (InSPEcT) on every evaluation suite: 0.80 Recall / 0.68 F1 on a 5,500-task classification suite where InSPEcT scored 0/0, and 0.238 vs 0.143 Prompt ROUGE-L on general instruction tasks.",
            "Verbalizations used as standalone prompts kept 32% of the soft prompt's task performance (InSPEcT: 13%) and transferred to gpt-4o-mini with no drop.",
            "Engineered two Datasets-of-Datasets (5,500 synthetic tasks, 2.75M sentences) via vLLM with Pydantic-guided decoding, managed in a schema-validated SQLite pipeline.",
            "A reusable translator trains in 3 days, against InSPEcT's projected 9 days (General) to 95 days (Classification) of search per Dataset-of-Datasets. Datasets and 3 LoRA checkpoints are released on Hugging Face."
        ],
        link: "",
        pdfLink: "https://arxiv.org/pdf/2605.27642",
        hfLink: "https://huggingface.co/Suryanshg",
        screenshot: imgSoftPrompts,
        screenshotLayout: "wide", // very wide diagram: full-width banner on top of the card
        skills: ["LLM Fine-Tuning (LoRA)", "vLLM", "Dataset Engineering", "SQLite", "PyTorch", "Hugging Face"]
    },
    {
        title: "AniZenith",
        category: "Full-stack AI · Multi-cloud",
        summary: "A RAG-powered anime discovery chatbot grounded in real show metadata, with cloud and local inference paths and deployments on AWS, GCP and Azure.",
        points: [
            "Built a RAG-powered anime discovery chatbot (FastAPI, JavaScript) after a plain LLM recommender hallucinated non-existent shows. Recommendations are grounded in real show metadata via MongoDB Vector Search.",
            "Designed a dual-inference architecture: users can switch between a cloud-hosted Hugging Face LLM and a CPU-hosted local fallback, so the app keeps working through API outages and rate limits.",
            "Containerized the stack into one Docker image and deployed it on AWS ECS Fargate, GCP Cloud Run and Azure Container Apps, with per-cloud IAM, secret management and dedicated VPCs.",
            "Set up CI/CD with GitHub Actions (unit tests + image builds) and Prometheus/Grafana observability."
        ],
        link: "https://github.com/ShafathZ/AniZenithProject",
        pdfLink: "",
        screenshot: imgAnizenith,
        screenshotFit: "contain", // source is only 512px wide: cropping would enlarge and blur it
        screenshotBg: "#0b0d24",
        skills: ["Multi-Cloud Deployment (AWS / GCP / Azure)", "FastAPI", "GitHub Actions", "Docker", "MongoDB Vector Search"]
    },
    {
        title: "Yelp Restaurant QA Agent",
        category: "Agentic AI · Graph RAG",
        summary: "A two-agent LangGraph chatbot over a Neo4j knowledge graph of Yelp data, with ~3x the factual accuracy of GitHub Copilot Agent and a simple-RAG baseline.",
        points: [
            "Built an agentic Graph RAG chatbot after finding plain review-embedding RAG blind to Yelp's relational data (ratings, location, amenities). Engineered a Neo4j knowledge graph with bart-large-mnli zero-shot classification and review vector search.",
            "Designed a two-agent LangGraph architecture: a Gemini-2.5-Flash orchestrator that asks clarifying questions for under-specified queries and skips unneeded retrieval, routing to a Gemini-2.5-Pro Cypher retriever.",
            "Restricted the LLM to a read-only Cypher tool (mcp-neo4j-cypher) to guard against destructive queries, and containerized the database and MCP server with Docker.",
            "Achieved ~3x Factual Accuracy and ~2x Entity Recall over GitHub Copilot Agent and a simple-RAG baseline, judged by GPT-5 and Gemini 2.5 Pro."
        ],
        link: "https://github.com/Suryanshg/Yelp-Restaurant-QA-Agent",
        pdfLink: "",
        screenshot: imgAgenticGraphRAG,
        screenshotFit: "contain", // diagram: show whole image instead of cropping
        skills: ["LangGraph", "Neo4j", "Graph RAG", "Agentic RAG", "Docker", "LLM-as-a-Judge Eval"]
    },
    {
        title: "AI Car Racing",
        category: "Reinforcement Learning",
        summary: "PPO and A2C agents for car racing that average 829 reward, above good human play, after reward shaping stopped them cutting corners.",
        points: [
            "Caught the agent exploiting the reward by cutting corners through grass to skip track segments, and designed a reward-shaping wrapper penalizing grass contact that lifted mean rewards 62%.",
            "Trained PPO and A2C agents (PyTorch, Gymnasium) across CNN, MLP, attention and residual policies, reaching 829 average reward over 10 episodes, above good human play (~800)."
        ],
        link: "https://github.com/Suryanshg/AI-Car-Racing",
        pdfLink: "",
        screenshot: imgAICarRacing,
        skills: ["Deep Reinforcement Learning (PPO / A2C)", "PyTorch", "Gymnasium", "Reward Shaping"]
    }
];
