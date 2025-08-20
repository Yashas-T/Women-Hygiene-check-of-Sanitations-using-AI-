"use client"

import { useState, useEffect } from "react"
import { format, parseISO, differenceInDays, addDays, subDays } from "date-fns"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MoodTrackerProps {
  moodData: any[]
  periodDays: string[]
}

export default function MoodTracker({ moodData, periodDays }: MoodTrackerProps) {
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    // Process data for chart
    const today = new Date()
    const startDate = subDays(today, 30) // Last 30 days

    const days = []
    let currentDate = startDate

    while (currentDate <= today) {
      const dateStr = format(currentDate, "MMM d")
      const isPeriod = periodDays.some((d) => differenceInDays(parseISO(d), currentDate) === 0)

      // Get mood for this day
      const dayMood = moodData.find((m) => differenceInDays(parseISO(m.date), currentDate) === 0)

      days.push({
        date: dateStr,
        dateObj: currentDate,
        isPeriod,
        mood: dayMood ? dayMood.intensity : null,
      })

      currentDate = addDays(currentDate, 1)
    }

    setChartData(days)
  }, [moodData, periodDays])

  if (moodData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">No mood data logged yet</p>
      </div>
    )
  }

  // Calculate average mood during period vs. non-period days
  const periodMoods = chartData.filter((d) => d.isPeriod && d.mood !== null).map((d) => d.mood)

  const nonPeriodMoods = chartData.filter((d) => !d.isPeriod && d.mood !== null).map((d) => d.mood)

  const avgPeriodMood = periodMoods.length > 0 ? periodMoods.reduce((sum, val) => sum + val, 0) / periodMoods.length : 0

  const avgNonPeriodMood =
    nonPeriodMoods.length > 0 ? nonPeriodMoods.reduce((sum, val) => sum + val, 0) / nonPeriodMoods.length : 0

  // Map mood intensity to descriptive labels
  const getMoodLabel = (intensity: number) => {
    if (intensity <= 1) return "Very Low"
    if (intensity <= 2) return "Low"
    if (intensity <= 3) return "Neutral"
    if (intensity <= 4) return "Good"
    return "Excellent"
  }

  return (
    <div className="space-y-4">
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" interval={4} tickMargin={10} />
            <YAxis domain={[0, 5]} />
            <Tooltip
              formatter={(value) => [value ? getMoodLabel(Number(value)) : "Not logged", "Mood"]}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Legend />

            {/* Highlight period days with background */}
            {chartData
              .filter((d) => d.isPeriod)
              .map((entry, index) => (
                <ReferenceLine
                  key={`ref-${index}`}
                  x={entry.date}
                  stroke="hsl(var(--chart-1))"
                  strokeOpacity={0.3}
                  strokeWidth={8}
                />
              ))}

            <Line
              type="monotone"
              dataKey="mood"
              name="Mood"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              connectNulls={true}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />

            {/* Average mood reference lines */}
            {avgPeriodMood > 0 && (
              <ReferenceLine
                y={avgPeriodMood}
                stroke="hsl(var(--chart-1))"
                strokeDasharray="3 3"
                label={{ value: "Period Avg", position: "insideBottomRight" }}
              />
            )}

            {avgNonPeriodMood > 0 && (
              <ReferenceLine
                y={avgNonPeriodMood}
                stroke="hsl(var(--chart-2))"
                strokeDasharray="3 3"
                label={{ value: "Non-Period Avg", position: "insideTopRight" }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium">During Period</h3>
            <div className="flex items-center mt-2">
              <Badge variant="outline" className="border-pink-600 text-pink-600">
                {avgPeriodMood > 0 ? getMoodLabel(avgPeriodMood) : "No data"}
              </Badge>
              {avgPeriodMood > 0 && (
                <span className="ml-2 text-sm text-muted-foreground">Avg: {avgPeriodMood.toFixed(1)}/5</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium">Non-Period Days</h3>
            <div className="flex items-center mt-2">
              <Badge variant="outline">{avgNonPeriodMood > 0 ? getMoodLabel(avgNonPeriodMood) : "No data"}</Badge>
              {avgNonPeriodMood > 0 && (
                <span className="ml-2 text-sm text-muted-foreground">Avg: {avgNonPeriodMood.toFixed(1)}/5</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

