"use client";

import { motion } from "framer-motion";
import FolderFloat from "./FolderFloat";

const projects = [
  {
    title: "Computer Security & Cryptography Project",
    href: "https://github.com/g00dwill47ch0ppas/Computer-Security-Cryptography-Project",
  },
  {
    title: "Dara Game Intelligent Agent",
    href: "https://github.com/g00dwill47ch0ppas/Artificial-Intelligence-Mini-Project---Dara",
  },
  {
    title: "Johnos Skate Shop Web Scraper",
    href: "https://github.com/g00dwill47ch0ppas/Johnos-Skate-Shop-Webscrapper",
  },
  {
    title: "Academic Performance Monitor",
    href: "https://github.com/g00dwill47ch0ppas/Academic-Performance-Monitor",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-10 top-32 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute bottom-32 left-10 h-80 w-80 rounded-full bg-emerald-600/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Portfolio
          </span>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Projects</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Explore my work and open any project on GitHub.
          </p>
        </motion.div>

        <FolderFloat
          items={projects.map((project) => project.title)}
          label="My Projects"
          sublabel={`${projects.length} projects · select one to view it on GitHub`}
          trigger="hover"
          closeOnSelect
          physics
          drift={0.5}
          folderColor="#3f3f46"
          frontColor="#52525b"
          paperColor="#f5f5f5"
          itemColor="#e4e4e7"
          itemTextColor="#18181b"
          labelColor="#f5f5f5"
          width={220}
          height={148}
          radius={14}
          spread={340}
          lift={34}
          tilt={8}
          flapAngle={34}
          restAngle={8}
          openDuration={520}
          stagger={45}
          bounce={0.3}
          onSelect={(_, index) => {
            const project = projects[index];
            if (project) window.open(project.href, "_blank", "noopener,noreferrer");
          }}
        />

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <a
            href="https://github.com/g00dwill47ch0ppas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-white/90 transition-all duration-300 hover:bg-purple-500/20 hover:text-purple-300"
          >
            View all on GitHub
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
