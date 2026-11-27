const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://shreya-shukla-portfolio.vercel.app";

const config = {
  title: "Shreya Shukla | AI/ML & Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Shreya Shukla — B.Tech CSE student at VIT (8.68 CGPA), SDE Intern at Infosys SpringBoard 6.0, building Agentic AI / LLM workflows (LangGraph, LangChain, RAG), Computer Vision systems (YOLOv8, PyTorch, OpenCV), Data pipelines, and scalable Full-Stack applications.",
    short:
      "Portfolio of Shreya Shukla — AI/ML, Agentic LLM workflows, Computer Vision, and Full-Stack Engineering.",
  },
  keywords: [
    "Shreya Shukla",
    "portfolio",
    "AI Engineer",
    "Full-Stack Developer",
    "SDE Intern",
    "LangGraph",
    "LangChain",
    "Google ADK",
    "RAG",
    "PyTorch",
    "YOLOv8",
    "OpenCV",
    "FastAPI",
    "React",
    "Next.js",
    "Python",
    "Java",
    "SQL",
    "SwiftTrack",
    "RankForge",
  ],
  author: "Shreya Shukla",
  email: "shreyashuklak91@gmail.com",
  phone: "+91 8948120180",
  location: "Bhopal, India",
  site: siteUrl,

  // for github stars button in the header
  githubUsername: "shreyaashuklaa",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    github: "https://github.com/shreyaashuklaa",
    linkedin: "https://www.linkedin.com/in/shreya-shukla-50205b295/",
    leetcode: "https://leetcode.com/u/k6Cwv0DU8m/",
  },
};
export { config };
