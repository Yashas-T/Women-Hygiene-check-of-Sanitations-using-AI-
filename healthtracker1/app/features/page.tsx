import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Heart, Bell, MessageCircle, ShieldCheck, Sparkles, Brain, Activity } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: <Calendar className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Period Tracking",
      description:
        "Track your cycle with an intuitive calendar interface and get accurate predictions for your next period.",
      details: [
        "Accurate cycle predictions",
        "Customizable tracking options",
        "Historical data visualization",
        "Cycle length analysis",
      ],
    },
    {
      icon: <Heart className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Health Insights",
      description: "Receive personalized insights and recommendations based on your unique health patterns.",
      details: [
        "Symptom correlation analysis",
        "Personalized health tips",
        "Cycle phase recommendations",
        "Wellness score tracking",
      ],
    },
    {
      icon: <Bell className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Smart Reminders",
      description:
        "Never miss important health events with customizable reminders for medication, appointments, and more.",
      details: [
        "Period and ovulation alerts",
        "Medication reminders",
        "Doctor appointment tracking",
        "Customizable notification preferences",
      ],
    },
    {
      icon: <MessageCircle className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Community Support",
      description: "Connect with others, share experiences, and get advice from health experts.",
      details: [
        "Anonymous discussion forums",
        "Expert Q&A sessions",
        "Peer support groups",
        "Moderated content for safety",
      ],
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Privacy-Focused",
      description: "Your health data is encrypted and never shared without your explicit permission.",
      details: [
        "End-to-end encryption",
        "Granular privacy controls",
        "GDPR compliant",
        "Data export and deletion options",
      ],
    },
    {
      icon: <Sparkles className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Self-Care Tools",
      description:
        "Access a library of self-care resources including exercises, nutrition guides, and wellness activities.",
      details: [
        "Cycle-specific exercise recommendations",
        "Nutrition and hydration tracking",
        "Mood and stress management tools",
        "Guided meditation sessions",
      ],
    },
    {
      icon: <Brain className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "AI-Powered Predictions",
      description: "Our machine learning algorithms improve predictions over time based on your unique patterns.",
      details: [
        "Personalized cycle predictions",
        "Symptom pattern recognition",
        "Anomaly detection",
        "Continuous learning algorithms",
      ],
    },
    {
      icon: <Activity className="h-10 w-10 text-pink-600 dark:text-pink-500" />,
      title: "Health Resource Library",
      description: "Access a comprehensive library of articles, videos, and resources about women's health.",
      details: [
        "Expert-reviewed content",
        "Searchable health topics",
        "Video tutorials and guides",
        "Regular content updates",
      ],
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Comprehensive Features</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover all the tools and features designed to help you understand and manage your health
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col p-6 space-y-4 bg-background rounded-lg border shadow-sm">
                <div className="flex items-center space-x-4">
                  {feature.icon}
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground">{feature.description}</p>
                <ul className="space-y-2 pt-2">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="flex items-center text-sm">
                      <div className="mr-2 h-1.5 w-1.5 rounded-full bg-pink-600 dark:bg-pink-500" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Experience the App</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our intuitive interface makes tracking your health simple and insightful. See how our features work
                  together to provide a comprehensive health management experience.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/signup">
                  <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                    Try It Free
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" variant="outline">
                    Watch Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=600&width=600"
                width={600}
                height={600}
                alt="App Interface Preview"
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ready to Get Started?</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join thousands of women who have transformed their health journey with CycleSync
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/signup">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                  Sign Up Now
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

