// Order = 3D keyboard keycap layout, 6 keys per row (4 rows = 24 keys)
export enum SkillNames {
  PYTHON = "python",
  JAVA = "java",
  JS = "js",
  REACT = "react",
  NODEJS = "nodejs",
  EXPRESS = "express",
  FASTAPI = "fastapi",
  POSTGRES = "postgres",
  MYSQL = "mysql",
  SQLITE = "sqlite",
  PYSPARK = "pyspark",
  POWERBI = "powerbi",
  LANGCHAIN = "langchain",
  LANGGRAPH = "langgraph",
  RAG = "rag",
  GOOGLE_ADK = "googleadk",
  PYTORCH = "pytorch",
  TENSORFLOW = "tensorflow",
  YOLOV8 = "yolov8",
  OPENCV = "opencv",
  SCIKITLEARN = "scikitlearn",
  PANDAS = "pandas",
  DOCKER = "docker",
  GIT = "git",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "my daily driver for AI agents, CV & FastAPI APIs 🐍⚡",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#2b5b84",
  },
  [SkillNames.JAVA]: {
    id: 2,
    name: "java",
    label: "Java",
    shortDescription: "DSA, OOP & grinding LeetCode till it's muscle memory ☕🔥",
    color: "#f89820",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "yeeting code into the DOM & async Node queues 🚀💯",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#f59e0b",
  },
  [SkillNames.REACT]: {
    id: 4,
    name: "react",
    label: "React",
    shortDescription: "live video overlays, Monaco IDEs & SSE dashboards ⚛️✨",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.NODEJS]: {
    id: 5,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "async mutex queues & SSE dispatch go zoom zoom 🔙⚡",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.EXPRESS]: {
    id: 6,
    name: "express",
    label: "Express",
    shortDescription: "JWT RBAC middlewares & REST APIs, clean and fast 🚂💨",
    color: "#9ca3af",
    icon: "https://cdn.simpleicons.org/express/9CA3AF",
    keyboardIcon: "/assets/keyboard/logos/express.svg",
    keyboardColor: "#343638",
  },
  [SkillNames.FASTAPI]: {
    id: 7,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "serving YOLOv8 frames in milliseconds, zero lag ⚡🐍",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    keyboardIcon: "/assets/keyboard/logos/fastapi.svg",
    keyboardColor: "#009688",
  },
  [SkillNames.POSTGRES]: {
    id: 8,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "SQL & relational schemas that actually scale 🐘💎",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.MYSQL]: {
    id: 9,
    name: "mysql",
    label: "MySQL",
    shortDescription: "joins, indexes & queries tuned to perfection 🐬📊",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/mysql.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.SQLITE]: {
    id: 10,
    name: "sqlite",
    label: "SQLite",
    shortDescription: "append-only logs & dynamic rate cards in one file 📁🔒",
    color: "#0f80cc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    keyboardColor: "#0f80cc",
  },
  [SkillNames.PYSPARK]: {
    id: 11,
    name: "pyspark",
    label: "PySpark",
    shortDescription: "crunching big data pipelines without breaking a sweat 🔥⚙️",
    color: "#e25a1c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachespark/apachespark-original.svg",
    keyboardIcon: "/assets/keyboard/logos/pyspark.svg",
    keyboardColor: "#e25a1c",
  },
  [SkillNames.POWERBI]: {
    id: 12,
    name: "powerbi",
    label: "Power BI",
    shortDescription: "turning messy tables into crisp executive KPIs 📈✨",
    color: "#f2c811",
    icon: "/assets/logos/powerbi-color.svg",
    keyboardIcon: "/assets/keyboard/logos/powerbi.svg",
    keyboardColor: "#d9a404",
  },
  [SkillNames.LANGCHAIN]: {
    id: 13,
    name: "langchain",
    label: "LangChain",
    shortDescription: "chaining LLM prompts, tools & structured outputs 🔗🤖",
    color: "#10b981",
    icon: "https://cdn.simpleicons.org/langchain/10B981",
    keyboardIcon: "/assets/keyboard/logos/langchain.svg",
    keyboardColor: "#00b880",
  },
  [SkillNames.LANGGRAPH]: {
    id: 14,
    name: "langgraph",
    label: "LangGraph",
    shortDescription: "stateful multi-agent workflows with cyclic control 🧠🔄",
    color: "#059669",
    icon: "/assets/logos/langgraph-color.svg",
    keyboardIcon: "/assets/keyboard/logos/langgraph.svg",
    keyboardColor: "#059669",
  },
  [SkillNames.RAG]: {
    id: 15,
    name: "rag",
    label: "RAG & Vectors",
    shortDescription: "grounded retrieval so LLMs cite facts, not vibes 📚🎯",
    color: "#8b5cf6",
    icon: "/assets/logos/rag-color.svg",
    keyboardIcon: "/assets/keyboard/logos/rag.svg",
    keyboardColor: "#7c3aed",
  },
  [SkillNames.GOOGLE_ADK]: {
    id: 16,
    name: "googleadk",
    label: "Google ADK",
    shortDescription: "orchestrating multi-agent automation workflows 🛠️☁️",
    color: "#4285f4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    keyboardIcon: "/assets/keyboard/logos/googleadk.svg",
    keyboardColor: "#1a73e8",
  },
  [SkillNames.PYTORCH]: {
    id: 17,
    name: "pytorch",
    label: "PyTorch",
    shortDescription: "tensors, Adam optimizer & 92.4% mAP@50 vision models 🔥🧠",
    color: "#ee4c2c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
    keyboardIcon: "/assets/keyboard/logos/pytorch.svg",
    keyboardColor: "#ee4c2c",
  },
  [SkillNames.TENSORFLOW]: {
    id: 18,
    name: "tensorflow",
    label: "TensorFlow",
    shortDescription: "deep neural nets & NLP experimentation from scratch 🧮✨",
    color: "#ff6f00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tensorflow.svg",
    keyboardColor: "#ff6f00",
  },
  [SkillNames.YOLOV8]: {
    id: 19,
    name: "yolov8",
    label: "YOLOv8",
    shortDescription: "spotting hardhats, vests & intrusions in real time 👀🎯",
    color: "#2563eb",
    icon: "/assets/logos/yolov8-color.svg",
    keyboardIcon: "/assets/keyboard/logos/yolov8.svg",
    keyboardColor: "#1d4ed8",
  },
  [SkillNames.OPENCV]: {
    id: 20,
    name: "opencv",
    label: "OpenCV",
    shortDescription: "Optical Flow detecting 95%+ CCTV anomalies live 🎥⚡",
    color: "#5c3ee8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
    keyboardIcon: "/assets/keyboard/logos/opencv.svg",
    keyboardColor: "#5c3ee8",
  },
  [SkillNames.SCIKITLEARN]: {
    id: 21,
    name: "scikitlearn",
    label: "Scikit-learn",
    shortDescription: "XGBoost, classical ML & clean cross-validation 📊🧪",
    color: "#f7931e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
    keyboardIcon: "/assets/keyboard/logos/scikitlearn.svg",
    keyboardColor: "#ec6fa5",
  },
  [SkillNames.PANDAS]: {
    id: 22,
    name: "pandas",
    label: "Pandas & NumPy",
    shortDescription: "EDA, data cleaning & vectorized math at full speed 🐼🔢",
    color: "#6366f1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    keyboardIcon: "/assets/keyboard/logos/pandas.svg",
    keyboardColor: "#4f46e5",
  },
  [SkillNames.DOCKER]: {
    id: 23,
    name: "docker",
    label: "Docker",
    shortDescription: "works on my machine? now works on every machine 🐳🔥",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.GIT]: {
    id: 24,
    name: "git",
    label: "Git & GitHub",
    shortDescription: "the code's personal bodyguard & open-source home 🕵️‍♀️🔄",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Aug 2025", end: "Oct 2025" }],
    title: "SDE Intern — Workplace Safety Monitoring",
    company: "Infosys SpringBoard 6.0 · Remote",
    description: [
      "Owned the design, development, and deployment of a full-stack PPE compliance and occupancy monitor using YOLOv8 (PyTorch), FastAPI, and React, detecting workers, hardhats, and vests in video and flagging violations and capacity breaches in real time.",
      "Fine-tuned YOLOv8 with the Adam optimizer on the Roboflow Construction Site Safety dataset, reaching 92.4% mAP@50, and added a vest-verification stage plus a rule engine that cut false positives in group scenes.",
      "Built a dashboard with a live video overlay, incident alerts, and automated PDF/CSV audit reports, then deployed the frontend on Vercel and open-sourced the project on GitHub.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.PYTORCH,
      SkillNames.YOLOV8,
      SkillNames.OPENCV,
      SkillNames.FASTAPI,
      SkillNames.REACT,
      SkillNames.PANDAS,
      SkillNames.DOCKER,
    ],
  },
];

