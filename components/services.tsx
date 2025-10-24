"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code2, Zap, Palette, Database, Smartphone, Lightbulb } from "lucide-react"

export default function Services() {
  const services = [
    {
      title: "Frontend Development",
      description:
        "Build responsive, interactive web applications using React with focus on user experience and performance optimization.",
      icon: <Palette className="h-10 w-10 text-emerald-500" />,
    },
    {
      title: "API Integration",
      description:
        "Seamlessly integrate third-party APIs and build RESTful services for real-time data handling and synchronization.",
      icon: <Zap className="h-10 w-10 text-emerald-500" />,
    },
    {
      title: "Responsive Design",
      description: "Create mobile-first, responsive designs that work flawlessly across all devices and screen sizes.",
      icon: <Smartphone className="h-10 w-10 text-emerald-500" />,
    },
    {
      title: "Database Design",
      description: "Design efficient database schemas and optimize queries for SQL and relational database systems.",
      icon: <Database className="h-10 w-10 text-emerald-500" />,
    },
    {
      title: "Problem Solving",
      description:
        "Tackle complex technical challenges with analytical thinking and algorithmic problem-solving approaches.",
      icon: <Lightbulb className="h-10 w-10 text-emerald-500" />,
    },
    {
      title: "Full-Stack Solutions",
      description:
        "End-to-end development from frontend UI to backend logic, delivering complete, scalable web applications.",
      icon: <Code2 className="h-10 w-10 text-emerald-500" />,
    },
  ]

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="services" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden">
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
            Services Offered
            <Code2 className="h-6 w-6 text-emerald-500" />
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Specialized development services to help you build modern, scalable web applications.
          </p>
          <div className="h-1 w-20 bg-emerald-500 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full p-2 bg-emerald-100 dark:bg-emerald-900/30">{service.icon}</div>
                  <CardTitle className="text-xl text-slate-800 dark:text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 dark:text-slate-300 text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" onClick={scrollToContact} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            Let's Work Together
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
