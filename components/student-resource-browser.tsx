"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Play, Headphones, FileText, Star, Eye, Bookmark, Share2 } from "lucide-react"

const mockResources = [
  {
    id: 1,
    title: "Meditation for Beginners",
    category: "Mental Health",
    subcategory: "Mindfulness",
    type: "Article",
    icon: FileText,
    duration: "8 min read",
    rating: 4.8,
    views: 2400,
    image: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20",
    author: "Dr. Sarah Chen",
    difficulty: "Beginner",
  },
  {
    id: 2,
    title: "Yoga Flow",
    category: "Fitness",
    subcategory: "Flexibility",
    type: "Video",
    icon: Play,
    duration: "15 min",
    rating: 4.9,
    views: 3100,
    image: "bg-gradient-to-br from-green-500/20 to-emerald-500/20",
    author: "Yoga Master Kumar",
    difficulty: "Beginner",
  },
  {
    id: 3,
    title: "Nutrition Podcast",
    category: "Nutrition",
    subcategory: "Diet Planning",
    type: "Podcast",
    icon: Headphones,
    duration: "22 min",
    rating: 4.7,
    views: 1850,
    image: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    author: "Nutritionist Mike",
    difficulty: "Intermediate",
  },
  {
    id: 4,
    title: "Sleep Science",
    category: "Sleep",
    subcategory: "Sleep Hygiene",
    type: "Article",
    icon: FileText,
    duration: "12 min read",
    rating: 4.9,
    views: 2950,
    image: "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
    author: "Dr. Lisa Park",
    difficulty: "Beginner",
  },
  {
    id: 5,
    title: "HIIT Workout",
    category: "Fitness",
    subcategory: "Cardio",
    type: "Video",
    icon: Play,
    duration: "20 min",
    rating: 4.6,
    views: 3450,
    image: "bg-gradient-to-br from-red-500/20 to-orange-500/20",
    author: "Trainer Alex",
    difficulty: "Advanced",
  },
  {
    id: 6,
    title: "Stress Management",
    category: "Mental Health",
    subcategory: "Stress Relief",
    type: "Article",
    icon: FileText,
    duration: "10 min read",
    rating: 4.8,
    views: 2200,
    image: "bg-gradient-to-br from-indigo-500/20 to-blue-500/20",
    author: "Dr. James Wilson",
    difficulty: "Beginner",
  },
  {
    id: 7,
    title: "Strength Training 101",
    category: "Fitness",
    subcategory: "Strength",
    type: "Video",
    icon: Play,
    duration: "25 min",
    rating: 4.7,
    views: 2800,
    image: "bg-gradient-to-br from-yellow-500/20 to-amber-500/20",
    author: "Coach Ryan",
    difficulty: "Intermediate",
  },
  {
    id: 8,
    title: "Balanced Diet Guide",
    category: "Nutrition",
    subcategory: "Healthy Eating",
    type: "Article",
    icon: FileText,
    duration: "15 min read",
    rating: 4.8,
    views: 1950,
    image: "bg-gradient-to-br from-lime-500/20 to-green-500/20",
    author: "Nutritionist Emma",
    difficulty: "Beginner",
  },
  {
    id: 9,
    title: "Anxiety Relief Meditation",
    category: "Mental Health",
    subcategory: "Anxiety",
    type: "Audio",
    icon: Headphones,
    duration: "10 min",
    rating: 4.9,
    views: 3200,
    image: "bg-gradient-to-br from-violet-500/20 to-purple-500/20",
    author: "Dr. Rachel Lopez",
    difficulty: "Beginner",
  },
]

const resourceCategories = ["All", "Mental Health", "Fitness", "Nutrition", "Sleep"]
const resourceSubcategories = {
  "Mental Health": ["All", "Mindfulness", "Stress Relief", "Anxiety"],
  Fitness: ["All", "Flexibility", "Cardio", "Strength"],
  Nutrition: ["All", "Diet Planning", "Healthy Eating"],
  Sleep: ["All", "Sleep Hygiene"],
}

export default function StudentResourceBrowser() {
  const [resources] = useState(mockResources)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedSubcategory, setSelectedSubcategory] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState("")
  const [savedResources, setSavedResources] = useState<number[]>([])

  const filteredResources = resources.filter(
    (r) =>
      (searchTerm === "" || r.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategory === "" || r.category === selectedCategory) &&
      (selectedSubcategory === "" || r.subcategory === selectedSubcategory) &&
      (selectedDifficulty === "" || r.difficulty === selectedDifficulty),
  )

  const toggleSave = (id: number) => {
    setSavedResources((prev) => (prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Health Resources</CardTitle>
          <CardDescription>Explore articles, videos, and guides to improve your wellness</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 flex-wrap items-center">
            <Input
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 min-w-[200px]"
            />
            <select
              className="px-3 py-2 border border-border rounded-md bg-background text-foreground hover:border-primary transition-colors"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value)
                setSelectedSubcategory("")
              }}
            >
              <option value="">All Categories</option>
              {resourceCategories.slice(1).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {selectedCategory && resourceSubcategories[selectedCategory] && (
              <select
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground hover:border-primary transition-colors"
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
              >
                {resourceSubcategories[selectedCategory].map((subcat) => (
                  <option key={subcat} value={subcat === "All" ? "" : subcat}>
                    {subcat}
                  </option>
                ))}
              </select>
            )}

            <select
              className="px-3 py-2 border border-border rounded-md bg-background text-foreground hover:border-primary transition-colors"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
            >
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.map((resource) => {
              const Icon = resource.icon
              const isSaved = savedResources.includes(resource.id)
              return (
                <div key={resource.id} className="group">
                  <Card className="h-full hover:shadow-lg transition-all hover:border-primary/50 overflow-hidden">
                    <div className={`h-24 ${resource.image} relative`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="p-3 bg-background/50 rounded-lg group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                    </div>

                    <CardContent className="pt-4">
                      <h3 className="font-semibold line-clamp-2 mb-2">{resource.title}</h3>

                      <p className="text-xs text-muted-foreground mb-2">by {resource.author}</p>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-chart-1 text-chart-1" />
                          <span>{resource.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          <span>{resource.views}</span>
                        </div>
                        <span className="text-xs">{resource.duration}</span>
                      </div>

                      <div className="flex gap-2 flex-wrap mb-3">
                        <Badge variant="outline" className="text-xs">
                          {resource.subcategory}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {resource.difficulty}
                        </Badge>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          Access
                        </Button>
                        <Button
                          size="sm"
                          variant={isSaved ? "default" : "outline"}
                          onClick={() => toggleSave(resource.id)}
                          title={isSaved ? "Saved" : "Save"}
                        >
                          <Bookmark className="w-4 h-4" fill={isSaved ? "currentColor" : "none"} />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No resources found. Try adjusting your filters.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
