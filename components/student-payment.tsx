"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useNotifications } from "@/context/notification-context"
import { CreditCard, Check, Users, HeartHandshake, BookOpen, Dumbbell } from "lucide-react"

const premiumPrograms = [
  {
    id: 1,
    name: "Fitness Tracker Pro",
    price: 9.99,
    icon: Dumbbell,
    category: "Fitness",
    features: ["Advanced analytics", "Personal trainer AI", "Custom meal plans", "Progress photos", "Workout history"],
    description: "Perfect for fitness enthusiasts",
    billingCycle: "monthly",
  },
  {
    id: 2,
    name: "Mental Wellness Elite",
    price: 14.99,
    icon: HeartHandshake,
    category: "Mental Health",
    features: ["Therapy sessions", "Meditation library", "Mood tracking AI", "Journaling tools", "Therapist matching"],
    description: "Comprehensive mental wellness",
    popular: true,
    billingCycle: "monthly",
  },
  {
    id: 3,
    name: "Complete Wellness Package",
    price: 24.99,
    icon: Users,
    category: "Complete",
    features: [
      "All features unlocked",
      "Priority support 24/7",
      "Community access",
      "Monthly coaching calls",
      "Exclusive content",
    ],
    description: "The ultimate wellness package",
    billingCycle: "monthly",
    savingsLabel: "Save 20%",
  },
  {
    id: 4,
    name: "Knowledge Hub",
    price: 6.99,
    icon: BookOpen,
    category: "Education",
    features: ["Unlimited resources", "Expert articles", "Video library", "Downloadable guides"],
    description: "Access all educational content",
    billingCycle: "monthly",
  },
]

const programCategories = ["All", "Fitness", "Mental Health", "Education", "Complete"]

export default function StudentPayment() {
  const [selectedProgram, setSelectedProgram] = useState<(typeof premiumPrograms)[0] | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [cardDetails, setCardDetails] = useState({ cardNumber: "", expiry: "", cvv: "", name: "" })
  const [paymentStep, setPaymentStep] = useState<"select" | "payment">("select")
  const { addNotification } = useNotifications()

  const filteredPrograms =
    selectedCategory === "All" ? premiumPrograms : premiumPrograms.filter((p) => p.category === selectedCategory)

  const handlePayment = () => {
    if (!selectedProgram || !cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
      addNotification("error", "Incomplete", "Please fill all payment details")
      return
    }

    addNotification("success", "Payment Successful", `Enrolled in ${selectedProgram.name}`)
    setCardDetails({ cardNumber: "", expiry: "", cvv: "", name: "" })
    setSelectedProgram(null)
    setPaymentStep("select")
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {programCategories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPrograms.map((program) => {
          const Icon = program.icon
          const isSelected = selectedProgram?.id === program.id
          return (
            <div key={program.id} className="relative">
              {program.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              {program.savingsLabel && (
                <div className="absolute -top-3 right-2 z-10">
                  <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {program.savingsLabel}
                  </span>
                </div>
              )}
              <Card
                className={`cursor-pointer transition-all h-full ${isSelected ? "border-primary border-2 shadow-lg" : "hover:shadow-md hover:border-primary/30"} ${program.popular ? "lg:scale-105" : ""}`}
                onClick={() => {
                  setSelectedProgram(program)
                  setPaymentStep("payment")
                }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2">
                      <Icon className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <CardTitle className="text-base">{program.name}</CardTitle>
                        <CardDescription className="text-xs mt-1">{program.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                  <div className="text-3xl font-bold mt-3">
                    ${program.price}
                    <span className="text-sm text-muted-foreground font-normal">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <Check className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={isSelected ? "default" : "outline"}>
                    {isSelected ? "Selected" : "Choose Plan"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          )
        })}
      </div>

      {selectedProgram && paymentStep === "payment" && (
        <Card className="border-primary/50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Payment Details</CardTitle>
                <CardDescription>Complete your subscription to {selectedProgram.name}</CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setPaymentStep("select")
                  setSelectedProgram(null)
                }}
              >
                Change Plan
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Cardholder Name</label>
              <Input
                placeholder="John Doe"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Card Number</label>
              <Input
                placeholder="1234 5678 9012 3456"
                value={cardDetails.cardNumber}
                onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Expiry (MM/YY)</label>
                <Input
                  placeholder="12/25"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">CVV</label>
                <Input
                  placeholder="123"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                />
              </div>
            </div>
            <Button onClick={handlePayment} className="w-full" size="lg">
              <CreditCard className="w-4 h-4 mr-2" />
              Subscribe Now - ${selectedProgram.price}/month
            </Button>
            <p className="text-xs text-muted-foreground text-center">Your payment is secure and encrypted with SSL</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