export const EDUCATION = {
  institution: "Vellore Institute of Technology",
  degree: "B.Tech in Computer Science & Engineering",
  cgpa: "8.68 / 10",
  period: "2023 – 2027",
  location: "Bhopal, India",
};

export const CERTIFICATIONS = [
  {
    title: "Oracle Agentic AI Foundations Associate",
    issuer: "Oracle",
    url: "https://drive.google.com/file/d/1SMRrp2qQvvn5yYCO8nECu8VdKfq86zke/view?usp=drive_link",
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM / Coursera (2025)",
    url: "https://drive.google.com/file/d/1mCSEzYBrTTpnwcOwiHATjkK-9FUt576X/view?usp=drive_link",
  },
  {
    title: "OpenAI Generative Pre-trained Transformer 3 (GPT-3) for Developers",
    issuer: "Coursera / OpenAI",
    url: "https://drive.google.com/file/d/1pwLOJSJRt7M4QwxgCRzOmwCoBQtuoYCZ/view?usp=drive_link",
  },
  {
    title: "Generative AI for Everyone",
    issuer: "DeepLearning.AI",
    url: "https://drive.google.com/file/d/1TN3L-KKbnvF7X1QQ1ID09G3W3I3mfQZr/view?usp=drive_link",
  },
  {
    title: "Databases and SQL for Data Science with Python",
    issuer: "IBM / Coursera",
    url: "https://drive.google.com/file/d/1CU2OtZUht0JHolPeEjALacB7565ikq0E/view?usp=drive_link",
  },
  {
    title: "Google IT Support Professional Certificate",
    issuer: "Google",
    url: "https://drive.google.com/file/d/1UfkqRHBu0RpxfUBNVZ9ItQ4_nZFxe5Nv/view?usp=drive_link",
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thank you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
