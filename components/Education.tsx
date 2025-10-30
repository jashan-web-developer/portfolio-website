"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function Education() {
  const education = [
    {
      institution: "Lovely Professional University",
      degree: "Bachelor of Computer Applications (BCA)",
      status: "Ongoing",
      score: "7.6 CGPA",
      progress: 76,
      icon: GraduationCap,
    },
    {
      institution: "Punjab School Education Board",
      degree: "Senior Secondary ",
      status: "Completed",
      score: "78%",
      progress: 78,
      icon: Award,
    },
  ];

  return (
    <section
      id="education"
      className="relative py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 overflow-hidden"
    >
      {/* Floating Background Lights */}
      <motion.div
        className="absolute top-[-10rem] left-[-10rem] w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        animate={{ y: [0, 25, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-10rem] right-[-10rem] w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -25, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <AnimatedSection>
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white"
            >
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Education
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

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <AnimatedSection key={edu.institution} delay={index * 0.2}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow:
                    "0 10px 25px rgba(168,85,247,0.2), 0 4px 8px rgba(236,72,153,0.1)",
                }}
                className="relative bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-200/40 dark:border-gray-700/40 rounded-2xl p-8 shadow-lg transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-xl shadow-sm">
                      <edu.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className={`px-3 py-1 text-white text-sm font-semibold rounded-full shadow-sm ${
                      edu.status === "Ongoing"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500"
                        : "bg-gradient-to-r from-green-500 to-emerald-500"
                    }`}
                  >
                    {edu.status}
                  </motion.span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {edu.status === "Ongoing"
                        ? "Current CGPA Progress"
                        : "Final Percentage"}
                    </span>
                    <span className="text-lg font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                      {edu.score}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-grow h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${edu.progress}%` }}
                        transition={{
                          duration: 1.2,
                          ease: [0.22, 0.61, 0.36, 1],
                          delay: 0.3,
                        }}
                        className={`h-full rounded-full ${
                          edu.status === "Ongoing"
                            ? "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400"
                            : "bg-gradient-to-r from-green-500 to-emerald-400"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
