"use client";

import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code2, Users, Briefcase } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

function AnimatedCounter({
  target,
  suffix = "",
  duration = 2,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationControls: { stop: () => void } | null = null;
    const unsub = motionVal.on("change", (v) => {
      setCount(Math.floor(v));
    });

    if (isInView) {
      // animate from current value to target
      animationControls = animate(motionVal, target, {
        duration,
        ease: [0.22, 0.61, 0.36, 1], // a nice easeOut-cubic-ish curve
        // you can add delay here if needed
      });
    }

    return () => {
      unsub();
      // stop the animation if still running
      if (animationControls && typeof animationControls.stop === "function") {
        animationControls.stop();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, target]);

  return (
    <span
      ref={ref}
      className="text-5xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent"
    >
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const stats = [
    {
      icon: Briefcase,
      value: 6,
      suffix: "+",
      label: "Years of Experience",
    },
    {
      icon: Code2,
      value: 15,
      suffix: "+",
      label: "Full Projects Delivered",
    },
    {
      icon: Users,
      value: 4,
      suffix: "",
      label: "Developers Mentored",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 overflow-hidden"
    >
      {/* Motion background orbs */}
      <motion.div
        className="absolute top-[-10rem] left-[-10rem] w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[-10rem] right-[-10rem] w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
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
              About{" "}
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Me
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

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-16">
          {/* Text */}
          <AnimatedSection delay={0.2}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
                Passionate, Detail-Oriented & Client-Focused
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I build applications that solve real business problems — from
                Laravel-powered backends to interactive React frontends. I
                believe good code is both functional and beautiful.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                With over 5 years of experience in full-stack development, I've
                had the privilege of working with amazing teams and clients,
                delivering solutions that make a difference. My expertise spans
                modern frameworks and technologies, always focusing on
                scalability, performance, and user experience.
              </p>
            </motion.div>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={0.4}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-200/40 dark:border-gray-700/40 rounded-2xl p-6 shadow-lg hover:shadow-xl text-center transition-all"
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-3 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-xl shadow-sm">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
