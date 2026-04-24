import { NextResponse } from "next/server"

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY
const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const maxResults = searchParams.get("maxResults") || "12"
  const pageToken = searchParams.get("pageToken") || ""

  if (!YOUTUBE_API_KEY || !CHANNEL_ID) {
    return NextResponse.json(
      { error: "YouTube API key or Channel ID not configured" },
      { status: 500 }
    )
  }

  try {
    // Fetch channel uploads playlist ID
    const channelResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${YOUTUBE_API_KEY}`
    )
    const channelData = await channelResponse.json()

    if (!channelData.items || channelData.items.length === 0) {
      return NextResponse.json({ error: "Channel not found" }, { status: 404 })
    }

    const uploadsPlaylistId =
      channelData.items[0].contentDetails.relatedPlaylists.uploads

    // Fetch videos from uploads playlist
    let url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`

    if (pageToken) {
      url += `&pageToken=${pageToken}`
    }

    const videosResponse = await fetch(url)
    const videosData = await videosResponse.json()

    if (videosData.error) {
      return NextResponse.json(
        { error: videosData.error.message },
        { status: 400 }
      )
    }

    // Get video statistics (views, likes)
    const videoIds = videosData.items
      .map((item: { contentDetails: { videoId: string } }) => item.contentDetails.videoId)
      .join(",")

    const statsResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${videoIds}&key=${YOUTUBE_API_KEY}`
    )
    const statsData = await statsResponse.json()

    // Combine video data with statistics
    const videos = videosData.items.map(
      (
        item: {
          contentDetails: { videoId: string }
          snippet: {
            title: string
            description: string
            thumbnails: {
              maxres?: { url: string }
              high?: { url: string }
              medium: { url: string }
            }
            publishedAt: string
          }
        },
        index: number
      ) => {
        const stats = statsData.items[index]
        return {
          id: item.contentDetails.videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail:
            item.snippet.thumbnails.maxres?.url ||
            item.snippet.thumbnails.high?.url ||
            item.snippet.thumbnails.medium.url,
          publishedAt: item.snippet.publishedAt,
          views: stats?.statistics?.viewCount || "0",
          likes: stats?.statistics?.likeCount || "0",
          duration: stats?.contentDetails?.duration || "PT0S",
        }
      }
    )

    return NextResponse.json({
      videos,
      nextPageToken: videosData.nextPageToken || null,
      totalResults: videosData.pageInfo.totalResults,
    })
  } catch (error) {
    console.error("YouTube API Error:", error)
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    )
  }
}
