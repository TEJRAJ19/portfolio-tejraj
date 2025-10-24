"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code2 } from "lucide-react"
import Image from "next/image"

export default function About() {
  const skills = [
    { name: "JavaScript", icon: <span className="text-2xl">⚡</span>, color: "bg-yellow-100 dark:bg-yellow-900" },
    { name: "React", icon: <span className="text-2xl">⚛️</span>, color: "bg-cyan-100 dark:bg-cyan-900" },
    { name: "Java", icon: <span className="text-2xl">☕</span>, color: "bg-orange-100 dark:bg-orange-900" },
    { name: "HTML/CSS", icon: <span className="text-2xl">🎨</span>, color: "bg-red-100 dark:bg-red-900" },
    { name: "REST APIs", icon: <span className="text-2xl">🔌</span>, color: "bg-purple-100 dark:bg-purple-900" },
    { name: "SQL/DBMS", icon: <span className="text-2xl">🗄️</span>, color: "bg-blue-100 dark:bg-blue-900" },
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4 flex items-center justify-center gap-2">
            <Code2 className="h-6 w-6 text-emerald-500" />
            About Me
            <Code2 className="h-6 w-6 text-emerald-500" />
          </h2>
          <div className="h-1 w-20 bg-emerald-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-lg overflow-hidden relative border border-emerald-500/30">
              <Image
                src="/tej-raj-developer-avatar.jpg"
                alt="Tej Raj - Full Stack Developer"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6">
                <h3 className="text-white text-xl font-bold">Tej Raj</h3>
                <p className="text-emerald-300">Full-Stack Developer</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-slate-700 dark:text-slate-300">
              I'm Tej Raj — a Computer Science Engineering student at Chitkara University with strong foundations in
              Java and JavaScript, and hands-on experience in React and API integration.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300">
              I specialize in building responsive web applications, API integration, real-time data handling, and
              creating scalable projects. I'm skilled at translating business needs into technical solutions and working
              effectively in teams.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300">
              With 200+ LeetCode problems solved, I've strengthened my analytical and algorithmic thinking. I'm
              committed to continuous learning and delivering quality results with consistency and responsibility.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              {skills.map((skill, index) => (
                <Card key={index} className={`border-none ${skill.color}`}>
                  <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                    <div className="mb-2">{skill.icon}</div>
                    <span className="font-medium text-slate-800 dark:text-white text-sm">{skill.name}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
