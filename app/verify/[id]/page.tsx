"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { QRScanner } from "@/components/qr-scanner"
import { Heart, CheckCircle, Package, MapPin, Clock } from "lucide-react"
import type { BloodType } from "@/lib/types"

interface VerifyPageProps {
  params: {
    id: string
  }
}

export default function VerifyPage({ params }: VerifyPageProps) {
  const [delivery, setDelivery] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [verified, setVerified] = useState(false)
  const router = useRouter()

  // Mock data - in a real app, this would fetch from your database
  useEffect(() => {
    const fetchDelivery = async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setDelivery({
        id: params.id,
        bloodType: "O+" as BloodType,
        quantity: 3,
        status: "in_transit" as const,
        rider: {
          name: "John Doe",
          phone: "+1234567890",
          vehicle: "Motorcycle",
        },
        pickup: {
          hospital: "Central Blood Bank",
          address: "123 Medical Center Dr",
          time: "2025-01-10T10:45:00Z",
        },
        delivery: {
          hospital: "City General Hospital",
          address: "456 Emergency Ave",
          estimatedTime: "2025-01-10T11:30:00Z",
        },
        verificationCode: "ABC123",
        created_at: "2025-01-10T10:00:00Z",
      })
      setLoading(false)
    }

    fetchDelivery()
  }, [params.id])

  const handleVerification = async (code: string) => {
    // In a real app, this would:
    // 1. Verify the code against the database
    // 2. Update the delivery status to 'delivered'
    // 3. Update stock levels at both hospitals
    // 4. Create audit log entry
    // 5. Send notifications

    console.log("Verifying delivery with code:", code)

    // Simulate verification process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setVerified(true)

    // Redirect to success page after a delay
    setTimeout(() => {
      router.push(`/track/${params.id}`)
    }, 3000)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading delivery information...</p>
        </div>
      </div>
    )
  }

  if (!delivery) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Delivery Not Found</h2>
            <p className="text-muted-foreground">The delivery with ID "{params.id}" could not be found.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">BDMS Verification</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="space-y-6">
          {/* Delivery Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-primary">{delivery.bloodType}</span>
                  </div>
                  <div>
                    <CardTitle>Delivery Verification</CardTitle>
                    <CardDescription>
                      {delivery.quantity} unit{delivery.quantity > 1 ? "s" : ""} of {delivery.bloodType} blood
                    </CardDescription>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800">
                  <Clock className="h-4 w-4 mr-1" />
                  In Transit
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">FROM</h4>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">{delivery.pickup.hospital}</p>
                      <p className="text-sm text-muted-foreground">{delivery.pickup.address}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">TO</h4>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-medium">{delivery.delivery.hospital}</p>
                      <p className="text-sm text-muted-foreground">{delivery.delivery.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Rider:</span>
                  <span className="text-sm">
                    {delivery.rider.name} ({delivery.rider.vehicle})
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Verification Scanner */}
          {!verified ? (
            <>
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Please scan the QR code or enter the verification code provided by the rider to confirm delivery.
                </AlertDescription>
              </Alert>

              <QRScanner
                onScan={handleVerification}
                expectedCode={delivery.verificationCode}
                title="Verify Delivery"
                description="Scan the QR code shown by the rider or enter the verification code manually"
              />
            </>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-green-600 mb-2">Delivery Verified!</h2>
                <p className="text-muted-foreground mb-4">
                  The blood delivery has been successfully verified and confirmed.
                </p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Stock levels have been updated</p>
                  <p>• Delivery marked as complete</p>
                  <p>• Audit trail recorded</p>
                </div>
                <Button className="mt-6" onClick={() => router.push(`/track/${params.id}`)}>
                  View Delivery Details
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
