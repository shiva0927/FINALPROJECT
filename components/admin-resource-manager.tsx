"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, Edit2 } from "lucide-react"

const mockResources = [
  { id: 1, name: "Meditation Guide", category: "Mental Health", type: "Article", views: 342 },
  { id: 2, name: "Yoga Basics", category: "Fitness", type: "Video", views: 521 },
  { id: 3, name: "Balanced Diet", category: "Nutrition", type: "Article", views: 289 },
  { id: 4, name: "Sleep Tips", category: "Sleep", type: "Podcast", views: 412 },
]

export default function AdminResourceManager() {
  const [resources] = useState(mockResources)
  const [newResource, setNewResource] = useState({ name: "", category: "", type: "" })

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Add New Resource</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              placeholder="Resource name"
              value={newResource.name}
              onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
            />
            <select
              className="px-3 py-2 border border-input rounded-md"
              value={newResource.category}
              onChange={(e) => setNewResource({ ...newResource, category: e.target.value })}
            >
              <option value="">Category</option>
              <option value="Mental Health">Mental Health</option>
              <option value="Fitness">Fitness</option>
              <option value="Nutrition">Nutrition</option>
              <option value="Sleep">Sleep</option>
            </select>
            <select
              className="px-3 py-2 border border-input rounded-md"
              value={newResource.type}
              onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
            >
              <option value="">Type</option>
              <option value="Article">Article</option>
              <option value="Video">Video</option>
              <option value="Podcast">Podcast</option>
              <option value="Guide">Guide</option>
            </select>
          </div>
          <Button>Add Resource</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Published Resources</CardTitle>
          <CardDescription>{resources.length} resources available</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((resource) => (
                <TableRow key={resource.id}>
                  <TableCell className="font-medium">{resource.name}</TableCell>
                  <TableCell>{resource.category}</TableCell>
                  <TableCell>{resource.type}</TableCell>
                  <TableCell>{resource.views}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
