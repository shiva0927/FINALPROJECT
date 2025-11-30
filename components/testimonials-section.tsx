"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Computer Science Student",
      avatar: "SC",
      rating: 5,
      content: "HealthHub helped me manage my stress during exam season. The meditation guides are fantastic!",
    },
    {
      name: "Marcus Johnson",
      role: "Engineering Student",
      avatar: "MJ",
      rating: 5,
      content: "The fitness programs are well-structured and the 24/7 support team is incredibly helpful.",
    },
    {
      name: "Emma Rodriguez",
      role: "Pre-Med Student",
      avatar: "ER",
      rating: 5,
      content: "Comprehensive wellness platform with excellent nutrition guidance. Highly recommended!",
    },
    {
      name: "Alex Kumar",
      role: "Business Student",
      avatar: "AK",
      rating: 5,
      content: "The analytics dashboard helps me track my health progress. Love the premium programs too!",
    },
  ]

  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">What Students Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students improving their health with HealthHub
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-muted-foreground italic">{testimonial.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
