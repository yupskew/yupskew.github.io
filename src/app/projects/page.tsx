"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const projects = [
  {
    title: "LiquidShopGUI",
    description:
      "A Minecraft plugin I built because existing shop plugins were annoying. Gives servers a clean GUI for trading items and managing economies.",
    tags: ["Java", "Spigot", "Minecraft"],
    href: "https://github.com/hehegriseo/LiquidShopGUI",
  },
  {
    title: "dotfiles",
    description:
      "My terminal setup and configs. Spent way too long on these, honestly. But hey, a nice terminal makes coding more fun.",
    tags: ["Shell", "Config", "Workflow"],
    href: "https://github.com/hehegriseo/dotfiles",
  },
  {
    title: "stayinalive",
    description:
      "A playground for random ideas and experiments. Some of it works, some of it is... experimental. That's the fun of it.",
    tags: ["Misc"],
    href: "https://github.com/yupskew/stayinalive",
  },
];

export default function ProjectsPage() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-accent">
            Work
          </span>
          <h1 className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            Things I&apos;ve built<span className="text-accent">.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A few projects I&apos;m proud of. Each one taught me something
            new &mdash; usually the hard way.
          </p>
        </motion.div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <Card className="flex h-full flex-col p-6 transition-all duration-200 hover:bg-secondary/50 hover:shadow-md hover:shadow-accent/5">
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-accent">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                    </div>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="font-medium">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold tracking-tighter text-foreground">
              There&apos;s more where that came from
            </h2>
            <p className="mt-3 text-muted-foreground">
              Open source stuff, random experiments, and the occasional broken commit.
            </p>
            <a
              href="https://github.com/yupskew"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-6 py-3 text-sm font-semibold text-accent transition-all duration-200 hover:bg-accent/20 hover:shadow-lg hover:shadow-accent/10"
            >
              <GithubIcon className="h-4 w-4" />
              Check out my GitHub
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
