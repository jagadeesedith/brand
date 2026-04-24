"use client"

import { motion } from "framer-motion"
import { User, Target, Zap, Heart, Calendar, Award, Users, Youtube } from "lucide-react"

const skills = [
  { name: "Video Editing", level: 95 },
  { name: "Thumbnail Design", level: 90 },
  { name: "Web Development", level: 85 },
  { name: "Gaming", level: 98 },
  { name: "Content Strategy", level: 80 },
]

const timeline = [
  { year: "2020", title: "Started Gaming", description: "Began my journey as a casual gamer, discovering my passion for content creation." },
  { year: "2021", title: "First YouTube Video", description: "Posted my first gaming video and received amazing feedback from the community." },
  { year: "2022", title: "10K Subscribers", description: "Hit my first major milestone and started offering freelance services." },
  { year: "2023", title: "Tournament Host", description: "Launched monthly gaming tournaments with growing participation." },
  { year: "2024", title: "Full-Time Creator", description: "Turned my passion into a career, helping others grow their brands." },
]

const stats = [
  { icon: Youtube, value: "50K+", label: "Subscribers" },
  { icon: Users, value: "500+", label: "Tournament Players" },
  { icon: Award, value: "100+", label: "Projects Done" },
  { icon: Calendar, value: "24+", label: "Tournaments Hosted" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-secondary p-1">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <User className="w-16 h-16 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Hey, I&apos;m <span className="text-primary">SKShinchanarmy</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Content Creator | Tournament Host | Freelancer
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">My Story</h2>

              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">The Beginning</h3>
                    <p className="text-muted-foreground">
                      It all started with a passion for gaming and a dream to share my experiences with the world. What began as a hobby quickly turned into something much bigger when I realized I could combine my love for gaming with content creation and helping others succeed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">The Mission</h3>
                    <p className="text-muted-foreground">
                      Today, I create entertaining gaming content, host competitive tournaments, and offer professional freelance services. My mission is to build a community where gamers can compete, learn, and grow together while helping creators and businesses establish their online presence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">The Vision</h3>
                    <p className="text-muted-foreground">
                      Looking ahead, I aim to grow this platform into a hub for gamers and creators alike. From larger tournaments with bigger prizes to expanded services and collaborations, the future is bright and full of possibilities.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Skills & Expertise</h2>
            <p className="text-muted-foreground">What I bring to the table</p>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-3 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">My Journey</h2>
            <p className="text-muted-foreground">The milestones along the way</p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative pl-12 pb-8 md:pl-0 ${index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:text-left"
                    }`}
                >
                  {/* Timeline dot */}
                  <div className={`absolute w-8 h-8 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center left-0 md:left-1/2 md:-translate-x-1/2`}>
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  </div>

                  <div className={`p-4 rounded-xl bg-card border border-border ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                    <span className="text-primary font-semibold">{item.year}</span>
                    <h3 className="font-semibold text-lg mt-1 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
