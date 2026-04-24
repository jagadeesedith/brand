"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Play, Trophy, Briefcase, Video, ImageIcon, Globe, Quote, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoCard } from "@/components/video-card"
import { ServiceCard } from "@/components/service-card"
import { AnimatedBackground } from "@/components/animated-background"
import useSWR from "swr"
import type { YouTubeVideo } from "@/lib/youtube"

const fetcher = (url: string) => fetch(url).then(res => res.json())

const services = [
  { icon: Video, title: "Video Editing", description: "Professional editing for YouTube, TikTok, and social media content." },
  { icon: ImageIcon, title: "Thumbnails", description: "Eye-catching thumbnails that boost your click-through rate." },
  { icon: Globe, title: "Website Design", description: "Modern, responsive websites for creators and businesses." },
]

const testimonials = [
  { name: "Alex Gaming", text: "The video editing was incredible! My views doubled after working with them.", avatar: "A" },
  { name: "Sarah Streams", text: "Best thumbnails I've ever had. Professional and quick delivery.", avatar: "S" },
  { name: "Mike Plays", text: "Won the tournament and the experience was amazing. Highly recommend!", avatar: "M" },
]

export default function HomePage() {
  const { data, isLoading } = useSWR<{ videos: YouTubeVideo[] }>('/api/youtube?maxResults=6', fetcher)
  const videos = data?.videos || []

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <AnimatedBackground />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                <span className="text-foreground">I Create </span>
                <span className="text-primary text-glow-sm">Viral Gaming</span>
                <span className="text-foreground"> & </span>
                <span className="text-secondary">Funny Content</span>
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-10"
            >
              Watch, Play, and Work With Me
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link href="/videos">
                <Button size="lg" className="gap-2">
                  <Play className="w-5 h-5" />
                  Watch Videos
                </Button>
              </Link>
              <Link href="/tournament">
                <Button size="lg" variant="outline" className="gap-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                  <Trophy className="w-5 h-5" />
                  Join Tournament
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="gap-2">
                  <Briefcase className="w-5 h-5" />
                  Hire Me
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Featured Videos</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Check out my latest gaming content, tutorials, and funny moments</p>
          </motion.div>
          
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video: YouTubeVideo, index: number) => (
                <VideoCard 
                  key={video.id} 
                  videoId={video.id}
                  title={video.title}
                  thumbnail={video.thumbnail}
                  views={video.views}
                  likes={video.likes}
                  publishedAt={video.publishedAt}
                  duration={video.duration}
                  delay={index * 0.1} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <p>No videos found. Make sure your YouTube API is configured.</p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/videos">
              <Button variant="outline" size="lg">View All Videos</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Tournament Banner */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-4">
              <Trophy className="w-5 h-5" />
              <span className="font-semibold">Limited Slots Available</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Next Tournament: <span className="text-primary">15th of Every Month</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Compete against the best players, win amazing prizes, and prove your skills
            </p>
            <Link href="/tournament">
              <Button size="lg" className="gap-2">
                <Trophy className="w-5 h-5" />
                Register Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">My Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Professional freelance services to help you grow your brand</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/services">
              <Button variant="outline" size="lg">View All Services</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">What People Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Testimonials from clients and tournament participants</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border"
              >
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground mb-4">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                    {testimonial.avatar}
                  </div>
                  <span className="font-medium text-foreground">{testimonial.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center p-10 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-secondary/10 border border-border"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8">
              Whether you want to watch content, join a tournament, or hire me for your next project - I&apos;m here to help!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg">Contact Me</Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline">View Services</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
