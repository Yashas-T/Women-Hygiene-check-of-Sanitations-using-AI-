"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { format, subDays, isSameDay } from "date-fns"
import { CalendarIcon, LineChart, Activity, User, Settings } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import CycleChart from "@/components/cycle-chart"
import SymptomTracker from "@/components/symptom-tracker"
import MoodTracker from "@/components/mood-tracker"
import { getUserData, logPeriodDay, getPredictions, getSymptoms, logSymptom } from "@/lib/api"

export default function DashboardPage() {
  const router = useRouter()
  const [date, setDate] = useState<Date>(new Date())
  const [userData, setUserData] = useState<any>(null)
  const [periodDays, setPeriodDays] = useState<Date[]>([])
  const [predictions, setPredictions] = useState<any>(null)
  const [symptoms, setSymptoms] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [symptomIntensity, setSymptomIntensity] = useState(3)
  const [symptomNote, setSymptomNote] = useState("")
  const [selectedSymptom, setSelectedSymptom] = useState("")

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    // Fetch user data
    const fetchData = async () => {
      try {
        const data = await getUserData()
        setUserData(data)

        // Convert string dates to Date objects
        if (data.period_days) {
          setPeriodDays(data.period_days.map((day: string) => new Date(day)))
        }

        const predictionsData = await getPredictions()
        setPredictions(predictionsData)

        const symptomsData = await getSymptoms()
        setSymptoms(symptomsData)

        setLoading(false)
      } catch (error) {
        console.error("Error fetching data:", error)
        toast({
          title: "Error",
          description: "Failed to load your data. Please try again.",
          variant: "destructive",
        })
        setLoading(false)
      }
    }

    fetchData()
  }, [router])

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date)
    }
  }

  const handlePeriodToggle = async (date: Date) => {
    try {
      // Check if the date is already marked as a period day
      const isAlreadyMarked = periodDays.some((d) => isSameDay(d, date))

      // Call API to log or remove period day
      await logPeriodDay(date, !isAlreadyMarked)

      // Update local state
      if (isAlreadyMarked) {
        setPeriodDays(periodDays.filter((d) => !isSameDay(d, date)))
      } else {
        setPeriodDays([...periodDays, date])
      }

      toast({
        title: "Success",
        description: isAlreadyMarked ? "Period day removed" : "Period day logged",
      })
    } catch (error) {
      console.error("Error toggling period day:", error)
      toast({
        title: "Error",
        description: "Failed to update period data. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSymptomLog = async () => {
    if (!selectedSymptom) {
      toast({
        title: "Error",
        description: "Please select a symptom",
        variant: "destructive",
      })
      return
    }

    try {
      await logSymptom(selectedDate, selectedSymptom, symptomIntensity, symptomNote)

      // Update local state
      setSymptoms([
        ...symptoms,
        {
          date: selectedDate.toISOString(),
          symptom: selectedSymptom,
          intensity: symptomIntensity,
          notes: symptomNote,
        },
      ])

      // Reset form
      setSelectedSymptom("")
      setSymptomIntensity(3)
      setSymptomNote("")

      toast({
        title: "Success",
        description: "Symptom logged successfully",
      })
    } catch (error) {
      console.error("Error logging symptom:", error)
      toast({
        title: "Error",
        description: "Failed to log symptom. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Helper function to determine if a date is a period day
  const isPeriodDay = (date: Date) => {
    return periodDays.some((d) => isSameDay(d, date))
  }

  // Helper function to determine if a date is a predicted period day
  const isPredictedPeriodDay = (date: Date) => {
    if (!predictions || !predictions.predicted_period_days) return false
    return predictions.predicted_period_days.some((d: string) => isSameDay(new Date(d), date))
  }

  // Helper function to determine if a date is a fertile day
  const isFertileDay = (date: Date) => {
    if (!predictions || !predictions.fertile_days) return false
    return predictions.fertile_days.some((d: string) => isSameDay(new Date(d), date))
  }

  // Helper function to determine if a date is ovulation day
  const isOvulationDay = (date: Date) => {
    if (!predictions || !predictions.ovulation_day) return false
    return isSameDay(new Date(predictions.ovulation_day), date)
  }

  // Get symptoms for selected date
  const symptomsForSelectedDate = symptoms.filter((s) => isSameDay(new Date(s.date), selectedDate))

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-4">
          <div className="flex items-center space-x-2 mb-6">
            <div className="h-10 w-10 rounded-full bg-pink-600 dark:bg-pink-700"></div>
            <div>
              <h2 className="font-bold">{userData?.name || "User"}</h2>
              <p className="text-sm text-muted-foreground">Welcome back!</p>
            </div>
          </div>

          <nav className="space-y-2">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <div className="flex items-center">
                <Activity className="mr-2 h-4 w-4" />
                Dashboard
              </div>
            </Button>
            <Button variant="ghost" className="w-full justify-start" asChild>
              <div className="flex items-center">
                <CalendarIcon className="mr-2 h-4 w-4" />
                Calendar
              </div>
            </Button>
            <Button variant="ghost" className="w-full justify-start" asChild>
              <div className="flex items-center">
                <LineChart className="mr-2 h-4 w-4" />
                Reports
              </div>
            </Button>
            <Button variant="ghost" className="w-full justify-start" asChild>
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                Profile
              </div>
            </Button>
            <Button variant="ghost" className="w-full justify-start" asChild>
              <div className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </div>
            </Button>
          </nav>

          <Separator className="my-4" />

          <div className="space-y-4">
            <h3 className="text-sm font-medium">Cycle Statistics</h3>
            <div className="grid gap-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Average Cycle Length</span>
                <span className="text-sm font-medium">{predictions?.average_cycle_length || "--"} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Average Period Length</span>
                <span className="text-sm font-medium">{predictions?.average_period_length || "--"} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Next Period</span>
                <span className="text-sm font-medium">
                  {predictions?.next_period_start ? format(new Date(predictions.next_period_start), "MMM d") : "--"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <Tabs defaultValue="overview">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
              <TabsTrigger value="symptoms">Symptoms</TabsTrigger>
              <TabsTrigger value="analysis">Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Cycle Day</CardTitle>
                    <CardDescription>Current day in your cycle</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold">{predictions?.current_cycle_day || "--"}</div>
                    <p className="text-sm text-muted-foreground mt-2">{predictions?.cycle_phase || "Unknown phase"}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Next Period</CardTitle>
                    <CardDescription>Predicted start date</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {predictions?.next_period_start
                        ? format(new Date(predictions.next_period_start), "MMMM d, yyyy")
                        : "Not enough data"}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {predictions?.days_until_next_period
                        ? `${predictions.days_until_next_period} days from now`
                        : "Log more data for predictions"}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle>Fertility Window</CardTitle>
                    <CardDescription>Predicted fertile days</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {predictions?.fertile_window_start && predictions?.fertile_window_end
                        ? `${format(new Date(predictions.fertile_window_start), "MMM d")} - ${format(new Date(predictions.fertile_window_end), "MMM d")}`
                        : "Not enough data"}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {predictions?.ovulation_day
                        ? `Ovulation: ${format(new Date(predictions.ovulation_day), "MMMM d")}`
                        : "Log more data for predictions"}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Cycle Visualization</CardTitle>
                    <CardDescription>Your cycle pattern over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <CycleChart periodData={periodDays.map((d) => d.toISOString())} predictions={predictions} />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-4 md:grid-cols-2 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Symptoms</CardTitle>
                    <CardDescription>Symptoms logged in the last 30 days</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {symptoms.length > 0 ? (
                      <div className="space-y-4">
                        {symptoms
                          .filter((s) => new Date(s.date) >= subDays(new Date(), 30))
                          .slice(0, 5)
                          .map((symptom, i) => (
                            <div key={i} className="flex justify-between items-center">
                              <div>
                                <p className="font-medium">{symptom.symptom}</p>
                                <p className="text-sm text-muted-foreground">
                                  {format(new Date(symptom.date), "MMM d, yyyy")}
                                </p>
                              </div>
                              <Badge variant={symptom.intensity > 3 ? "destructive" : "outline"}>
                                {symptom.intensity}/5
                              </Badge>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No symptoms logged yet</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Mood Patterns</CardTitle>
                    <CardDescription>Your mood throughout your cycle</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MoodTracker
                      moodData={symptoms.filter((s) => s.symptom === "Mood Changes")}
                      periodDays={periodDays.map((d) => d.toISOString())}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="calendar">
              <Card>
                <CardHeader>
                  <CardTitle>Cycle Calendar</CardTitle>
                  <CardDescription>Track and view your cycle</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/2">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleDateSelect}
                        className="rounded-md border"
                        modifiers={{
                          period: periodDays,
                          predicted: predictions?.predicted_period_days?.map((d: string) => new Date(d)) || [],
                          fertile: predictions?.fertile_days?.map((d: string) => new Date(d)) || [],
                          ovulation: predictions?.ovulation_day ? [new Date(predictions.ovulation_day)] : [],
                        }}
                        modifiersClassNames={{
                          period: "bg-pink-600 text-white hover:bg-pink-700",
                          predicted: "bg-pink-200 text-pink-800 hover:bg-pink-300",
                          fertile: "bg-blue-200 text-blue-800 hover:bg-blue-300",
                          ovulation: "bg-green-200 text-green-800 hover:bg-green-300",
                        }}
                      />

                      <div className="mt-4 flex flex-wrap gap-2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-pink-600 mr-1"></div>
                          <span className="text-xs">Period</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-pink-200 mr-1"></div>
                          <span className="text-xs">Predicted Period</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-blue-200 mr-1"></div>
                          <span className="text-xs">Fertile Window</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-green-200 mr-1"></div>
                          <span className="text-xs">Ovulation</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:w-1/2">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg font-medium mb-2">{format(selectedDate, "MMMM d, yyyy")}</h3>

                          <div className="flex items-center space-x-2 mb-4">
                            <Switch
                              id="period-day"
                              checked={isPeriodDay(selectedDate)}
                              onCheckedChange={() => handlePeriodToggle(selectedDate)}
                            />
                            <Label htmlFor="period-day">Mark as period day</Label>
                          </div>

                          <div className="space-y-1 text-sm">
                            {isPeriodDay(selectedDate) && <Badge className="bg-pink-600">Period Day</Badge>}
                            {isPredictedPeriodDay(selectedDate) && (
                              <Badge variant="outline" className="text-pink-600 border-pink-600">
                                Predicted Period
                              </Badge>
                            )}
                            {isFertileDay(selectedDate) && (
                              <Badge variant="outline" className="text-blue-600 border-blue-600">
                                Fertile Day
                              </Badge>
                            )}
                            {isOvulationDay(selectedDate) && (
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                Ovulation Day
                              </Badge>
                            )}
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h3 className="text-lg font-medium mb-2">Log Symptoms</h3>
                          <div className="space-y-3">
                            <div className="space-y-1">
                              <Label htmlFor="symptom">Symptom</Label>
                              <Select value={selectedSymptom} onValueChange={setSelectedSymptom}>
                                <SelectTrigger id="symptom">
                                  <SelectValue placeholder="Select symptom" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Cramps">Cramps</SelectItem>
                                  <SelectItem value="Headache">Headache</SelectItem>
                                  <SelectItem value="Bloating">Bloating</SelectItem>
                                  <SelectItem value="Fatigue">Fatigue</SelectItem>
                                  <SelectItem value="Mood Changes">Mood Changes</SelectItem>
                                  <SelectItem value="Breast Tenderness">Breast Tenderness</SelectItem>
                                  <SelectItem value="Acne">Acne</SelectItem>
                                  <SelectItem value="Backache">Backache</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-1">
                              <div className="flex justify-between">
                                <Label htmlFor="intensity">Intensity</Label>
                                <span className="text-sm text-muted-foreground">{symptomIntensity}/5</span>
                              </div>
                              <Slider
                                id="intensity"
                                min={1}
                                max={5}
                                step={1}
                                value={[symptomIntensity]}
                                onValueChange={(value) => setSymptomIntensity(value[0])}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="notes">Notes</Label>
                              <Textarea
                                id="notes"
                                placeholder="Add any additional details..."
                                value={symptomNote}
                                onChange={(e) => setSymptomNote(e.target.value)}
                              />
                            </div>

                            <Button
                              onClick={handleSymptomLog}
                              className="w-full bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800"
                            >
                              Log Symptom
                            </Button>
                          </div>
                        </div>

                        {symptomsForSelectedDate.length > 0 && (
                          <>
                            <Separator />
                            <div>
                              <h3 className="text-lg font-medium mb-2">Symptoms for this day</h3>
                              <div className="space-y-2">
                                {symptomsForSelectedDate.map((symptom, i) => (
                                  <div key={i} className="p-3 border rounded-md">
                                    <div className="flex justify-between">
                                      <span className="font-medium">{symptom.symptom}</span>
                                      <Badge variant={symptom.intensity > 3 ? "destructive" : "outline"}>
                                        {symptom.intensity}/5
                                      </Badge>
                                    </div>
                                    {symptom.notes && (
                                      <p className="text-sm text-muted-foreground mt-1">{symptom.notes}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="symptoms">
              <Card>
                <CardHeader>
                  <CardTitle>Symptom Tracker</CardTitle>
                  <CardDescription>Track and analyze your symptoms</CardDescription>
                </CardHeader>
                <CardContent>
                  <SymptomTracker symptoms={symptoms} periodDays={periodDays.map((d) => d.toISOString())} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analysis">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Cycle Length Analysis</CardTitle>
                    <CardDescription>Your cycle length over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      {predictions?.cycle_lengths ? (
                        <CycleChart
                          periodData={periodDays.map((d) => d.toISOString())}
                          predictions={predictions}
                          showCycleLengths={true}
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <p className="text-muted-foreground">Not enough data for analysis</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Symptom Patterns</CardTitle>
                    <CardDescription>Symptoms throughout your cycle</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      {symptoms.length > 0 ? (
                        <SymptomTracker
                          symptoms={symptoms}
                          periodDays={periodDays.map((d) => d.toISOString())}
                          compact={true}
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <p className="text-muted-foreground">No symptoms logged yet</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-4">
                <CardHeader>
                  <CardTitle>Predictive Insights</CardTitle>
                  <CardDescription>AI-powered analysis of your cycle data</CardDescription>
                </CardHeader>
                <CardContent>
                  {predictions ? (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium">Cycle Regularity</h3>
                        <p className="text-sm text-muted-foreground">
                          {predictions.cycle_regularity || "Not enough data to determine cycle regularity"}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-medium">Symptom Patterns</h3>
                        <p className="text-sm text-muted-foreground">
                          {predictions.symptom_patterns || "Log more symptoms to see patterns"}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-medium">Recommendations</h3>
                        <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                          {predictions.recommendations ? (
                            predictions.recommendations.map((rec: string, i: number) => <li key={i}>{rec}</li>)
                          ) : (
                            <li>Continue logging your cycle data for personalized recommendations</li>
                          )}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Not enough data for predictive analysis</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

