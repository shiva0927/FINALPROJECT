"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: "Create Your Account",
      description: "Sign up with your email and set up your student profile in seconds",
    },
    {
      number: 2,
      title: "Complete Wellness Quiz",
      description: "Tell us about your health goals and current wellness level",
    },
    {
      number: 3,
      title: "Get Personalized Resources",
      description: "Receive customized recommendations based on your unique needs",
    },
    {
      number: 4,
      title: "Start Your Journey",
      description: "Access programs, track progress, and achieve your wellness goals",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 sm:py-32 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple steps to get started on your wellness journey
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full">
                <CardContent className="pt-8">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">{step.number}</span>
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-8 -right-4 transform translate-x-full">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
