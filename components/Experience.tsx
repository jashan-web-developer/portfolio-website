"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function Experience() {
  const experiences = [
    {
      company: "Nessfi Tech Pvt Ltd",
      role: "Lead Web Developer",
      period: "2022 – Present",
      location: "Remote",
      highlights: [
        "Led 3+ full Laravel projects with Livewire & API integrations.",
        "Managed 4-member development team and implemented CI/CD workflows.",
        "Architected scalable backend APIs and optimized performance for enterprise clients.",
      ],
    },
    {
      company: "CnM Infotech Pvt Ltd",
      role: "Web Developer",
      period: "2019 – 2022",
      location: "Punjab, India",
      highlights: [
        "Developed Laravel + Shopify applications with custom plugin integrations.",
        "Created Python automation scripts for scraping and data pipelines.",
        "Collaborated with cross-functional teams to deliver high-quality client solutions.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-24 bg-gradient-to-b from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 overflow-hidden"
    >
      {/* Animated Background Auras */}
      <motion.div
        className="absolute top-[-10rem] left-[-10rem] w-[30rem] h-[30rem] bg-purple-400/20 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-10rem] right-[-10rem] w-[30rem] h-[30rem] bg-pink-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white"
            >
              Work{" "}
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Experience
              </span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"
            />
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-purple-500 to-pink-500 opacity-70" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.company} delay={index * 0.2}>
                <motion.div
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -80 : 80,
                    rotate: index % 2 === 0 ? -2 : 2,
                  }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative grid md:grid-cols-2 gap-10 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  {/* Card */}
                  <div
                    className={`${
                      index % 2 === 0
                        ? "md:pr-16"
                        : "md:order-2 md:pl-16 md:text-left"
                    }`}
                  >
                    <motion.div
                      whileHover={{
                        y: -6,
                        scale: 1.02,
                        boxShadow:
                          "0 10px 25px rgba(168,85,247,0.25), 0 6px 12px rgba(236,72,153,0.15)",
                      }}
                      className="relative bg-white/80 dark:bg-gray-900/70 backdrop-blur-xl border border-gray-200/40 dark:border-gray-700/40 rounded-2xl p-8 shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center gap-3 mb-4 justify-start md:justify-start">
                        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-md">
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      <h3 className="text-2xl font-display font-bold mb-1 text-gray-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <h4 className="text-lg text-purple-600 dark:text-purple-400 font-semibold mb-3">
                        {exp.company}
                      </h4>

                      <div className="flex flex-wrap items-center gap-2 text-gray-600 dark:text-gray-400 mb-4 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                        <span>• {exp.location}</span>
                      </div>

                      <ul className="space-y-2 text-left">
                        {exp.highlights.map((highlight, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              delay: 0.3 + i * 0.1,
                              duration: 0.4,
                            }}
                            className="flex items-start gap-2 text-gray-700 dark:text-gray-300 leading-relaxed"
                          >
                            <span className="text-purple-500 mt-1">▸</span>
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div
                    className={`hidden md:flex items-center justify-center ${
                      index % 2 === 0 ? "md:order-2" : ""
                    }`}
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        boxShadow: [
                          "0 0 0 rgba(168,85,247,0.4)",
                          "0 0 20px rgba(236,72,153,0.5)",
                          "0 0 0 rgba(168,85,247,0.4)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-xl z-10"
                    >
                      <div className="w-5 h-5 rounded-full bg-white dark:bg-gray-900" />
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
