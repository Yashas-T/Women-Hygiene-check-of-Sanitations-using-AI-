"use client"

import { useState, useEffect } from "react"
import { format, parseISO, differenceInDays, addDays } from "date-fns"
import { Line, Bar, BarChart, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface CycleChartProps {
  periodData: string[]
  predictions: any
  showCycleLengths?: boolean
}

export default function CycleChart({ periodData, predictions, showCycleLengths = false }: CycleChartProps) {
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!periodData || periodData.length === 0) {
      setChartData([])
      return
    }

    // Process data for chart
    if (showCycleLengths) {
      // Show cycle lengths over time
      if (predictions?.cycle_lengths) {
        const cycleLengthData = predictions.cycle_lengths.map((length: number, index: number) => ({
          cycle: `Cycle ${index + 1}`,
          length: length,
        }))
        setChartData(cycleLengthData)
      }
    } else {
      // Show period days and predictions
      const today = new Date()
      const startDate = addDays(today, -60) // Show last 60 days and next 30
      const endDate = addDays(today, 30)

      const days = []
      let currentDate = startDate

      while (currentDate <= endDate) {
        const dateStr = currentDate.toISOString()
        const isPeriod = periodData.some((d) => differenceInDays(parseISO(d), currentDate) === 0)

        const isPredictedPeriod = predictions?.predicted_period_days?.some(
          (d: string) => differenceInDays(parseISO(d), currentDate) === 0,
        )

        const isFertile = predictions?.fertile_days?.some(
          (d: string) => differenceInDays(parseISO(d), currentDate) === 0,
        )

        const isOvulation =
          predictions?.ovulation_day && differenceInDays(parseISO(predictions.ovulation_day), currentDate) === 0

        days.push({
          date: format(currentDate, "MMM d"),
          dateObj: currentDate,
          period: isPeriod ? 1 : 0,
          predictedPeriod: isPredictedPeriod ? 1 : 0,
          fertile: isFertile ? 1 : 0,
          ovulation: isOvulation ? 1 : 0,
        })

        currentDate = addDays(currentDate, 1)
      }

      setChartData(days)
    }
  }, [periodData, predictions, showCycleLengths])

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Not enough data to display chart</p>
      </div>
    )
  }

  if (showCycleLengths) {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cycle" />
          <YAxis label={{ value: "Days", angle: -90, position: "insideLeft" }} />
          <Tooltip />
          <Bar dataKey="length" fill="hsl(var(--chart-1))" name="Cycle Length (days)" />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ChartContainer
      config={{
        period: {
          label: "Period",
          color: "hsl(var(--chart-1))",
        },
        predictedPeriod: {
          label: "Predicted Period",
          color: "hsl(var(--chart-2))",
        },
        fertile: {
          label: "Fertile Window",
          color: "hsl(var(--chart-3))",
        },
        ovulation: {
          label: "Ovulation",
          color: "hsl(var(--chart-4))",
        },
      }}
      className="h-full"
    >
      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" interval={7} tickMargin={10} />
        <YAxis hide domain={[0, 1.2]} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          type="monotone"
          dataKey="period"
          stroke="var(--color-period)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
        <Line
          type="monotone"
          dataKey="predictedPeriod"
          stroke="var(--color-predictedPeriod)"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
          activeDot={{ r: 6 }}
        />
        <Line
          type="monotone"
          dataKey="fertile"
          stroke="var(--color-fertile)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
        <Line
          type="monotone"
          dataKey="ovulation"
          stroke="var(--color-ovulation)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ChartContainer>
  )
}

