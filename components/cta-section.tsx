"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-20 sm:py-32 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold">Ready to Transform Your Health?</h2>
          <p className="text-lg opacity-90">
            Join the HealthHub community today and start your wellness journey with comprehensive support and resources.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/signup">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="#features">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-primary-foreground hover:bg-primary-foreground/10"
            >
              Explore Features
            </Button>
          </Link>
        </div>

        <p className="text-sm opacity-75">No credit card required. Start free today.</p>
      </div>
    </section>
  )
}
