"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Calendar, Users, Gift, ChevronDown, Tv } from "lucide-react"
import { Button } from "@/components/ui/button"

const tournamentInfo = {
  game: "Free Fire / BGMI",
  date: "15th of Every Month",
  entryFee: "₹50 per team",
  prizePool: "₹5,000+",
  slots: "32 Teams",
}

const rules = [
  {
    title: "Team Requirements",
    content: "Each team must have exactly 4 players. A substitute player is allowed but must be registered before the tournament begins."
  },
  {
    title: "Registration",
    content: "Teams must register at least 24 hours before the tournament. Entry fee must be paid via UPI to confirm your slot."
  },
  {
    title: "Match Format",
    content: "The tournament follows a point-based system. Points are awarded for kills and placement. Top 8 teams advance to finals."
  },
  {
    title: "Fair Play",
    content: "Any form of hacking, teaming, or unfair advantage will result in immediate disqualification and a permanent ban."
  },
  {
    title: "Stream Delay",
    content: "All matches will be streamed with a 5-minute delay. Players caught stream sniping will be disqualified."
  },
  {
    title: "Disputes",
    content: "All disputes must be reported within 10 minutes of match end. Admin decision is final."
  },
]

export default function TournamentPage() {
  const [openRule, setOpenRule] = useState<number | null>(null)

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Glitch Effect */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 via-background to-neon-purple/10" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-cyan/30 blur-3xl rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-purple/30 blur-3xl rounded-full" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
              animate={{ 
                textShadow: [
                  "0 0 10px rgba(0,255,255,0.5)",
                  "0 0 20px rgba(0,255,255,0.8)",
                  "0 0 10px rgba(0,255,255,0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-neon-cyan">GAMING</span>{" "}
              <span className="text-foreground">TOURNAMENT</span>
            </motion.h1>
            <p className="text-xl text-muted-foreground mb-8">
              Compete. Dominate. Win Big.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tournament Info Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {[
              { icon: Trophy, label: "Game", value: tournamentInfo.game },
              { icon: Calendar, label: "Date", value: tournamentInfo.date },
              { icon: Users, label: "Slots", value: tournamentInfo.slots },
              { icon: Gift, label: "Prize Pool", value: tournamentInfo.prizePool },
              { icon: Trophy, label: "Entry Fee", value: tournamentInfo.entryFee },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: "rgba(0,255,255,0.5)" }}
                className="p-4 rounded-xl bg-card border border-border text-center"
              >
                <item.icon className="w-6 h-6 mx-auto mb-2 text-neon-cyan" />
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="font-semibold text-sm text-foreground">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Tournament Rules</h2>
            <p className="text-muted-foreground">Please read all rules carefully before registering</p>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-3">
            {rules.map((rule, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenRule(openRule === index ? null : index)}
                  className="w-full p-4 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors"
                >
                  <span className="font-medium text-foreground">{rule.title}</span>
                  <motion.div
                    animate={{ rotate: openRule === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openRule === index ? "auto" : 0,
                    opacity: openRule === index ? 1 : 0
                  }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="p-4 pt-0 text-muted-foreground text-sm">{rule.content}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Register Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-neon-cyan/10 via-card to-neon-purple/10 border border-neon-cyan/20"
          >
            <Trophy className="w-12 h-12 mx-auto mb-4 text-neon-cyan" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Ready to Compete?</h2>
            <p className="text-muted-foreground mb-6">
              Register your team now and secure your slot. Limited spots available!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gap-2 bg-neon-cyan text-background hover:bg-neon-cyan/80">
                <Trophy className="w-5 h-5" />
                Register Now
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10">
                Pay Entry Fee
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Stream Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/20 text-destructive mb-4">
              <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <span className="font-semibold text-sm">Live Stream</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Watch Live</h2>
            <p className="text-muted-foreground">Catch all the action live on YouTube</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto rounded-xl overflow-hidden border border-border"
          >
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center">
                <Tv className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Stream will appear here during tournament</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
