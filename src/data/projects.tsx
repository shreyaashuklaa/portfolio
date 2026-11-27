import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { config } from "@/data/config";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  pytorch: brand("PyTorch", "pytorch-mono.svg"),
  yolov8: brand("YOLOv8", "yolov8-mono.svg"),
  opencv: brand("OpenCV", "opencv-mono.svg"),
  numpy: brand("NumPy", "numpy-mono.svg"),
  fastapi: brand("FastAPI", "fastapi-mono.svg"),
  react: brand("React", "react-mono.svg"),
  next: brand("Next.js", "nextdotjs-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  vercel: brand("Vercel", "vercel-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  jwt: brand("JWT", "jwt-mono.svg"),
  leaflet: brand("Leaflet", "leaflet-mono.svg"),
  sse: brand("Server-Sent Events", "sse-mono.svg"),
  monaco: brand("Monaco Editor", "monaco-mono.svg"),
  render: brand("Render", "render-mono.svg"),
  facerec: brand("face_recognition", "facerec-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    id: "safety-monitor",
    category: "Computer Vision",
    title: "SafetyEye · PPE Monitor",
    src: `${BASE_PATH}/safety-monitor/landing.png`,
    screenshots: ["landing.png", "details.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.vercel,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pytorch,
        PROJECT_SKILLS.yolov8,
        PROJECT_SKILLS.opencv,
        PROJECT_SKILLS.numpy,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.docker,
      ],
    },
    live: "https://safety-eye-liard.vercel.app/",
    github: "https://github.com/shreyaashuklaa/safety-eye",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Real-time PPE compliance &amp; occupancy monitoring built during my
            SDE Internship at Infosys SpringBoard 6.0.
          </TypographyP>
          <TypographyP className="font-mono ">
            Owned the design, development, and deployment of a full-stack PPE
            compliance and occupancy monitor using YOLOv8 (PyTorch), FastAPI,
            and React — detecting workers, hardhats, and safety vests in live
            video and flagging violations and capacity breaches in real time.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            92.4% mAP@50 PPE Detection &amp; Rule Engine
          </TypographyH3>
          <p className="font-mono mb-2">
            Fine-tuned YOLOv8 with the Adam optimizer on the Roboflow
            Construction Site Safety dataset, reaching 92.4% mAP@50. Added a
            secondary vest-verification stage and spatial rule engine that cut
            false positives in crowded multi-worker scenes.
          </p>
          <SlideShow images={[`${BASE_PATH}/safety-monitor/details.png`]} />

          <TypographyH3 className="my-4 mt-8">
            Live Video Overlay &amp; Automated Audit Reports
          </TypographyH3>
          <p className="font-mono mb-2">
            Built a React dashboard streaming annotated live video overlays,
            instant incident alerts, and automated PDF/CSV compliance reports,
            containerized with Docker and deployed on Vercel.
          </p>
          <SlideShow images={[`${BASE_PATH}/safety-monitor/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "swifttrack",
    category: "Full-Stack · System Design",
    title: "SwiftTrack",
    src: `${BASE_PATH}/swifttrack/landing.png`,
    screenshots: ["landing.png", "details.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.leaflet,
        PROJECT_SKILLS.sse,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.sqlite,
        PROJECT_SKILLS.jwt,
      ],
    },
    live: "https://last-mile-delivery-xkqo.onrender.com/",
    github: "https://github.com/shreyaashuklaa/last-mile-delivery-tracker",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Last-mile delivery, dynamic pricing &amp; live dispatch platform.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built a full-stack delivery and dispatch engine with role-based
            access control (Customer, Agent, Admin), interactive Leaflet map
            tracking, and real-time order status updates over Server-Sent Events
            (SSE).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Database-Driven Pricing &amp; Volumetric Weight
          </TypographyH3>
          <p className="font-mono mb-2">
            Engineered an admin-configurable pricing engine with zone detection,
            volumetric weight calculation (<code>L × B × H ÷ 5000</code>),
            billing on the higher of actual vs. volumetric weight, and separate
            B2B/B2C intra- and inter-zone rate cards plus COD surcharges stored
            in SQLite with zero hardcoded rates.
          </p>
          <SlideShow images={[`${BASE_PATH}/swifttrack/details.png`]} />

          <TypographyH3 className="my-4 mt-8">
            Haversine Dispatch &amp; Append-Only Audit Log
          </TypographyH3>
          <p className="font-mono mb-2">
            Implemented nearest-agent auto-assignment using Haversine distance
            adjusted for zone affinity and active workload, backed by an
            append-only tracking history (status, actor, timestamp) and a
            failed-delivery reschedule and agent-reassignment flow.
          </p>
          <SlideShow images={[`${BASE_PATH}/swifttrack/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "rankforge",
    category: "Full-Stack Development",
    title: "RankForge",
    src: `${BASE_PATH}/rankforge/landing.png`,
    screenshots: ["landing.png", "details.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.monaco,
        PROJECT_SKILLS.vercel,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.render,
      ],
    },
    live: "https://rank-forge-eta.vercel.app/",
    github: "https://github.com/shreyaashuklaa/RankForge",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Competitive programming contest platform &amp; ICPC leaderboard
            engine.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built a full-stack coding arena on React 19 and Node.js/Express with
            a contest lifecycle manager (Upcoming → Live → Ended), DSA sheet
            tracker, daily problem streaks, and a coins rewards store.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Async Mutex Queue &amp; ICPC Tie-Breaking
          </TypographyH3>
          <p className="font-mono mb-2">
            Designed an async mutex queue in Node.js/Express to serialize
            concurrent submissions, preventing race conditions in score and
            penalty updates during simultaneous multi-user submissions. Ranks
            competitors by problems solved, +5 penalty minutes per wrong
            attempt, and last-accept timestamp.
          </p>
          <SlideShow images={[`${BASE_PATH}/rankforge/details.png`]} />

          <TypographyH3 className="my-4 mt-8">
            Monaco Editor &amp; Sandboxed Judge
          </TypographyH3>
          <p className="font-mono mb-2">
            Integrated Monaco Editor with sandboxed JavaScript and Python
            execution, test-case validation returning AC / WA / TLE / Runtime
            Error verdicts, and live deployment across Vercel and Render.
          </p>
          <SlideShow images={[`${BASE_PATH}/rankforge/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "surveillance",
    category: "Deep Learning · CV",
    title: "Real-Time Surveillance",
    src: `${BASE_PATH}/surveillance/landing.png`,
    screenshots: ["landing.png", "details.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.opencv,
        PROJECT_SKILLS.yolov8,
        PROJECT_SKILLS.facerec,
        PROJECT_SKILLS.numpy,
      ],
    },
    github: config.social.github,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Multi-camera CCTV intelligence combining face recognition, YOLOv8,
            and Optical Flow anomaly detection.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built a low-latency, scalable computer vision pipeline integrating
            face recognition, YOLOv8 object detection, and video anomaly
            detection across 10+ simultaneous live camera feeds.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            95%+ Accuracy Optical Flow Anomaly Logic
          </TypographyH3>
          <p className="font-mono mb-2">
            Detected perimeter intrusions, camera tampering, lens blur, and
            frozen frames with 95%+ accuracy using dense Optical Flow anomaly
            logic and algorithmic frame-health heuristics.
          </p>
          <SlideShow images={[`${BASE_PATH}/surveillance/details.png`]} />

          <TypographyH3 className="my-4 mt-8">
            Scalable Multi-Feed Video Pipeline
          </TypographyH3>
          <p className="font-mono mb-2">
            Combined YOLOv8 object localization, <code>face_recognition</code>{" "}
            embeddings, and NumPy frame buffers for responsive real-time CCTV
            analysis across 10+ concurrent streams.
          </p>
          <SlideShow images={[`${BASE_PATH}/surveillance/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Portfolio",
    title: "My 3D Portfolio",
    src: `${BASE_PATH}/portfolio/landing.png`,
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.gsap,
        PROJECT_SKILLS.motion,
      ],
      backend: [],
    },
    live: config.site,
    github: `${config.social.github}/${config.githubRepo}`,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An interactive 3D developer portfolio you can actually play with.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built with Next.js 16, React 19, TypeScript, Chibi3D / Three.js,
            GSAP ScrollTrigger, and Lenis smooth scroll — featuring a playable
            24-key 3D skill keyboard, dark/light space aesthetic, interactive
            project previews, and a built-in résumé viewer.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Interactive 3D Skill Keyboard &amp; DevTools Easter Eggs
          </TypographyH3>
          <p className="font-mono mb-2">
            Every keycap on the 3D mechanical keyboard maps to a core skill in
            Python, AI/LLMs, Computer Vision, Data, and Full-Stack engineering —
            hover, click, or type directly on your physical keyboard to explore.
          </p>
          <SlideShow images={[`${BASE_PATH}/portfolio/landing.png`]} />
        </div>
      );
    },
  },
];

export default projects;
