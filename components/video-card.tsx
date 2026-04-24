"use client"

import { motion } from "framer-motion"
import { Eye, ThumbsUp, Clock } from "lucide-react"
import { formatDuration, formatViews, formatRelativeTime } from "@/lib/youtube"

interface VideoCardProps {
  videoId: string
  title: string
  thumbnail: string
  views?: string
  likes?: string
  duration?: string
  publishedAt?: string
  delay?: number
}

export function VideoCard({
  videoId,
  title,
  thumbnail,
  views,
  likes,
  duration,
  publishedAt,
  delay = 0,
}: VideoCardProps) {
  return (
    <motion.a
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group relative rounded-xl overflow-hidden bg-card border border-border block"
    >
      <div className="aspect-video relative">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {duration && (
          <span className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 text-white text-xs font-medium">
            {formatDuration(duration)}
          </span>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-sm line-clamp-2 text-foreground group-hover:text-primary transition-colors mb-2">
          {title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {views && (
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {formatViews(views)} views
            </span>
          )}
          {likes && (
            <span className="flex items-center gap-1">
              <ThumbsUp className="w-3 h-3" />
              {formatViews(likes)}
            </span>
          )}
        </div>
        {publishedAt && (
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatRelativeTime(publishedAt)}
          </p>
        )}
      </div>
      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/50 transition-colors pointer-events-none" />
    </motion.a>
  )
}
