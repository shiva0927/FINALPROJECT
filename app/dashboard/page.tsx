"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import AdminDashboard from "@/components/admin-dashboard"
import StudentDashboard from "@/components/student-dashboard"
import TopNavigation from "@/components/top-navigation"
import NotificationToast from "@/components/notification-toast"
import PaymentGateway from "@/components/payment-gateway"
import SubscriptionManager from "@/components/subscription-manager"
import OrderHistory from "@/components/order-history"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"overview" | "payments" | "subscriptions" | "orders">("overview")

  useEffect(() => {
    if (!user) {
      router.push("/")
    }
  }, [user, router])

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {user.role === "admin" ? (
          <AdminDashboard />
        ) : (
          <div className="space-y-6">
            <div className="flex gap-2 border-b overflow-x-auto pb-4">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors ${
                  activeTab === "overview"
                    ? "text-primary border-b-2 border-primary -mb-4 pb-4"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Dashboard Overview
              </button>
              <button
                onClick={() => setActiveTab("payments")}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors ${
                  activeTab === "payments"
                    ? "text-primary border-b-2 border-primary -mb-4 pb-4"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Premium Programs
              </button>
              <button
                onClick={() => setActiveTab("subscriptions")}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors ${
                  activeTab === "subscriptions"
                    ? "text-primary border-b-2 border-primary -mb-4 pb-4"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                My Subscriptions
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors ${
                  activeTab === "orders"
                    ? "text-primary border-b-2 border-primary -mb-4 pb-4"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Order History
              </button>
            </div>

            {activeTab === "overview" && <StudentDashboard />}
            {activeTab === "payments" && <PaymentGateway />}
            {activeTab === "subscriptions" && <SubscriptionManager />}
            {activeTab === "orders" && <OrderHistory />}
          </div>
        )}
      </main>
      <NotificationToast />
    </div>
  )
}
