"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Plus, Package, AlertTriangle, Calendar } from "lucide-react"
import type { BloodType } from "@/lib/types"

export default function StockPage() {
  const [showAddStock, setShowAddStock] = useState(false)
  const [newStock, setNewStock] = useState({
    bloodType: "" as BloodType,
    quantity: "",
    expiryDate: "",
    batchNumber: "",
  })

  // Mock data - in a real app, this would come from your database
  const stockData = [
    {
      id: "1",
      bloodType: "A+" as BloodType,
      quantity: 25,
      expiryDate: "2025-02-15",
      batchNumber: "A001",
      status: "good",
    },
    {
      id: "2",
      bloodType: "A-" as BloodType,
      quantity: 12,
      expiryDate: "2025-01-28",
      batchNumber: "A002",
      status: "expiring",
    },
    {
      id: "3",
      bloodType: "B+" as BloodType,
      quantity: 18,
      expiryDate: "2025-03-10",
      batchNumber: "B001",
      status: "good",
    },
    {
      id: "4",
      bloodType: "B-" as BloodType,
      quantity: 8,
      expiryDate: "2025-02-05",
      batchNumber: "B002",
      status: "good",
    },
    {
      id: "5",
      bloodType: "AB+" as BloodType,
      quantity: 6,
      expiryDate: "2025-01-20",
      batchNumber: "AB001",
      status: "expiring",
    },
    {
      id: "6",
      bloodType: "AB-" as BloodType,
      quantity: 3,
      expiryDate: "2025-01-15",
      batchNumber: "AB002",
      status: "critical",
    },
    {
      id: "7",
      bloodType: "O+" as BloodType,
      quantity: 32,
      expiryDate: "2025-03-20",
      batchNumber: "O001",
      status: "good",
    },
    {
      id: "8",
      bloodType: "O-" as BloodType,
      quantity: 5,
      expiryDate: "2025-01-18",
      batchNumber: "O002",
      status: "critical",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800"
      case "expiring":
        return "bg-yellow-100 text-yellow-800"
      case "critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <Package className="h-4 w-4" />
      case "expiring":
        return <Calendar className="h-4 w-4" />
      case "critical":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const handleAddStock = () => {
    // In a real app, this would save to the database
    console.log("Adding stock:", newStock)
    setShowAddStock(false)
    setNewStock({ bloodType: "" as BloodType, quantity: "", expiryDate: "", batchNumber: "" })
  }

  const totalStock = stockData.reduce((sum, item) => sum + item.quantity, 0)
  const criticalItems = stockData.filter((item) => item.status === "critical").length
  const expiringItems = stockData.filter((item) => item.status === "expiring").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Blood Stock</h1>
            <p className="text-muted-foreground">Manage your blood inventory and track expiry dates</p>
          </div>
          <Dialog open={showAddStock} onOpenChange={setShowAddStock}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Stock
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Blood Stock</DialogTitle>
                <DialogDescription>Add new blood units to your inventory</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bloodType">Blood Type</Label>
                  <Select
                    value={newStock.bloodType}
                    onValueChange={(value) => setNewStock((prev) => ({ ...prev, bloodType: value as BloodType }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select blood type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="Number of units"
                    value={newStock.quantity}
                    onChange={(e) => setNewStock((prev) => ({ ...prev, quantity: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={newStock.expiryDate}
                    onChange={(e) => setNewStock((prev) => ({ ...prev, expiryDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="batchNumber">Batch Number</Label>
                  <Input
                    id="batchNumber"
                    placeholder="Batch identifier"
                    value={newStock.batchNumber}
                    onChange={(e) => setNewStock((prev) => ({ ...prev, batchNumber: e.target.value }))}
                  />
                </div>
                <Button onClick={handleAddStock} className="w-full">
                  Add to Inventory
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Units</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStock}</div>
              <p className="text-xs text-muted-foreground">Across all blood types</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
              <Calendar className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{expiringItems}</div>
              <p className="text-xs text-muted-foreground">Within 2 weeks</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Stock</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{criticalItems}</div>
              <p className="text-xs text-muted-foreground">Immediate attention needed</p>
            </CardContent>
          </Card>
        </div>

        {/* Stock Table */}
        <Card>
          <CardHeader>
            <CardTitle>Current Inventory</CardTitle>
            <CardDescription>All blood units currently in stock</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stockData.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-bold text-primary">{item.bloodType}</span>
                    </div>
                    <div>
                      <p className="font-medium">{item.quantity} units</p>
                      <p className="text-sm text-muted-foreground">Batch: {item.batchNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(item.status)}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1 capitalize">{item.status}</span>
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">Expires: {item.expiryDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
