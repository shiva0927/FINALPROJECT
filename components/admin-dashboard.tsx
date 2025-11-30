"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"
import AdminResourceManager from "./admin-resource-manager"
import AdminUsersManager from "./admin-users-manager"
import { TrendingUp, Users, BookOpen, Activity } from "lucide-react"

const mockStats = [
  { name: "Mental Health", value: 340, percentage: 28 },
  { name: "Fitness", value: 420, percentage: 35 },
  { name: "Nutrition", value: 229, percentage: 19 },
  { name: "Sleep", value: 192, percentage: 16 },
]

const mockUsageData = [
  { month: "Jan", users: 400, sessions: 240, resources: 120 },
  { month: "Feb", users: 500, sessions: 280, resources: 150 },
  { month: "Mar", users: 620, sessions: 350, resources: 180 },
  { month: "Apr", users: 750, sessions: 420, resources: 220 },
  { month: "May", users: 890, sessions: 520, resources: 280 },
  { month: "Jun", users: 1200, sessions: 680, resources: 350 },
]

const programCategories = ["Mental Health", "Fitness", "Nutrition", "Sleep", "General Wellness"]

const mockPrograms = [
  { id: 1, name: "Mindfulness Basics", category: "Mental Health", enrolled: 345, active: true },
  { id: 2, name: "Gym Training", category: "Fitness", enrolled: 289, active: true },
  { id: 3, name: "Nutrition Planning", category: "Nutrition", enrolled: 156, active: true },
  { id: 4, name: "Sleep Optimization", category: "Sleep", enrolled: 198, active: true },
  { id: 5, name: "Stress Management", category: "Mental Health", enrolled: 267, active: true },
  { id: 6, name: "Advanced Cardio", category: "Fitness", enrolled: 142, active: false },
]

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]

export default function AdminDashboard() {
  const [newProgram, setNewProgram] = useState({ name: "", category: "", description: "" })
  const [programs, setPrograms] = useState(mockPrograms)

  const handleAddProgram = () => {
    if (newProgram.name && newProgram.category) {
      const newProg = {
        id: programs.length + 1,
        name: newProgram.name,
        category: newProgram.category,
        enrolled: 0,
        active: true,
      }
      setPrograms([...programs, newProg])
      setNewProgram({ name: "", category: "", description: "" })
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="w-4 h-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: "75%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
              <Activity className="w-4 h-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">342</div>
            <p className="text-xs text-muted-foreground mt-1">Currently active</p>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-green-500" style={{ width: "68%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Resources</CardTitle>
              <BookOpen className="w-4 h-4 text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">89</div>
            <p className="text-xs text-muted-foreground mt-1">Published resources</p>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-orange-500" style={{ width: "82%" }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Programs</CardTitle>
              <TrendingUp className="w-4 h-4 text-purple-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">23</div>
            <p className="text-xs text-muted-foreground mt-1">Active wellness programs</p>
            <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-purple-500" style={{ width: "91%" }} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="w-full">
        <TabsList>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="resources">Manage Resources</TabsTrigger>
          <TabsTrigger value="users">Manage Users</TabsTrigger>
          <TabsTrigger value="programs">Programs</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Usage Trends</CardTitle>
                <CardDescription>Users, sessions, and resource access over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockUsageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="users" fill="#3b82f6" />
                    <Bar dataKey="sessions" fill="#10b981" />
                    <Bar dataKey="resources" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resource Distribution</CardTitle>
                <CardDescription>By wellness category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockStats}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name} (${percentage}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {mockStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="resources">
          <AdminResourceManager />
        </TabsContent>

        <TabsContent value="users">
          <AdminUsersManager />
        </TabsContent>

        <TabsContent value="programs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Wellness Programs</CardTitle>
              <CardDescription>Manage and view all active wellness programs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-3">Program Name</th>
                      <th className="text-left py-2 px-3">Category</th>
                      <th className="text-center py-2 px-3">Enrolled</th>
                      <th className="text-center py-2 px-3">Status</th>
                      <th className="text-right py-2 px-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {programs.map((program) => (
                      <tr key={program.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-3 font-medium">{program.name}</td>
                        <td className="py-3 px-3">
                          <Badge variant="outline">{program.category}</Badge>
                        </td>
                        <td className="py-3 px-3 text-center font-semibold">{program.enrolled}</td>
                        <td className="py-3 px-3 text-center">
                          <Badge variant={program.active ? "default" : "secondary"}>
                            {program.active ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add New Wellness Program</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Program name"
                  value={newProgram.name}
                  onChange={(e) => setNewProgram({ ...newProgram, name: e.target.value })}
                />
                <select
                  className="px-3 py-2 border border-input rounded-md bg-background text-foreground"
                  value={newProgram.category}
                  onChange={(e) => setNewProgram({ ...newProgram, category: e.target.value })}
                >
                  <option value="">Select Category</option>
                  {programCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                placeholder="Program description"
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                rows={4}
                value={newProgram.description}
                onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })}
              />
              <Button onClick={handleAddProgram} className="w-full">
                Add Program
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
