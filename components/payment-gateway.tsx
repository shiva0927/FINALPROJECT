"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useNotifications } from "@/context/notification-context"
import { usePayment } from "@/context/payment-context"
import { CreditCard, Check, Users, HeartHandshake, BookOpen, Dumbbell, AlertCircle, Loader } from "lucide-react"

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

export default function PaymentGateway() {
  const [selectedProgram, setSelectedProgram] = useState<(typeof premiumPrograms)[0] | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [paymentStep, setPaymentStep] = useState<"select" | "payment" | "success">("select")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState("")
  const [cardDetails, setCardDetails] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    paymentMethod: "credit-card",
  })

  const { addNotification } = useNotifications()
  const { processPayment } = usePayment()

  const filteredPrograms =
    selectedCategory === "All" ? premiumPrograms : premiumPrograms.filter((p) => p.category === selectedCategory)

  const handlePayment = async () => {
    setPaymentError("")

    if (!selectedProgram) {
      setPaymentError("Please select a program")
      return
    }

    if (!cardDetails.name.trim()) {
      setPaymentError("Please enter cardholder name")
      return
    }

    if (!cardDetails.cardNumber.replace(/\s/g, "")) {
      setPaymentError("Please enter card number")
      return
    }

    if (!cardDetails.expiry.match(/^\d{2}\/\d{2}$/)) {
      setPaymentError("Expiry must be MM/YY format")
      return
    }

    if (!cardDetails.cvv.match(/^\d{3,4}$/)) {
      setPaymentError("CVV must be 3-4 digits")
      return
    }

    setIsProcessing(true)

    try {
      await processPayment(
        selectedProgram.id,
        selectedProgram.name,
        selectedProgram.price,
        cardDetails.paymentMethod,
        cardDetails,
      )

      addNotification("success", "Payment Successful!", `You are now enrolled in ${selectedProgram.name}`)
      setPaymentStep("success")

      setTimeout(() => {
        setCardDetails({ name: "", cardNumber: "", expiry: "", cvv: "", paymentMethod: "credit-card" })
        setSelectedProgram(null)
        setPaymentStep("select")
      }, 3000)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Payment processing failed"
      setPaymentError(errorMessage)
      addNotification("error", "Payment Failed", errorMessage)
    } finally {
      setIsProcessing(false)
    }
  }

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\s/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim()
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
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

      {/* Programs Grid */}
      {paymentStep === "select" && (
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
      )}

      {/* Payment Form */}
      {selectedProgram && paymentStep === "payment" && (
        <Card className="border-primary/50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Secure Payment</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1">
                  <Check className="w-4 h-4 text-green-600" />
                  SSL Encrypted & PCI Compliant
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setPaymentStep("select")
                  setPaymentError("")
                }}
                disabled={isProcessing}
              >
                Change Plan
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Order Summary */}
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Program</span>
                <span className="font-medium">{selectedProgram.name}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Billing Cycle</span>
                <span className="font-medium">Monthly</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between items-center">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">${selectedProgram.price}</span>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                {["credit-card", "debit-card"].map((method) => (
                  <Button
                    key={method}
                    variant={cardDetails.paymentMethod === method ? "default" : "outline"}
                    onClick={() => setCardDetails({ ...cardDetails, paymentMethod: method })}
                    disabled={isProcessing}
                    className="justify-start"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    {method === "credit-card" ? "Credit Card" : "Debit Card"}
                  </Button>
                ))}
              </div>
            </div>

            {/* Error Message */}
            {paymentError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{paymentError}</p>
              </div>
            )}

            {/* Card Details */}
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Cardholder Name</label>
                <Input
                  placeholder="John Doe"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                  disabled={isProcessing}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Card Number</label>
                <Input
                  placeholder="4242 4242 4242 4242"
                  value={cardDetails.cardNumber}
                  onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: formatCardNumber(e.target.value) })}
                  disabled={isProcessing}
                  maxLength={19}
                />
                <p className="text-xs text-muted-foreground">
                  Test: 4242 4242 4242 4242 (success), 4000 0000 0000 0002 (fail)
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Expiry (MM/YY)</label>
                  <Input
                    placeholder="12/25"
                    value={cardDetails.expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, "")
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + "/" + value.slice(2, 4)
                      }
                      setCardDetails({ ...cardDetails, expiry: value })
                    }}
                    disabled={isProcessing}
                    maxLength={5}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">CVV</label>
                  <Input
                    placeholder="123"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, "") })}
                    disabled={isProcessing}
                    maxLength={4}
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button onClick={handlePayment} className="w-full" size="lg" disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Subscribe Now - ${selectedProgram.price}/month
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Your payment is secure and encrypted. You can cancel anytime.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Success Message */}
      {paymentStep === "success" && selectedProgram && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="flex justify-center">
              <div className="bg-green-100 p-3 rounded-full">
                <Check className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-green-900">Payment Successful!</h3>
              <p className="text-green-700 text-sm mt-1">You are now enrolled in {selectedProgram.name}</p>
            </div>
            <p className="text-xs text-muted-foreground">Redirecting in 3 seconds...</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
