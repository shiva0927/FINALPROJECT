"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Brain, Zap, MessageSquare, BarChart3, Lock } from "lucide-react"

export default function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "Mental Health Support",
      description: "Access counseling resources, meditation guides, and stress management tools tailored for students.",
    },
    {
      icon: Heart,
      title: "Fitness Programs",
      description:
        "Personalized fitness plans, workout tracking, and virtual training sessions from certified instructors.",
    },
    {
      icon: Zap,
      title: "Nutrition Guidance",
      description: "Get expert nutrition advice, meal planning, and dietary recommendations for optimal health.",
    },
    {
      icon: MessageSquare,
      title: "24/7 Chat Support",
      description: "Connect with wellness professionals anytime for immediate support and guidance.",
    },
    {
      icon: BarChart3,
      title: "Health Analytics",
      description: "Track your progress with detailed charts and insights into your wellness journey.",
    },
    {
      icon: Lock,
      title: "Privacy First",
      description: "Your health data is encrypted and secure. We prioritize your privacy and confidentiality.",
    },
  ]

  return (
    <section id="features" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Comprehensive Wellness Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to maintain and improve your health in one integrated platform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
