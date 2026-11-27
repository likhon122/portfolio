"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ProjectsSection = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((p) => p.category)),
  ];

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 xl:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-[6px]">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold mt-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-white/60 max-w-[600px] mx-auto mt-4 text-base md:text-lg">
            Explore my recent work — crafted with modern technologies and a
            passion for clean, scalable code.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          className="flex justify-center gap-3 mb-14 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                selectedCategory === cat
                  ? "bg-accent text-primary border-accent"
                  : "border-white/20 text-white/70 hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative bg-[#232329] rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-300 will-change-transform"
              >
                {/* Project Image */}
                <div className="relative h-[260px] sm:h-[300px] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#232329] via-[#232329]/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Project Number */}
                  <div className="absolute top-5 left-5">
                    <span className="text-7xl font-black text-white/5 group-hover:text-accent/10 transition-colors duration-300 select-none">
                      {String(project.num).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Action Buttons - Floating */}
                  <div className="absolute top-5 right-5 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                    <TooltipProvider delayDuration={50}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 rounded-full bg-accent flex items-center justify-center hover:bg-accent-hover transition-colors duration-200"
                          >
                            <BsArrowUpRight className="text-primary text-lg" />
                          </a>
                        </TooltipTrigger>
                        <TooltipContent style={{ borderRadius: "0.5rem" }}>
                          Live Demo
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <TooltipProvider delayDuration={50}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-200 text-white"
                          >
                            <BsGithub className="text-lg" />
                          </a>
                        </TooltipTrigger>
                        <TooltipContent style={{ borderRadius: "0.5rem" }}>
                          Source Code
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  {/* Category Badge */}
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-accent transition-colors duration-200 mb-3">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-white/5 text-white/70 text-xs font-medium border border-white/5 hover:border-accent/30 hover:text-accent transition-all duration-200"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>

                  {/* Bottom action bar */}
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-accent transition-colors duration-200 group/link"
                    >
                      <span>View Project</span>
                      <BsArrowUpRight className="text-xs group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-accent transition-colors duration-200"
                    >
                      <BsGithub />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
