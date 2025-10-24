"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Code2 } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Lead Tracker System",
      description:
        "Real-time lead management system integrating Google Sheets, WhatsApp API, and backend database. Automated reporting workflows for improved decision-making efficiency.",
      techStack: ["React", "Node.js", "Google Sheets API", "WhatsApp API", "Database"],
      github: "#",
      demo: "#",
      blog: null,
      image: "/lead-management-dashboard.png",
    },
    {
      title: "Weather Application",
      description:
        "Responsive weather app fetching real-time data using OpenWeatherMap API. Built with React and Material UI, focusing on API integration and performance optimization.",
      techStack: ["React", "Material UI", "OpenWeatherMap API", "JavaScript"],
      github: "#",
      demo: "#",
      blog: null,
      image: "/weather-app-interface.png",
    },
    {
      title: "Puzzle Solver Game",
      description:
        "Interactive sliding puzzle game where users rearrange tiles to form complete images. Demonstrates logical problem-solving and efficient DOM manipulation.",
      techStack: ["HTML", "CSS", "JavaScript"],
      github: "#",
      demo: "#",
      blog: null,
      image: "/puzzle-game-interface.jpg",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4 flex items-center justify-center gap-2">
            <Code2 className="h-6 w-6 text-emerald-500" />
            Projects
            <Code2 className="h-6 w-6 text-emerald-500" />
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            A showcase of my full-stack development work, featuring React applications and API integrations.
          </p>
          <div className="h-1 w-20 bg-emerald-500 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col overflow-hidden border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-700 relative group">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800 dark:text-white">{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.techStack.map((tech, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-slate-600 dark:text-slate-300 text-base">
                    {project.description}
                  </CardDescription>
                </CardContent>
                <CardFooter className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="border-emerald-200 dark:border-emerald-700 bg-transparent"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-1" /> GitHub
                    </a>
                  </Button>
                  {project.demo && (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="border-emerald-200 dark:border-emerald-700 bg-transparent"
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-1" /> Demo
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
