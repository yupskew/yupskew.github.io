"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const stats = [
  { value: "3+", label: "Years of figuring things out" },
  { value: "12+", label: "Projects shipped" },
  { value: "20+", label: "People who didn't regret hiring me" },
];

const featuredWork = [
  {
    title: "LiquidShopGUI",
    description: "A Minecraft plugin I built because existing shop plugins were annoying. Gives servers a clean GUI for trading.",
    tags: ["Java", "Spigot", "Minecraft"],
    href: "https://github.com/hehegriseo/LiquidShopGUI",
  },
  {
    title: "dotfiles",
    description: "My terminal setup and configs. Spent way too long on these, honestly.",
    tags: ["Shell", "Config", "Workflow"],
    href: "https://github.com/hehegriseo/dotfiles",
  },
  {
    title: "stayinalive",
    description: "A playground for random ideas and experiments. Some of it works, some of it is... experimental.",
    tags: ["Misc"],
    href: "https://github.com/yupskew/stayinalive",
  },
];

export default function Home() {
  console.log("home rendered")
  return (
    <div>
      {/* Hero */}
      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          <motion.div custom={0} variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Available for work
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            className="mb-6 max-w-3xl text-5xl font-bold tracking-tighter text-foreground sm:text-7xl lg:text-8xl"
          >
            Hey, I&apos;m{" "}
            <span className="underline decoration-accent/40 underline-offset-8">skew</span>
            <span className="text-muted-foreground">.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="mb-10 max-w-lg text-base text-muted-foreground sm:text-lg"
          >
            I build things for the web, run a Discord community that grew bigger
            than I expected, and document the whole journey on YouTube.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/80 hover:shadow-lg hover:shadow-accent/20 transition-all duration-200">
              <Link href="/projects" className="flex items-center gap-1">
                See what I&apos;ve built
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline">
              <Link href="/contact" className="flex items-center">
                Say hello
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8"
        >
          <ArrowDown className="h-4 w-4 text-muted-foreground animate-bounce" />
        </motion.div>
      </section>

      {/* Stats */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-border">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="px-6 py-12 text-center sm:px-12 sm:py-16"
            >
              <div className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Teaser */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-accent">
                About
              </span>
              <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
                Developer, creator, community nerd.
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-4"
            >
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m skew &mdash; I like building things that live on the internet.
                Full-stack apps, Minecraft plugins, community tools... if it
                involves code, I&apos;m probably tinkering with it.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I&apos;m not at my desk, I&apos;m usually hanging out in
                my Discord community, making YouTube videos, or falling down a
                rabbit hole of new tech.
              </p>
              <div className="mt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent group/link"
                >
                  More about me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 flex items-end justify-between"
          >
            <div>
              <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-accent">
                Featured
              </span>
              <h2 className="text-3xl font-bold tracking-tighter text-foreground">
                Things I&apos;ve shipped
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-accent sm:inline-flex items-center gap-1 group/link"
            >
              All projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          <div className="space-y-4">
            {featuredWork.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <Card className="p-6 transition-all duration-200 hover:bg-secondary/50 hover:shadow-md hover:shadow-accent/5 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {project.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              All projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
              Got an idea? Let&apos;s make it happen<span className="text-accent">.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              I&apos;m always down to chat about projects, collabs, or just cool tech.
            </p>
            <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/80 hover:shadow-lg hover:shadow-accent/20 transition-all duration-200">
              <Link href="/contact" className="flex items-center gap-1">
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// TODO: the stats numbers need updating eventually lol
