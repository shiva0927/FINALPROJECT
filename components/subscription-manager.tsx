"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { usePayment } from "@/context/payment-context"
import { useNotifications } from "@/context/notification-context"
import { Calendar, CreditCard, X, CheckCircle, AlertCircle } from "lucide-react"

export default function SubscriptionManager() {
  const { subscriptions, getActiveSubscriptions, cancelSubscription } = usePayment()
  const { addNotification } = useNotifications()
  const activeSubscriptions = getActiveSubscriptions()

  const handleCancelSubscription = (subscriptionId: string, programName: string) => {
    cancelSubscription(subscriptionId)
    addNotification("info", "Subscription Canceled", `${programName} has been canceled`)
  }

  if (subscriptions.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground">No subscriptions yet. Browse premium programs to get started.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">My Subscriptions</h3>
          <p className="text-sm text-muted-foreground">{activeSubscriptions.length} active subscription(s)</p>
        </div>
      </div>

      <div className="grid gap-4">
        {subscriptions.map((subscription) => (
          <Card key={subscription.id} className={subscription.status === "canceled" ? "opacity-60" : ""}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{subscription.programName}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    {subscription.status === "active" ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-green-600">Active</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-red-600" />
                        <span className="text-red-600">Canceled</span>
                      </>
                    )}
                  </CardDescription>
                </div>
                <span className="text-2xl font-bold text-primary">${subscription.programPrice}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Start Date</p>
                  <p className="font-medium">{subscription.startDate.toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Renewal Date</p>
                  <p className="font-medium flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {subscription.renewalDate.toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="bg-muted p-3 rounded-lg flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{subscription.autoRenew ? "Auto-renewal enabled" : "One-time purchase"}</span>
              </div>

              {subscription.status === "active" && (
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full"
                  onClick={() => handleCancelSubscription(subscription.id, subscription.programName)}
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel Subscription
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
