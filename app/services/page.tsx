"use client"

import { motion } from "framer-motion"
import { Video, ImageIcon, Globe, FileText, MessageCircle, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PricingCard } from "@/components/pricing-card"

const services = [
  {
    icon: Video,
    title: "Video Editing",
    description: "Professional video editing for YouTube, TikTok, Instagram Reels, and more. Fast turnaround with cinematic quality.",
    features: ["Color grading", "Transitions & effects", "Sound design", "Subtitles/captions"]
  },
  {
    icon: ImageIcon,
    title: "Photo Editing",
    description: "High-quality thumbnails, banners, and graphics that grab attention and boost your click-through rate.",
    features: ["Thumbnails", "Channel art", "Social media graphics", "Photo retouching"]
  },
  {
    icon: Globe,
    title: "Website Design",
    description: "Modern, responsive websites for creators, businesses, and personal brands. Built for performance.",
    features: ["Responsive design", "SEO optimized", "Fast loading", "Custom animations"]
  },
  {
    icon: FileText,
    title: "Office Work",
    description: "Professional Excel spreadsheets, PowerPoint presentations, and Word documents for any need.",
    features: ["Excel formulas", "Presentations", "Data analysis", "Document formatting"]
  },
]

const pricingPlans = [
  {
    name: "Basic",
    price: "₹499",
    description: "Perfect for simple projects",
    features: [
      "1 video edit (up to 5 min)",
      "2 thumbnails",
      "Basic revisions",
      "3-day delivery"
    ]
  },
  {
    name: "Standard",
    price: "₹999",
    description: "Most popular choice",
    features: [
      "3 video edits (up to 10 min)",
      "5 thumbnails",
      "Unlimited revisions",
      "2-day delivery",
      "Priority support"
    ],
    popular: true
  },
  {
    name: "Premium",
    price: "₹2,499",
    description: "For serious creators",
    features: [
      "Unlimited video edits",
      "Unlimited thumbnails",
      "Website design included",
      "Same-day delivery",
      "24/7 support",
      "Custom requests"
    ]
  },
]

const portfolio = [
  { title: "Gaming Montage", type: "Video" },
  { title: "Channel Rebrand", type: "Design" },
  { title: "Creator Website", type: "Web" },
  { title: "Product Showcase", type: "Video" },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section - Glassmorphism Style */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Freelance <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional services to help you create stunning content and grow your brand
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Pricing Plans</h2>
            <p className="text-muted-foreground">Choose a plan that fits your needs</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <PricingCard key={index} {...plan} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Portfolio Samples</h2>
            <p className="text-muted-foreground">Some of my recent work</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {portfolio.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-xl bg-gradient-to-br from-muted to-card border border-border flex flex-col items-center justify-center p-4 cursor-pointer hover:border-primary/50 transition-colors"
              >
                <span className="text-xs text-primary font-medium mb-2">{item.type}</span>
                <span className="text-sm font-medium text-center text-foreground">{item.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-secondary/10 border border-primary/20"
          >
            <MessageCircle className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-6">
              Let&apos;s discuss your project and bring your vision to life
            </p>
            <a href="https://wa.me/919150824710" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2">
                <MessageCircle className="w-5 h-5" />
                Hire Me on WhatsApp
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
