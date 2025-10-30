"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function Projects() {
  const projects = [
    {
      name: "DAHN",
      description:
        "Full-stack documentation platform with subscription management and payment processing.",
      stack: ["Next.js", "Express.js", "Stripe", "MongoDB"],
      liveLink: "#",
      githubLink: "#",
      gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
    },
    {
      name: "TAGstaff",
      description:
        "Comprehensive nurse management web portal with scheduling and staff tracking.",
      stack: ["Laravel", "Livewire", "MySQL", "Tailwind CSS"],
      liveLink: "#",
      githubLink: "#",
      gradient: "from-sky-500 via-cyan-400 to-teal-400",
    },
    {
      name: "FunnelOrders",
      description:
        "Shopify integration app for streamlined order management and funnel tracking.",
      stack: ["Laravel", "Shopify API", "Tailwind CSS", "Vue.js"],
      liveLink: "#",
      githubLink: "#",
      gradient: "from-emerald-500 via-teal-500 to-lime-400",
    },
    {
      name: "LunkerText",
      description:
        "SMS commerce application integrating Shopify with Stripe payment processing.",
      stack: ["Laravel", "Shopify", "Stripe", "Twilio"],
      liveLink: "#",
      githubLink: "#",
      gradient: "from-amber-500 via-orange-500 to-rose-500",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 relative overflow-hidden"
    >
      {/* Decorative background motion orbs */}
      <motion.div
        className="absolute top-[-10rem] right-[-10rem] w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-10rem] left-[-10rem] w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white">
              Featured{" "}
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A selection of projects that showcase my experience in full-stack
              development and clean product design.
            </p>
            <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <AnimatedSection key={project.name} delay={index * 0.1}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="group relative bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl rounded-2xl p-8 shadow-lg hover:shadow-xl border border-gray-200/40 dark:border-gray-700/50 transition-all duration-300"
              >
                <div
                  className={`inline-block px-5 py-2 rounded-full bg-gradient-to-r ${project.gradient} text-white font-semibold text-lg mb-6 shadow-sm`}
                >
                  {project.name}
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-gray-100/70 dark:bg-gray-800/70 border border-gray-200/30 dark:border-gray-700/30 rounded-full text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  <motion.a
                    href={project.liveLink}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-5 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubLink}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-5 py-2 bg-white dark:bg-gray-800/80 border border-gray-200/30 dark:border-gray-700/50 rounded-xl font-medium shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </motion.a>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
