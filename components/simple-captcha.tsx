"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface SimpleCaptchaProps {
  onVerify: (verified: boolean) => void
}

export default function SimpleCaptcha({ onVerify }: SimpleCaptchaProps) {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [isVerified, setIsVerified] = useState(false)

  useEffect(() => {
    generateCaptcha()
  }, [])

  const generateCaptcha = () => {
    setNum1(Math.floor(Math.random() * 10) + 1)
    setNum2(Math.floor(Math.random() * 10) + 1)
    setUserAnswer("")
    setIsVerified(false)
    onVerify(false)
  }

  const verifyCaptcha = () => {
    const correct = Number.parseInt(userAnswer) === num1 + num2
    setIsVerified(correct)
    onVerify(correct)
    if (!correct) {
      generateCaptcha()
    }
  }

  return (
    <div className="space-y-3 p-3 border border-border rounded-lg bg-muted/30">
      <p className="text-sm font-medium">Verify you are human</p>
      <div className="flex items-center gap-2">
        <span className="font-mono font-bold text-lg">
          {num1} + {num2} ={" "}
        </span>
        <Input
          type="number"
          placeholder="?"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          disabled={isVerified}
          className="w-20"
        />
      </div>
      {!isVerified ? (
        <Button size="sm" onClick={verifyCaptcha} className="w-full">
          Verify
        </Button>
      ) : (
        <div className="text-sm text-green-600 font-medium">✓ Verified</div>
      )}
    </div>
  )
}
