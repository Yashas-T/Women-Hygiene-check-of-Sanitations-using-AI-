"use client"

import { useState, useEffect } from "react"
import { format, parseISO, differenceInDays, addDays, subDays } from "date-fns"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

interface SymptomTrackerProps {
  symptoms: any[]
  periodDays: string[]
  compact?: boolean
}

export default function SymptomTracker({ symptoms, periodDays, compact = false }: SymptomTrackerProps) {
  const [selectedSymptom, setSelectedSymptom] = useState<string>("All")
  const [chartData, setChartData] = useState<any[]>([])
  const [symptomTypes, setSymptomTypes] = useState<string[]>([])

  useEffect(() => {
    // Extract unique symptom types
    const types = ["All", ...new Set(symptoms.map((s) => s.symptom))]
    setSymptomTypes(types)

    // Process data for chart
    const today = new Date()
    const startDate = subDays(today, 30) // Last 30 days

    const days = []
    let currentDate = startDate

    while (currentDate <= today) {
      const dateStr = format(currentDate, "MMM d")
      const isPeriod = periodDays.some((d) => differenceInDays(parseISO(d), currentDate) === 0)

      // Get symptoms for this day
      const daySymptoms = symptoms.filter((s) => differenceInDays(parseISO(s.date), currentDate) === 0)

      // Filter by selected symptom if not "All"
      const filteredSymptoms =
        selectedSymptom === "All" ? daySymptoms : daySymptoms.filter((s) => s.symptom === selectedSymptom)

      // Calculate average intensity if multiple symptoms of same type
      const symptomData: { [key: string]: number } = {}

      filteredSymptoms.forEach((s) => {
        if (!symptomData[s.symptom]) {
          symptomData[s.symptom] = s.intensity
        } else {
          // If multiple of same type, take the max
          symptomData[s.symptom] = Math.max(symptomData[s.symptom], s.intensity)
        }
      })

      days.push({
        date: dateStr,
        dateObj: currentDate,
        isPeriod,
        ...symptomData,
        // Add a count for the bar height in "All" view
        count: filteredSymptoms.length,
      })

      currentDate = addDays(currentDate, 1)
    }

    setChartData(days)
  }, [symptoms, periodDays, selectedSymptom])

  if (symptoms.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">No symptoms logged yet</p>
      </div>
    )
  }

  // Get all symptom types that have data
  const activeSymptomTypes =
    selectedSymptom === "All" ? [...new Set(symptoms.map((s) => s.symptom))] : [selectedSymptom]

  // Color mapping for symptoms
  const symptomColors: { [key: string]: string } = {
    Cramps: "hsl(var(--chart-1))",
    Headache: "hsl(var(--chart-2))",
    Bloating: "hsl(var(--chart-3))",
    Fatigue: "hsl(var(--chart-4))",
    "Mood Changes": "hsl(var(--chart-5))",
    "Breast Tenderness": "hsl(var(--chart-1))",
    Acne: "hsl(var(--chart-2))",
    Backache: "hsl(var(--chart-3))",
  }

  return (
    <div className="space-y-4">
      {!compact && (
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <Label htmlFor="symptom-filter">Filter by symptom</Label>
            <Select value={selectedSymptom} onValueChange={setSelectedSymptom}>
              <SelectTrigger id="symptom-filter" className="w-[200px]">
                <SelectValue placeholder="Select symptom" />
              </SelectTrigger>
              <SelectContent>
                {symptomTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeSymptomTypes.map((type) => (
              <Badge key={type} variant="outline" style={{ borderColor: symptomColors[type] || "currentColor" }}>
                {type}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className={compact ? "h-full" : "h-[300px]"}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" interval={compact ? 6 : 2} tickMargin={10} />
            <YAxis domain={[0, 5]} />
            <Tooltip formatter={(value, name) => [value, name]} labelFormatter={(label) => `Date: ${label}`} />
            {!compact && <Legend />}

            {selectedSymptom === "All" ? (
              <Bar dataKey="count" name="Symptom Count">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.isPeriod ? "hsl(var(--chart-1))" : "hsl(var(--chart-2))"} />
                ))}
              </Bar>
            ) : (
              <Bar
                dataKey={selectedSymptom}
                name={selectedSymptom}
                fill={symptomColors[selectedSymptom] || "hsl(var(--chart-1))"}
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.isPeriod ? "hsl(var(--chart-1))" : symptomColors[selectedSymptom] || "hsl(var(--chart-2))"
                    }
                    fillOpacity={entry.isPeriod ? 1 : 0.8}
                  />
                ))}
              </Bar>
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {!compact && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
          {activeSymptomTypes.slice(0, 3).map((type) => {
            const typeSymptoms = symptoms.filter((s) => s.symptom === type)
            const avgIntensity = typeSymptoms.reduce((sum, s) => sum + s.intensity, 0) / typeSymptoms.length

            return (
              <Card key={type}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">{type}</h3>
                    <Badge variant="outline">Avg: {avgIntensity.toFixed(1)}/5</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Logged {typeSymptoms.length} times</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

