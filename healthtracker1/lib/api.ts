// Mock data for demonstration purposes
// In a real application, these functions would make API calls to your backend

import { addDays, subDays } from "date-fns"

// Sample user data
const mockUserData = {
  id: "user123",
  name: "Jane Doe",
  email: "jane@example.com",
  period_days: [
    subDays(new Date(), 25).toISOString(),
    subDays(new Date(), 24).toISOString(),
    subDays(new Date(), 23).toISOString(),
    subDays(new Date(), 22).toISOString(),
    subDays(new Date(), 21).toISOString(),
    subDays(new Date(), 53).toISOString(),
    subDays(new Date(), 52).toISOString(),
    subDays(new Date(), 51).toISOString(),
    subDays(new Date(), 50).toISOString(),
    subDays(new Date(), 49).toISOString(),
    subDays(new Date(), 81).toISOString(),
    subDays(new Date(), 80).toISOString(),
    subDays(new Date(), 79).toISOString(),
    subDays(new Date(), 78).toISOString(),
  ],
}

// Sample predictions data
const mockPredictions = {
  average_cycle_length: 28,
  average_period_length: 5,
  current_cycle_day: 25,
  cycle_phase: "Luteal Phase",
  next_period_start: addDays(new Date(), 3).toISOString(),
  days_until_next_period: 3,
  predicted_period_days: [
    addDays(new Date(), 3).toISOString(),
    addDays(new Date(), 4).toISOString(),
    addDays(new Date(), 5).toISOString(),
    addDays(new Date(), 6).toISOString(),
    addDays(new Date(), 7).toISOString(),
  ],
  fertile_window_start: subDays(new Date(), 10).toISOString(),
  fertile_window_end: subDays(new Date(), 5).toISOString(),
  fertile_days: [
    subDays(new Date(), 10).toISOString(),
    subDays(new Date(), 9).toISOString(),
    subDays(new Date(), 8).toISOString(),
    subDays(new Date(), 7).toISOString(),
    subDays(new Date(), 6).toISOString(),
    subDays(new Date(), 5).toISOString(),
  ],
  ovulation_day: subDays(new Date(), 7).toISOString(),
  cycle_lengths: [29, 28, 30, 27, 28, 29],
  cycle_regularity: "Your cycle is relatively regular with an average length of 28 days.",
  symptom_patterns: "You tend to experience headaches and fatigue 2-3 days before your period starts.",
  recommendations: [
    "Consider taking magnesium supplements to help with your pre-menstrual headaches.",
    "Your cycle data suggests you might benefit from more rest during the last days of your luteal phase.",
    "Based on your symptom patterns, try reducing caffeine intake during the week before your period.",
  ],
}

// Sample symptoms data
const mockSymptoms = [
  {
    date: subDays(new Date(), 25).toISOString(),
    symptom: "Cramps",
    intensity: 4,
    notes: "Quite painful in the morning",
  },
  {
    date: subDays(new Date(), 24).toISOString(),
    symptom: "Cramps",
    intensity: 3,
    notes: "Less intense than yesterday",
  },
  {
    date: subDays(new Date(), 24).toISOString(),
    symptom: "Headache",
    intensity: 2,
    notes: "Mild headache in the afternoon",
  },
  {
    date: subDays(new Date(), 23).toISOString(),
    symptom: "Fatigue",
    intensity: 4,
    notes: "Very tired all day",
  },
  {
    date: subDays(new Date(), 22).toISOString(),
    symptom: "Bloating",
    intensity: 3,
    notes: "",
  },
  {
    date: subDays(new Date(), 21).toISOString(),
    symptom: "Mood Changes",
    intensity: 2,
    notes: "Feeling a bit down",
  },
  {
    date: subDays(new Date(), 10).toISOString(),
    symptom: "Breast Tenderness",
    intensity: 3,
    notes: "",
  },
  {
    date: subDays(new Date(), 8).toISOString(),
    symptom: "Mood Changes",
    intensity: 4,
    notes: "Feeling irritable",
  },
  {
    date: subDays(new Date(), 7).toISOString(),
    symptom: "Acne",
    intensity: 2,
    notes: "Few pimples on chin",
  },
  {
    date: subDays(new Date(), 5).toISOString(),
    symptom: "Headache",
    intensity: 3,
    notes: "Tension headache",
  },
  {
    date: subDays(new Date(), 3).toISOString(),
    symptom: "Fatigue",
    intensity: 3,
    notes: "Low energy in the afternoon",
  },
  {
    date: subDays(new Date(), 2).toISOString(),
    symptom: "Mood Changes",
    intensity: 5,
    notes: "Feeling great today",
  },
  {
    date: subDays(new Date(), 1).toISOString(),
    symptom: "Backache",
    intensity: 2,
    notes: "Mild lower back pain",
  },
]

// Local storage for period days and symptoms
let periodDays = [...mockUserData.period_days]
const symptoms = [...mockSymptoms]

// API functions
export async function getUserData() {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { ...mockUserData, period_days: periodDays }
}

export async function logPeriodDay(date: Date, isActive: boolean) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const dateStr = date.toISOString()

  if (isActive) {
    // Add period day if not already present
    if (!periodDays.includes(dateStr)) {
      periodDays.push(dateStr)
    }
  } else {
    // Remove period day
    periodDays = periodDays.filter((d) => d !== dateStr)
  }

  return { success: true }
}

export async function getPredictions() {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 700))
  return mockPredictions
}

export async function getSymptoms() {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 600))
  return symptoms
}

export async function logSymptom(date: Date, symptom: string, intensity: number, notes: string) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const newSymptom = {
    date: date.toISOString(),
    symptom,
    intensity,
    notes,
  }

  symptoms.push(newSymptom)

  return { success: true, symptom: newSymptom }
}

// Authentication functions
export async function login(email: string, password: string) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // For demo purposes, accept any credentials
  if (email && password) {
    // Generate a mock JWT token
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkphbmUgRG9lIiwiZW1haWwiOiJqYW5lQGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"

    // Store token in localStorage
    localStorage.setItem("token", token)
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: "user123",
        name: "Jane Doe",
        email,
      }),
    )

    return { success: true, token }
  }

  throw new Error("Invalid credentials")
}

export async function signup(name: string, email: string, password: string) {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // For demo purposes, accept any valid input
  if (name && email && password) {
    // Generate a mock JWT token
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkphbmUgRG9lIiwiZW1haWwiOiJqYW5lQGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"

    // Store token in localStorage
    localStorage.setItem("token", token)
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: "user123",
        name,
        email,
      }),
    )

    return { success: true, token }
  }

  throw new Error("Invalid input")
}

export async function logout() {
  // Remove token from localStorage
  localStorage.removeItem("token")
  localStorage.removeItem("user")

  return { success: true }
}

