<div align="center">

# Shreya Shukla — 3D Developer Portfolio

**Interactive 3D portfolio featuring a playable Chibi skill keyboard, AI/ML & Computer Vision showcase, and Full-Stack project case studies.**

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=threedotjs)](https://threejs.org)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/shreyaashuklaa/portfolio)

</div>

## Highlights

- **Interactive 3D Skill Keyboard** — 24 custom keycaps across Python, Java, JavaScript, React, Node.js, FastAPI, PostgreSQL, MySQL, SQLite, PySpark, Power BI, LangChain, LangGraph, RAG, Google ADK, PyTorch, TensorFlow, YOLOv8, OpenCV, Scikit-learn, Pandas & NumPy, Docker, and Git.
- **Experience & Credentials** — SDE Internship at Infosys SpringBoard 6.0 (Workplace Safety Monitoring, 92.4% mAP@50), B.Tech CSE at VIT Bhopal (8.68 CGPA), and verified AI/ML certifications.
- **Project Case Studies** — Deep-dive modals with interactive previews for **Workplace Safety Monitor**, **SwiftTrack**, **RankForge**, and **Real-Time Surveillance Platform**.
- **Built-in Résumé Viewer (`/resume`)** — In-browser A4 résumé viewer with one-click PDF download (`/Shreya_Shukla_Resume.pdf`).
- **Contact Form (`/api/send`)** — Validated with Zod and backed by Resend (`RESEND_API_KEY`) with direct email fallback.

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy Live for Recruiters (Vercel + GitHub)

1. **Update your exact profile & project URLs** (when ready):
   - `src/data/config.ts`: update `social.linkedin`, `social.leetcode`, and `NEXT_PUBLIC_SITE_URL` (once deployed).
   - `src/data/projects.tsx`: add individual repo & live demo URLs (`github` and `live`) for each project.
2. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Customize 3D portfolio for Shreya Shukla"
   git push -u origin main
   ```
3. **Deploy on [Vercel](https://vercel.com)**:
   - Import `shreyaashuklaa/portfolio` in Vercel.
   - Optional environment variables:
     - `RESEND_API_KEY`: enables email delivery from the Contact section.
     - `NEXT_PUBLIC_SITE_URL`: set to your live Vercel URL (e.g. `https://shreya-shukla.vercel.app`) for canonical SEO & OpenGraph tags.
4. **Link on GitHub**:
   - Paste your live Vercel URL into the **About -> Website** field of `shreyaashuklaa/portfolio` and pin the repository on your GitHub profile.

## Credits

Built on the open-source [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) template by Naresh Khatri (MIT License).
