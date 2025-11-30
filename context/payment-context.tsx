"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export interface Subscription {
  id: string
  programId: number
  programName: string
  programPrice: number
  status: "active" | "canceled" | "pending"
  startDate: Date
  renewalDate: Date
  autoRenew: boolean
}

export interface Order {
  id: string
  programId: number
  programName: string
  amount: number
  status: "completed" | "pending" | "failed"
  paymentMethod: string
  cardLast4: string
  date: Date
  invoiceNumber: string
}

export interface PaymentContextType {
  orders: Order[]
  subscriptions: Subscription[]
  processPayment: (
    programId: number,
    programName: string,
    amount: number,
    paymentMethod: string,
    cardDetails: { name: string; cardNumber: string; expiry: string; cvv: string },
  ) => Promise<void>
  cancelSubscription: (subscriptionId: string) => void
  getOrderHistory: () => Order[]
  getActiveSubscriptions: () => Subscription[]
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined)

export function PaymentProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      programId: 1,
      programName: "Fitness Tracker Pro",
      amount: 9.99,
      status: "completed",
      paymentMethod: "Credit Card",
      cardLast4: "4242",
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      invoiceNumber: "INV-2025-001",
    },
  ])

  const [subscriptions, setSubscriptions] = useState<Subscription[]>([
    {
      id: "SUB-001",
      programId: 1,
      programName: "Fitness Tracker Pro",
      programPrice: 9.99,
      status: "active",
      startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      renewalDate: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000),
      autoRenew: true,
    },
  ])

  const processPayment = useCallback(
    async (
      programId: number,
      programName: string,
      amount: number,
      paymentMethod: string,
      cardDetails: { name: string; cardNumber: string; expiry: string; cvv: string },
    ) => {
      // Simulate payment processing delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simulate occasional failures for testing
      if (cardDetails.cardNumber.startsWith("4000")) {
        throw new Error("Payment declined. Please check your card details and try again.")
      }

      const orderId = `ORD-${String(orders.length + 1).padStart(3, "0")}`
      const invoiceNumber = `INV-${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, "0")}`

      const newOrder: Order = {
        id: orderId,
        programId,
        programName,
        amount,
        status: "completed",
        paymentMethod,
        cardLast4: cardDetails.cardNumber.slice(-4),
        date: new Date(),
        invoiceNumber,
      }

      const newSubscription: Subscription = {
        id: `SUB-${String(subscriptions.length + 1).padStart(3, "0")}`,
        programId,
        programName,
        programPrice: amount,
        status: "active",
        startDate: new Date(),
        renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        autoRenew: true,
      }

      setOrders((prev) => [newOrder, ...prev])
      setSubscriptions((prev) => [newSubscription, ...prev])
    },
    [orders.length, subscriptions.length],
  )

  const cancelSubscription = useCallback((subscriptionId: string) => {
    setSubscriptions((prev) => prev.map((sub) => (sub.id === subscriptionId ? { ...sub, status: "canceled" } : sub)))
  }, [])

  const getOrderHistory = useCallback(() => orders, [orders])

  const getActiveSubscriptions = useCallback(
    () => subscriptions.filter((sub) => sub.status === "active"),
    [subscriptions],
  )

  return (
    <PaymentContext.Provider
      value={{ orders, subscriptions, processPayment, cancelSubscription, getOrderHistory, getActiveSubscriptions }}
    >
      {children}
    </PaymentContext.Provider>
  )
}

export function usePayment() {
  const context = useContext(PaymentContext)
  if (context === undefined) {
    throw new Error("usePayment must be used within PaymentProvider")
  }
  return context
}
