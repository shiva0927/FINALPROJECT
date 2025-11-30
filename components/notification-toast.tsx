"use client"
import { useNotifications } from "@/context/notification-context"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotificationToast() {
  const { notifications, removeNotification } = useNotifications()

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 rounded-lg border animate-in slide-in-from-right flex items-start justify-between ${
            notification.type === "success"
              ? "bg-green-50 border-green-200 text-green-900"
              : notification.type === "error"
                ? "bg-red-50 border-red-200 text-red-900"
                : notification.type === "warning"
                  ? "bg-yellow-50 border-yellow-200 text-yellow-900"
                  : "bg-blue-50 border-blue-200 text-blue-900"
          }`}
        >
          <div className="flex-1">
            <p className="font-medium text-sm">{notification.title}</p>
            <p className="text-xs opacity-90">{notification.message}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => removeNotification(notification.id)} className="h-6 w-6 p-0">
            <X className="w-4 h-4" />
          </Button>
        </div>
      ))}
    </div>
  )
}
