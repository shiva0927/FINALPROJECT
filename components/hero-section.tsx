"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Activity } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-transparent py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Your Health, Our Priority</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Student Health & Wellness Platform
              </h1>
              <p className="text-lg text-muted-foreground">
                Access mental health support, fitness programs, nutrition advice, and wellness resources all in one
                place. Take control of your health journey today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Students Supported</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Wellness Programs</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">24/7</p>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-primary/30 rounded-full mx-auto flex items-center justify-center">
                  <Activity className="w-10 h-10 text-primary" />
                </div>
                <p className="text-lg font-semibold text-foreground">Your Wellness Journey Starts Here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
