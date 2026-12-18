// Everything the site says about Devesh lives here.
// Facts come from his repos, README files and résumé. Nothing here is invented.

export const person = {
  name: "Devesh Yadav",
  handle: "devesh.yadav",
  role: "Backend software engineer",
  study: "B.Tech CSE · Delhi Technological University",
  city: "Delhi, India",
  line: "I build APIs and background workers that handle retries, concurrent edits and crashes.",
  email: "deveshh.work10@gmail.com",
  resume: "/devesh-yadav-resume.pdf",
  github: "Devesh-Yadav10",
  links: [
    { label: "GitHub", handle: "Devesh-Yadav10", url: "https://github.com/Devesh-Yadav10" },
    { label: "LinkedIn", handle: "devesh-yadav-a51b82290", url: "https://www.linkedin.com/in/devesh-yadav-a51b82290/" },
  ],
};

const queueForgeLive = "https://queueforge-devesh.onrender.com/";
const formForgeLive = "https://formforge-indol.vercel.app/";

export interface Product {
  liveUrl?: string;
  id: string;
  name: string;
  tagline: string;
  url: string;
  badge: string;
  meta: string;
  accent: string;
  accent2: string;
  diff: { del: string[]; add: string[] };
}

/** The builds the site leads with. */
export const products: Product[] = [
  {
    id: "formforge",
    liveUrl: formForgeLive,
    name: "FormForge",
    tagline: "See why the next question appears.",
    url: "https://github.com/Devesh-Yadav10/FormForge",
    badge: "workflow engine",
    meta: "React, TypeScript, PostgreSQL",
    accent: "#10BDA8",
    accent2: "#79EBDC",
    diff: {
      del: ["ask everyone the same questions", "guess which rule hid a field"],
      add: ["connect questions with YES and NO branches", "trace each decision with sample answers", "save each response once, even after a retry"],
    },
  },
  {
    id: "queueforge",
    name: "QueueForge",
    liveUrl: queueForgeLive,
    tagline: "What happens when a worker crashes mid-job?",
    url: "https://github.com/Devesh-Yadav10/QueueForge",
    badge: "Distributed job queue",
    meta: "Java 21, Spring Boot, PostgreSQL, Redis Streams",
    accent: "#9982FF",
    accent2: "#C7B6FF",
    diff: {
      del: ["lose a task when its worker stops", "submit the same job twice after a timeout"],
      add: ["recover work when a 15-second lease expires", "return the original job ID on retry", "inspect failed jobs and retry them from the dashboard"],
    },
  },
  {
    id: "navigate",
    name: "NAVIGATE 2.0",
    tagline: "When GPS goes dark, the phone keeps navigating.",
    url: "https://github.com/Devesh-Yadav10/Dead-Reckoning",
    badge: "flagship · SIH26168",
    meta: "Python, Kotlin · 11.32 m vs 37.51 m at a 5 s outage",
    accent: "#FF5A4E",
    accent2: "#FFB547",
    diff: {
      del: ["lose the position when GNSS drops", "drift off the road"],
      add: ["1D ResNet + BiGRU speed model feeds a 15-state ES-EKF", "OpenStreetMap road matching during outages", "Kotlin app runs both models on-device (ONNX)"],
    },
  },
  {
    id: "interview-accelerator",
    name: "Interview Accelerator",
    tagline: "Your toughest interviewer, on demand.",
    url: "https://interview-accelerator-delta.vercel.app",
    badge: "live",
    meta: "Web · Node.js, React, TypeScript",
    accent: "#3D5AFE",
    accent2: "#A9B8FF",
    diff: {
      del: ["rehearse answers to an empty room", "guess how you did"],
      add: ["paste a job description and résumé", "3-level adaptive voice mock interview", "Gemini 2.5 Flash scores it, with a labelled fallback"],
    },
  },
];

export interface Project {
  liveUrl?: string;
  name: string;
  kind: string;
  blurb: string;
  points: string[];
  stack: string[];
  url: string;
}

