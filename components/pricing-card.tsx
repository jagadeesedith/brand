"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PricingCardProps {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
  delay?: number
}

export function PricingCard({ name, price, description, features, popular = false, delay = 0 }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className={`relative p-6 rounded-xl border transition-all ${
        popular
          ? "bg-gradient-to-b from-primary/10 to-card border-primary shadow-lg shadow-primary/10"
          : "bg-card border-border hover:border-primary/50"
      }`}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground">
            Most Popular
          </span>
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="font-semibold text-xl mb-2 text-foreground">{name}</h3>
        <div className="mb-2">
          <span className="text-4xl font-bold text-foreground">{price}</span>
        </div>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2 text-sm">
            <Check className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        className={`w-full ${popular ? "" : "variant-outline"}`}
        variant={popular ? "default" : "outline"}
      >
        Get Started
      </Button>
    </motion.div>
  )
}
