import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Heart, Shield, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-pink-50 to-white dark:from-pink-950 dark:to-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Track Your Cycle, Understand Your Body
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl dark:text-gray-400">
                  A personalized health companion that helps you track, predict, and understand your menstrual cycle and
                  overall wellness.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/signup">
                  <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/features">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=550&width=550"
                width={550}
                height={550}
                alt="App Dashboard Preview"
                className="rounded-lg object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Key Features</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Everything you need to track and understand your menstrual health
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            <div className="grid gap-4 md:gap-8">
              <div className="flex items-start gap-4">
                <Calendar className="h-8 w-8 text-pink-600 dark:text-pink-500" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Period Tracking</h3>
                  <p className="text-muted-foreground">
                    Track your cycle with an intuitive calendar interface and get accurate predictions for your next
                    period.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Heart className="h-8 w-8 text-pink-600 dark:text-pink-500" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Health Insights</h3>
                  <p className="text-muted-foreground">
                    Receive personalized insights and recommendations based on your unique health patterns.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 md:gap-8">
              <div className="flex items-start gap-4">
                <Shield className="h-8 w-8 text-pink-600 dark:text-pink-500" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Privacy-Focused</h3>
                  <p className="text-muted-foreground">
                    Your health data is encrypted and never shared without your explicit permission.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="h-8 w-8 text-pink-600 dark:text-pink-500" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">Community Support</h3>
                  <p className="text-muted-foreground">
                    Connect with others, share experiences, and get advice from health experts.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <Link href="/features">
              <Button variant="outline" size="lg">
                View All Features
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What Our Users Say</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join thousands of women who have transformed their health journey
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col justify-between rounded-lg border bg-background p-6 shadow-sm">
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    "This app has completely changed how I understand my body. The predictions are accurate and the
                    insights are so helpful."
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <div className="rounded-full bg-muted h-10 w-10" />
                  <div>
                    <p className="text-sm font-medium">Sarah J.</p>
                    <p className="text-xs text-muted-foreground">User for 6 months</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ready to Take Control?</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join our community of women prioritizing their health and wellness
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/signup">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                  Sign Up Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