export const projects: Project[] = [
  {
    name: "QueueForge",
    liveUrl: queueForgeLive,
    kind: "Distributed systems / Job scheduling",
    blurb: "Open the live queue and click Run sample job. A Java worker fails on its first attempt, retries and returns the result under the same job ID. The free server can take a minute or two to wake up.",
    points: [
      "PostgreSQL row locks let workers claim different jobs concurrently. Redis Streams wakes idle workers.",
      "Supports priorities, cron schedules, exponential backoff and manual retries from the dead-letter queue.",
      "In a local k6 run, 200 jobs and 200 retries produced 200 unique IDs. The API responded in 8.76 ms at p95.",
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Redis Streams", "React", "Docker", "JUnit"],
    url: "https://github.com/Devesh-Yadav10/QueueForge",
  },
  {
    name: "FormForge",
    liveUrl: formForgeLive,
    kind: "Workflow engine · Forms",
    blurb:
      "A visual form builder that adapts to each answer. I wrote a rule interpreter and a graph engine so you can simulate a response and see exactly why a question appeared or was skipped.",
    points: [
      "Checks for cycles, unreachable questions and invalid rules before publishing",
      "Ties every response to the version the respondent opened",
      "Local k6 test with 500 virtual users: 7.75 ms p95 across 2,000 requests, zero duplicates after 500 retries",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "React Flow", "Express", "Docker"],
    url: "https://github.com/Devesh-Yadav10/FormForge",
  },
  {
    name: "ProdPilot",
    kind: "Static analysis · PRs",
    blurb:
      "Flags N+1 database queries in pull requests before they reach production. It walks the changed Python files with the ast module, finds queries inside nested loops and posts the report as a PR comment.",
    points: ["Estimates query count, QPS and pool use with plain arithmetic", "LLM summaries are optional (OpenAI SDK against Groq)", "Demo traffic numbers are synthetic"],
    stack: ["Python AST", "FastAPI", "GitHub Webhooks", "Gradio"],
    url: "https://github.com/Devesh-Yadav10/ProdPilot",
  },
  {
    name: "Booking Specialist",
    kind: "LLM agents",
    blurb:
      "Two LangGraph agents. A triage agent answers questions and detects booking intent; a booking specialist resolves phrases like \"tomorrow at 2pm\" before any tool runs.",
    points: ["SQLite UNIQUE(date, time) makes double-booking impossible", "Offers free slots when one is taken", "Falls back to regex parsing without an API key"],
    stack: ["LangGraph", "Groq", "SQLite", "Gradio"],
    url: "https://github.com/Devesh-Yadav10/Booking-specialist-triage-agent",
  },
  {
    name: "GigaCorp AI Assistant",
    kind: "RAG · citations",
    blurb:
      "Answers customer questions from a FAQ PDF. Gemini embeddings and a FAISS index retrieve the 3 closest chunks; Llama 3.3 70B on Groq answers only from them.",
    points: ["Inline citations on every answer", "Streamed into a Gradio chat", "The index is built once by a separate script"],
    stack: ["RAG", "FAISS", "Gemini Embeddings", "LangChain"],
    url: "https://github.com/Devesh-Yadav10/Customer-assistant",
  },
  {
    name: "Drowsiness Detector",
    kind: "Computer vision",
    blurb:
      "Haar cascades find the face and eyes, a small CNN trained on the MRL Eye dataset classifies each eye, and an alarm fires on its own thread after 5 seconds closed.",
    points: ["97.0% best validation accuracy (epoch 2 of my training run)", "On exit, the session's closed-eye frames fine-tune the model"],
    stack: ["OpenCV", "TensorFlow", "Keras", "CNN"],
    url: "https://github.com/Devesh-Yadav10/Drowsiness-Detector",
  },
];

export interface Track {
  id: string;
  label: string;
  tools: string[];
  highlight?: boolean;
}

export const tracks: Track[] = [
  { id: "V3", label: "Backend", highlight: true, tools: ["Spring Boot", "Node.js", "Express", "FastAPI", "REST APIs", "Redis Streams", "GitHub Webhooks"] },
  {
    id: "A1",
    label: "AI",
    tools: ["LLM agents", "LangGraph", "LangChain", "RAG", "FAISS", "Gemini API", "Groq", "Computer vision", "OpenCV", "TensorFlow", "Keras", "PyTorch", "ONNX Runtime", "Sensor fusion"],
  },
  { id: "V1", label: "Languages", tools: ["Java", "Python", "TypeScript", "SQL", "Kotlin"] },
  { id: "V2", label: "Frontend", tools: ["React", "Gradio"] },
  { id: "V4", label: "Data", tools: ["PostgreSQL", "SQLite", "Tableau", "Excel"] },
  { id: "V5", label: "Tools", tools: ["Git", "GitHub Actions", "Docker", "JUnit", "Testcontainers", "k6", "Prometheus", "Android", "OpenStreetMap"] },
];
