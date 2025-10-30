"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frameworks",
      skills: ["Laravel", "Next.js", "Vue.js", "Express.js"],
      color: "from-violet-500 via-fuchsia-500 to-pink-500",
    },
    {
      title: "Tools & Libraries",
      skills: ["Livewire", "Alpine.js", "Node.js", "React.js", "Git", "jQuery"],
      color: "from-sky-500 via-cyan-400 to-teal-400",
    },
    {
      title: "Languages",
      skills: ["PHP", "Python", "JavaScript", "HTML", "CSS"],
      color: "from-emerald-500 via-teal-500 to-lime-400",
    },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 overflow-hidden"
    >
      {/* Animated gradient background orbs */}
      <motion.div
        className="absolute top-[-8rem] left-[-8rem] w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-8rem] right-[-8rem] w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white">
              Technical{" "}
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A collection of the tools and technologies I use to craft clean,
              scalable, and performant web applications.
            </p>
            <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-10">
          {skillCategories.map((category, categoryIndex) => (
            <AnimatedSection key={category.title} delay={categoryIndex * 0.2}>
              <motion.div
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-200/40 dark:border-gray-700/50 rounded-2xl shadow-lg hover:shadow-xl p-8 transition-all duration-300"
              >
                <div
                  className={`inline-block px-5 py-2 mb-6 text-white text-lg font-semibold rounded-full bg-gradient-to-r ${category.color} shadow-sm`}
                >
                  {category.title}
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: categoryIndex * 0.2 + skillIndex * 0.05,
                        duration: 0.4,
                      }}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/70 dark:bg-gray-800/70 border border-gray-200/30 dark:border-gray-700/30 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div
                        className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color}`}
                      />
                      <span className="font-medium text-gray-800 dark:text-gray-200">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
