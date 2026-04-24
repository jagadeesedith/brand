"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Medal, Crown, Calendar } from "lucide-react"

const topWinners = [
  { rank: 2, name: "Shadow Warriors", prize: "₹1,500", kills: 45, avatar: "SW" },
  { rank: 1, name: "Elite Destroyers", prize: "₹3,000", kills: 62, avatar: "ED" },
  { rank: 3, name: "Night Hunters", prize: "₹1,000", kills: 38, avatar: "NH" },
]

const leaderboard = [
  { rank: 4, name: "Fire Squad", kills: 35, points: 180 },
  { rank: 5, name: "Pro Gamers", kills: 32, points: 165 },
  { rank: 6, name: "Victory Clan", kills: 28, points: 150 },
  { rank: 7, name: "Alpha Team", kills: 25, points: 140 },
  { rank: 8, name: "Phoenix Rising", kills: 22, points: 130 },
  { rank: 9, name: "Storm Breakers", kills: 20, points: 120 },
  { rank: 10, name: "Legends Unite", kills: 18, points: 110 },
]

const pastTournaments = [
  { date: "March 15, 2024", winner: "Elite Destroyers", participants: 32 },
  { date: "February 15, 2024", winner: "Shadow Warriors", participants: 28 },
  { date: "January 15, 2024", winner: "Night Hunters", participants: 30 },
]

function CountUp({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <span>{count}</span>
}

export default function ResultsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-background to-bronze/10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Crown className="w-16 h-16 mx-auto mb-6 text-gold" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-foreground">
              Tournament <span className="text-gold">Results</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              March 2024 Tournament Champions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Podium Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-end gap-4 md:gap-8 max-w-3xl mx-auto">
            {topWinners.map((winner, index) => {
              const heights = ["h-48", "h-64", "h-40"]
              const bgColors = ["bg-silver/20", "bg-gold/20", "bg-bronze/20"]
              const borderColors = ["border-silver", "border-gold", "border-bronze"]
              const textColors = ["text-silver", "text-gold", "text-bronze"]
              
              return (
                <motion.div
                  key={winner.rank}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`flex-1 ${index === 1 ? "order-2" : index === 0 ? "order-1" : "order-3"}`}
                >
                  <div className="text-center mb-4">
                    <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full ${bgColors[index]} border-2 ${borderColors[index]} flex items-center justify-center text-xl md:text-2xl font-bold ${textColors[index]}`}>
                      {winner.avatar}
                    </div>
                    <h3 className="font-semibold mt-2 text-sm md:text-base text-foreground">{winner.name}</h3>
                    <p className={`text-lg md:text-xl font-bold ${textColors[index]}`}>{winner.prize}</p>
                  </div>
                  <div className={`${heights[index]} ${bgColors[index]} border-t-4 ${borderColors[index]} rounded-t-xl flex items-center justify-center`}>
                    <div className="text-center">
                      {winner.rank === 1 ? (
                        <Trophy className="w-10 h-10 md:w-12 md:h-12 text-gold" />
                      ) : (
                        <Medal className={`w-8 h-8 md:w-10 md:h-10 ${textColors[index]}`} />
                      )}
                      <p className={`text-2xl md:text-4xl font-bold ${textColors[index]}`}>#{winner.rank}</p>
                      <p className="text-muted-foreground text-sm"><CountUp end={winner.kills} /> kills</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Full Leaderboard</h2>
            <p className="text-muted-foreground">Complete rankings from the tournament</p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-4 gap-4 px-4 py-3 text-sm font-semibold text-muted-foreground border-b border-border">
              <span>Rank</span>
              <span>Team</span>
              <span className="text-center">Kills</span>
              <span className="text-right">Points</span>
            </div>
            {leaderboard.map((team, index) => (
              <motion.div
                key={team.rank}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="grid grid-cols-4 gap-4 px-4 py-4 border-b border-border hover:bg-muted/50 transition-colors"
              >
                <span className="font-semibold text-foreground">#{team.rank}</span>
                <span className="text-foreground">{team.name}</span>
                <span className="text-center text-muted-foreground">
                  <CountUp end={team.kills} />
                </span>
                <span className="text-right font-semibold text-primary">
                  <CountUp end={team.points} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Tournaments */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Past Tournaments</h2>
            <p className="text-muted-foreground">Archive of previous competitions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pastTournaments.map((tournament, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border hover:border-gold/50 transition-colors"
              >
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {tournament.date}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-gold" />
                  <span className="font-semibold text-foreground">{tournament.winner}</span>
                </div>
                <p className="text-sm text-muted-foreground">{tournament.participants} teams participated</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
