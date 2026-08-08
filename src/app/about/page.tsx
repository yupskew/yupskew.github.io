"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Figma"],
  Backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL"],
  Tools: ["Git", "Docker", "AWS", "Vercel", "CI/CD", "Linux"],
};

const experience = [
  {
    role: "Full-Stack Developer",
    company: "Freelance & Personal Projects",
    period: "2023 - Present",
    description:
      "Building web apps, Minecraft plugins, and community tools. Shipping fast and learning in public.",
    tags: ["Next.js", "Java", "Node.js", "Python"],
  },
  {
    role: "Plugin Developer",
    company: "Minecraft Community",
    period: "2022 - 2023",
    description:
      "Developed server plugins and tools for Minecraft communities. Built LiquidShopGUI and other server utilities.",
    tags: ["Java", "Spigot", "Bukkit"],
  },
  {
    role: "Learning & Building",
    company: "Self-Taught",
    period: "2022 - Present",
    description:
      "Started my coding journey. Built projects, ran a Discord community, and created content on YouTube.",
    tags: ["Shell", "Git", "Linux"],
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
            About
          </span>
          <h1 className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            A bit about me<span className="text-muted-foreground">.</span>
          </h1>
            <p className="mt-4 text-lg text-muted-foreground">
            Developer, creator, and community builder. Always building, always learning.
          </p>
        </motion.div>
      </section>

      <Separator />

      {/* Bio */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-16 lg:grid-cols-3">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <h2 className="text-xl font-bold text-foreground">skew</h2>
              <p className="text-sm text-muted-foreground">
                Developer & Creator
              </p>
              <Separator className="my-6" />
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Maharashtra, India
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  Open to opportunities
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  3+ years experience
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m skew &mdash; a developer who loves building things for the web.
              I run a growing Discord community, create content on YouTube, and
              share my journey as a developer openly.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My approach centers on shipping fast, learning in public, and
              building communities around the things I create. I believe in
              sharing knowledge and helping others level up.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Outside of code, you&apos;ll find me creating videos, engaging with
              my community, and exploring whatever new tech catches my eye.
            </p>
          </motion.div>
        </div>
      </section>

      <Separator />

      {/* Skills */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Skills
          </span>
          <h2 className="text-3xl font-bold tracking-tighter text-foreground">
            Technologies I work with<span className="text-muted-foreground">.</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-3">
          {Object.entries(skills).map(([category, items], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
            >
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <Badge key={skill} variant="secondary" className="font-medium">
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Experience */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Experience
          </span>
          <h2 className="text-3xl font-bold tracking-tighter text-foreground">
            Where I&apos;ve worked<span className="text-muted-foreground">.</span>
          </h2>
        </motion.div>

        <div className="relative space-y-0">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border sm:left-[23px]" />

          {experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative flex gap-4 sm:gap-6"
            >
              {/* Timeline dot */}
              <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background sm:h-12 sm:w-12">
                <span className="text-xs font-bold text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 pb-10">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-bold text-foreground">
                    {job.role}
                  </h3>
                  <span className="text-xs font-medium text-muted-foreground tabular-nums">
                    {job.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {job.company}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
