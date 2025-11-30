"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts"
import StudentResourceBrowser from "./student-resource-browser"
import StudentChat from "./student-chat"
import { Activity, Heart, Flame, CheckCircle, Clock, Target } from "lucide-react"

const mockHealthData = [
  { day: "Mon", mood: 7, activity: 8, sleep: 6 },
  { day: "Tue", mood: 8, activity: 7, sleep: 7 },
  { day: "Wed", mood: 6, activity: 9, sleep: 5 },
  { day: "Thu", mood: 8, activity: 8, sleep: 8 },
  { day: "Fri", mood: 9, activity: 7, sleep: 7 },
  { day: "Sat", mood: 8, activity: 6, sleep: 9 },
  { day: "Sun", mood: 7, activity: 8, sleep: 8 },
]

const mockPrograms = [
  {
    id: 1,
    name: "Mindfulness Basics",
    category: "Mental Health",
    subcategory: "Meditation",
    enrolled: true,
    progress: 65,
    icon: "🧘",
    startDate: "Oct 1",
    duration: "4 weeks",
    level: "Beginner",
    totalSessions: 16,
    completedSessions: 10,
  },
  {
    id: 2,
    name: "Gym Training",
    category: "Fitness",
    subcategory: "Strength",
    enrolled: true,
    progress: 42,
    icon: "💪",
    startDate: "Oct 15",
    duration: "8 weeks",
    level: "Intermediate",
    totalSessions: 24,
    completedSessions: 10,
  },
  {
    id: 3,
    name: "Nutrition Planning",
    category: "Nutrition",
    subcategory: "Diet & Supplements",
    enrolled: false,
    progress: 0,
    icon: "🥗",
    startDate: "Nov 1",
    duration: "6 weeks",
    level: "Beginner",
    totalSessions: 18,
    completedSessions: 0,
  },
  {
    id: 4,
    name: "Sleep Optimization",
    category: "Sleep",
    subcategory: "Sleep Hygiene",
    enrolled: false,
    progress: 0,
    icon: "😴",
    startDate: "Nov 5",
    duration: "3 weeks",
    level: "Beginner",
    totalSessions: 12,
    completedSessions: 0,
  },
  {
    id: 5,
    name: "Stress Management",
    category: "Mental Health",
    subcategory: "Stress Relief",
    enrolled: false,
    progress: 0,
    icon: "🧠",
    startDate: "Nov 10",
    duration: "5 weeks",
    level: "Intermediate",
    totalSessions: 15,
    completedSessions: 0,
  },
  {
    id: 6,
    name: "Advanced Cardio",
    category: "Fitness",
    subcategory: "Cardio",
    enrolled: false,
    progress: 0,
    icon: "🏃",
    startDate: "Nov 20",
    duration: "6 weeks",
    level: "Advanced",
    totalSessions: 20,
    completedSessions: 0,
  },
]

const programCategories = ["All", "Mental Health", "Fitness", "Nutrition", "Sleep"]

export default function StudentDashboard() {
  const [programs] = useState(mockPrograms)
  const [selectedProgramCategory, setSelectedProgramCategory] = useState("All")

  const filteredPrograms =
    selectedProgramCategory === "All" ? programs : programs.filter((p) => p.category === selectedProgramCategory)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Health Score</CardTitle>
              <Heart className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              7.8<span className="text-lg text-muted-foreground">/10</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Good overall health</p>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "78%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent bg-gradient-to-br from-accent/5 to-transparent">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Programs Enrolled</CardTitle>
              <CheckCircle className="w-4 h-4 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              2<span className="text-lg text-muted-foreground">/3</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Active programs</p>
            <div className="mt-3 flex gap-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`h-1 flex-1 rounded-full ${i <= 2 ? "bg-accent" : "bg-muted"}`} />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary bg-gradient-to-br from-secondary/5 to-transparent">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Resources Accessed</CardTitle>
              <Activity className="w-4 h-4 text-secondary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-2">This month</p>
            <p className="text-xs text-secondary mt-2 font-medium">↑ 12% vs last month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-1 bg-gradient-to-br from-chart-1/5 to-transparent">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Streak Days</CardTitle>
              <Flame className="w-4 h-4 text-chart-1" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-2">Keep up the momentum!</p>
            <p className="text-xs text-chart-1 mt-2 font-medium">🔥 2 more days to next level</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-500/5 to-transparent">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Weekly Goal</CardTitle>
              <Target className="w-4 h-4 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              8/10<span className="text-lg text-muted-foreground"> sessions</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">80% completion</p>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: "80%" }} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="health" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted">
          <TabsTrigger value="health">Health Tracking</TabsTrigger>
          <TabsTrigger value="programs">My Programs</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="support">Support</TabsTrigger>
        </TabsList>

        <TabsContent value="health" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Health Metrics</CardTitle>
              <CardDescription>Monitor your mood, activity, and sleep patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={mockHealthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                  <YAxis domain={[0, 10]} stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--color-card)", border: `1px solid var(--color-border)` }}
                    labelStyle={{ color: "var(--color-foreground)" }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="mood"
                    stroke="var(--color-chart-1)"
                    fill="url(#colorMood)"
                    name="Mood"
                  />
                  <Line type="monotone" dataKey="activity" stroke="var(--color-chart-2)" name="Activity" />
                  <Line type="monotone" dataKey="sleep" stroke="var(--color-chart-3)" name="Sleep" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="programs" className="space-y-4">
          <div className="flex gap-2 flex-wrap mb-4">
            {programCategories.map((category) => (
              <Button
                key={category}
                variant={selectedProgramCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedProgramCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPrograms.map((program) => (
              <Card
                key={program.id}
                className={`hover:shadow-md transition-all ${program.enrolled ? "border-primary/30" : ""}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{program.icon}</span>
                      <div>
                        <CardTitle>{program.name}</CardTitle>
                        <CardDescription className="text-xs mt-1">{program.subcategory}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={program.enrolled ? "default" : "secondary"}>{program.level}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      <span>
                        {program.completedSessions}/{program.totalSessions} sessions
                      </span>
                    </div>
                  </div>
                  {program.enrolled && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span>Progress</span>
                        <span className="text-primary">{program.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                          style={{ width: `${program.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <Button className="w-full">{program.enrolled ? "Continue Learning" : "Enroll Now"}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resources">
          <StudentResourceBrowser />
        </TabsContent>

        <TabsContent value="support">
          <StudentChat />
        </TabsContent>
      </Tabs>
    </div>
  )
}
