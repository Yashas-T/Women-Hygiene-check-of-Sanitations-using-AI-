import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Calendar, Award, Heart } from "lucide-react"

export default function CommunityPage() {
  const forumCategories = [
    {
      icon: <Calendar className="h-8 w-8 text-pink-600 dark:text-pink-500" />,
      title: "Cycle Tracking",
      description: "Discuss period tracking, symptoms, and cycle patterns",
      posts: 1243,
      members: 5678,
    },
    {
      icon: <Heart className="h-8 w-8 text-pink-600 dark:text-pink-500" />,
      title: "Health & Wellness",
      description: "Share tips for overall health, nutrition, and exercise",
      posts: 987,
      members: 4321,
    },
    {
      icon: <Users className="h-8 w-8 text-pink-600 dark:text-pink-500" />,
      title: "Support Circle",
      description: "A safe space for emotional support and shared experiences",
      posts: 2156,
      members: 7890,
    },
    {
      icon: <BookOpen className="h-8 w-8 text-pink-600 dark:text-pink-500" />,
      title: "Education & Resources",
      description: "Learn about women's health topics from experts and peers",
      posts: 765,
      members: 3456,
    },
  ]

  const upcomingEvents = [
    {
      title: "Ask Me Anything: Hormonal Health",
      date: "March 15, 2025",
      time: "7:00 PM EST",
      host: "Dr. Sarah Johnson",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      title: "Community Wellness Challenge",
      date: "April 1-30, 2025",
      time: "All Month",
      host: "CycleSync Team",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      title: "Nutrition Workshop: Eating for Your Cycle",
      date: "April 10, 2025",
      time: "6:30 PM EST",
      host: "Emily Chen, Nutritionist",
      image: "/placeholder.svg?height=100&width=100",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Our Community</h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Connect with others, share experiences, and learn from experts in a supportive environment dedicated
                  to women's health.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/signup">
                  <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                    Join Now
                  </Button>
                </Link>
                <Link href="/community/guidelines">
                  <Button size="lg" variant="outline">
                    Community Guidelines
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=500&width=500"
                width={500}
                height={500}
                alt="Community members"
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Forum Categories */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Discussion Forums</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore our community forums and join the conversation
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {forumCategories.map((category, index) => (
              <Link href="/community/forums" key={index}>
                <div className="flex flex-col p-6 space-y-4 bg-background rounded-lg border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-4">
                    {category.icon}
                    <div>
                      <h3 className="text-xl font-bold">{category.title}</h3>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{category.posts} posts</span>
                    <span>{category.members} members</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=500&width=500"
                width={500}
                height={500}
                alt="Health expert"
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Learn from Experts</h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our community features verified health professionals who provide accurate information and answer your
                  questions about women's health.
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-center">
                    <Award className="mr-2 h-5 w-5 text-pink-600 dark:text-pink-500" />
                    <span>OB-GYNs, reproductive endocrinologists, and women's health specialists</span>
                  </li>
                  <li className="flex items-center">
                    <Award className="mr-2 h-5 w-5 text-pink-600 dark:text-pink-500" />
                    <span>Nutritionists and fitness experts specializing in women's health</span>
                  </li>
                  <li className="flex items-center">
                    <Award className="mr-2 h-5 w-5 text-pink-600 dark:text-pink-500" />
                    <span>Mental health professionals focused on hormonal health</span>
                  </li>
                </ul>
              </div>
              <div>
                <Link href="/community/experts">
                  <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                    Meet Our Experts
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Upcoming Events</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join our live events and interactive sessions
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex flex-col p-6 space-y-4 bg-background rounded-lg border shadow-sm">
                <div className="flex items-center space-x-4">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    width={60}
                    height={60}
                    alt={event.title}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="text-lg font-bold">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">Hosted by {event.host}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">Date:</span> {event.date}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Time:</span> {event.time}
                  </p>
                </div>
                <Link href="/community/events">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <Link href="/community/events">
              <Button size="lg" variant="outline">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Join Our Community Today</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Connect with others on their health journey and access expert resources
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/signup">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                  Sign Up Now
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Log In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

