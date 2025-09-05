"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function QuickQuoteWidget() {
  const [propertyType, setPropertyType] = useState("")
  const [levels, setLevels] = useState("")
  const [glassArea, setGlassArea] = useState("")
  const [extras, setExtras] = useState<string[]>([])

  const handleEstimate = () => {
    // This would typically calculate an estimate or redirect to a quote form
    console.log("Generating estimate...", { propertyType, levels, glassArea, extras })
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl text-center">Quick Quote</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Property Type</label>
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger>
              <SelectValue placeholder="Select property type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="post-construction">Post-Construction</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Number of Levels</label>
          <Select value={levels} onValueChange={setLevels}>
            <SelectTrigger>
              <SelectValue placeholder="Select levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Level</SelectItem>
              <SelectItem value="2">2 Levels</SelectItem>
              <SelectItem value="3+">3+ Levels</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Glass Area</label>
          <Select value={glassArea} onValueChange={setGlassArea}>
            <SelectTrigger>
              <SelectValue placeholder="Select glass area" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Extras (Optional)</label>
          <div className="space-y-2 text-sm">
            {["Tracks", "Screens", "Mirrors", "Skylights"].map((extra) => (
              <label key={extra} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="rounded border-border"
                  checked={extras.includes(extra)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setExtras([...extras, extra])
                    } else {
                      setExtras(extras.filter((item) => item !== extra))
                    }
                  }}
                />
                <span>{extra}</span>
              </label>
            ))}
          </div>
        </div>

        <Button onClick={handleEstimate} className="w-full">
          Estimate in Seconds
        </Button>
      </CardContent>
    </Card>
  )
}
