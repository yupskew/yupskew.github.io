"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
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
      "Building web apps, Minecraft plugins, and community tools. I like working on stuff that actually gets used, not just demo projects that sit in a repo forever.",
    tags: ["Next.js", "Java", "Node.js", "Python"],
  },
  {
    role: "Plugin Developer",
    company: "Minecraft Community",
    period: "2022 - 2023",
    description:
      "Built server plugins because I was tired of bad ones. LiquidShopGUI started as a \"I can do better than this\" project and turned into something people actually use.",
    tags: ["Java", "Spigot", "Bukkit"],
  },
  {
    role: "Learning & Building",
    company: "Self-Taught",
    period: "2022 - Present",
    description:
      "The beginning. Started coding, broke a lot of things, fixed some of them, and somehow ended up here. Also started a Discord community and YouTube channel along the way.",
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
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-accent">
            About
          </span>
          <h1 className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            The person behind the screen<span className="text-accent">.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Developer, creator, and full-time nerd. Here&apos;s the short version.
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
              <p className="text-sm text-accent">
                Developer & Creator
              </p>
              <Separator className="my-6" />
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  Maharashtra, India
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-accent" />
                  Open to opportunities
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  3+ years of building things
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
              I&apos;m skew &mdash; I build things for the web and I genuinely enjoy
              it. Not the &ldquo;I love grinding 16 hours a day&rdquo; kind of enjoy,
              more like the &ldquo;I&apos;ll lose track of time because I&apos;m in the
              zone&rdquo; kind.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Most of what I do starts with a problem I personally have. Need a
              Minecraft shop plugin? Built one. Want a Discord bot for my
              community? Made one. Terminal setup that doesn&apos;t suck? Hours of
              dotfiles tinkering later, here we are.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I run a Discord community that&apos;s grown into something I never
              really expected. Making YouTube videos is my way of sharing what I
              learn &mdash; partly because I wish someone had explained this stuff to
              me when I was starting out.
            </p>
            <div className="rounded-lg border border-accent/20 bg-accent/5 p-4 text-sm text-muted-foreground">
              <span className="font-medium text-accent">Fun fact:</span> I&apos;ve
              rewritten this portfolio about 4 times now. This version is my
              favorite. Probably.
            </div>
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
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-accent">
            Skills
          </span>
          <h2 className="text-3xl font-bold tracking-tighter text-foreground">
            The things I reach for<span className="text-accent">.</span>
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
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-accent">
            Experience
          </span>
          <h2 className="text-3xl font-bold tracking-tighter text-foreground">
            Where I&apos;ve been<span className="text-accent">.</span>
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
              <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-background sm:h-12 sm:w-12">
                <span className="text-xs font-bold text-accent">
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
                <p className="text-sm font-medium text-accent">
                  {job.company}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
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
