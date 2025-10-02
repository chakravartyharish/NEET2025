"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

const ratingTags = ["👍 Very Helpful", "💡 Clear Explanation", "🚀 Quick Solution"]

export function RatingSection() {
  const [rating, setRating] = useState(4)
  const [hoverRating, setHoverRating] = useState(0)
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const handleTagClick = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <Card className="mt-8 border-border bg-card text-center">
      <CardHeader>
        <CardTitle>Was this solution helpful?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center gap-1 text-3xl" onMouseLeave={() => setHoverRating(0)}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              aria-label={`Rate ${star} out of 5 stars`}
              className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Star
                className={cn(
                  "cursor-pointer transition-all",
                  hoverRating >= star || rating >= star
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-muted-foreground/50 hover:text-muted-foreground",
                )}
              />
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">4.8/5 based on 1,247 student ratings</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {ratingTags.map((tag) => (
            <Button
              key={tag}
              variant={selectedTags.includes(tag) ? "secondary" : "outline"}
              size="sm"
              onClick={() => handleTagClick(tag)}
              className="rounded-full transition-all"
            >
              {tag}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
