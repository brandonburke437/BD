"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { QrCode, Camera, CheckCircle, XCircle } from "lucide-react"

interface QRScannerProps {
  onScan: (code: string) => void
  expectedCode?: string
  title?: string
  description?: string
}

export function QRScanner({
  onScan,
  expectedCode,
  title = "Scan QR Code",
  description = "Scan the QR code to verify delivery",
}: QRScannerProps) {
  const [manualCode, setManualCode] = useState("")
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = async () => {
    try {
      setError("")
      setScanning(true)

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, // Use back camera on mobile
      })

      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (err) {
      setError("Unable to access camera. Please check permissions or enter code manually.")
      setScanning(false)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setScanning(false)
  }

  const handleManualSubmit = () => {
    if (!manualCode.trim()) {
      setError("Please enter a verification code")
      return
    }

    if (expectedCode && manualCode.trim() !== expectedCode) {
      setError("Invalid verification code")
      return
    }

    setSuccess(true)
    setError("")
    onScan(manualCode.trim())
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  if (success) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-green-600 mb-2">Verification Successful!</h3>
          <p className="text-muted-foreground">The delivery has been verified and confirmed.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!scanning ? (
          <div className="space-y-4">
            <Button onClick={startCamera} className="w-full">
              <Camera className="h-4 w-4 mr-2" />
              Start Camera Scanner
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manualCode">Enter Code Manually</Label>
              <div className="flex gap-2">
                <Input
                  id="manualCode"
                  placeholder="Enter verification code"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleManualSubmit()}
                />
                <Button onClick={handleManualSubmit}>Verify</Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <div className="absolute inset-0 border-2 border-primary rounded-lg">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white rounded-lg"></div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-4">Position the QR code within the frame to scan</p>
              <Button variant="outline" onClick={stopCamera}>
                Stop Scanner
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
