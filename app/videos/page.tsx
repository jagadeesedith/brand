"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Loader2, AlertCircle, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoCard } from "@/components/video-card"
import type { YouTubeVideo, YouTubeResponse } from "@/lib/youtube"

export default function VideosPage() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([])
  const [nextPageToken, setNextPageToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalResults, setTotalResults] = useState(0)

  const fetchVideos = useCallback(async (pageToken?: string) => {
    try {
      const isLoadingMore = !!pageToken
      if (isLoadingMore) {
        setLoadingMore(true)
      } else {
        setLoading(true)
      }

      const params = new URLSearchParams({ maxResults: "12" })
      if (pageToken) {
        params.append("pageToken", pageToken)
      }

      const response = await fetch(`/api/youtube?${params}`)
      const data: YouTubeResponse | { error: string } = await response.json()

      if ("error" in data) {
        throw new Error(data.error)
      }

      if (isLoadingMore) {
        setVideos((prev) => [...prev, ...data.videos])
      } else {
        setVideos(data.videos)
      }
      setNextPageToken(data.nextPageToken)
      setTotalResults(data.totalResults)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch videos")
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [])

  useEffect(() => {
    fetchVideos()
  }, [fetchVideos])

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Youtube className="w-12 h-12 mx-auto mb-4 text-red-500" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              My Videos
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Watch gaming highlights, funny moments, tutorials, and more from
              my YouTube channel
            </p>
            {totalResults > 0 && (
              <p className="text-sm text-muted-foreground mt-2">
                {totalResults} videos on the channel
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Loading videos...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <p className="text-foreground font-medium mb-2">
                Could not load videos
              </p>
              <p className="text-muted-foreground text-sm mb-4 max-w-md text-center">
                {error}
              </p>
              <Button onClick={() => fetchVideos()} variant="outline">
                Try Again
              </Button>
            </motion.div>
          )}

          {/* Videos Grid */}
          {!loading && !error && videos.length > 0 && (
            <>
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {videos.map((video, index) => (
                    <VideoCard
                      key={video.id}
                      videoId={video.id}
                      title={video.title}
                      thumbnail={video.thumbnail}
                      views={video.views}
                      likes={video.likes}
                      duration={video.duration}
                      publishedAt={video.publishedAt}
                      delay={index * 0.05}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {nextPageToken && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center mt-12"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => fetchVideos(nextPageToken)}
                    disabled={loadingMore}
                  >
                    {loadingMore ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      "Load More Videos"
                    )}
                  </Button>
                </motion.div>
              )}
            </>
          )}

          {/* Empty State */}
          {!loading && !error && videos.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Youtube className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-foreground font-medium mb-2">No videos found</p>
              <p className="text-muted-foreground text-sm">
                Make sure the YouTube API is configured correctly
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-red-500/10 via-card to-red-500/5 border border-border"
          >
            <Youtube className="w-12 h-12 mx-auto mb-4 text-red-500" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Want More Content?
            </h2>
            <p className="text-muted-foreground mb-6">
              Subscribe to my YouTube channel for daily uploads and exclusive
              content
            </p>
            <Button
              size="lg"
              className="gap-2 bg-red-600 hover:bg-red-700"
              asChild
            >
              <a
                href={`https://www.youtube.com/channel/${process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || ""}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="w-5 h-5" />
                Subscribe on YouTube
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
