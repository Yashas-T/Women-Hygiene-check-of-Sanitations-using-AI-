import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & CEO",
      bio: "OB-GYN with 15 years of experience, passionate about women's health technology.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Emily Chen",
      role: "CTO",
      bio: "Former Google engineer with expertise in AI and machine learning for healthcare applications.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Product",
      bio: "Product leader with experience at leading health tech companies, focused on user-centered design.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Dr. Aisha Patel",
      role: "Medical Director",
      bio: "Reproductive endocrinologist dedicated to improving women's health education and care.",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Mission</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Empowering women through technology to better understand and manage their health
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Our Story</h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  CycleSync was founded in 2022 by Dr. Sarah Johnson, who recognized a significant gap in women's health
                  technology. After years of clinical practice, she saw firsthand how many women struggled to understand
                  their menstrual cycles and overall reproductive health.
                </p>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  What began as a simple period tracking app has evolved into a comprehensive health platform that
                  combines cutting-edge technology with evidence-based medical knowledge. Our team of healthcare
                  professionals, engineers, and designers work together to create tools that make health tracking
                  intuitive, informative, and empowering.
                </p>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Today, CycleSync serves thousands of users worldwide, helping women take control of their health
                  journey through personalized insights, community support, and educational resources.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=500&width=500"
                width={500}
                height={500}
                alt="Founder working with team"
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Values</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The principles that guide everything we do
              </p>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Privacy First",
                description:
                  "We believe your health data belongs to you. We maintain the highest standards of data security and privacy.",
              },
              {
                title: "Evidence-Based",
                description: "All our features and content are grounded in scientific research and medical expertise.",
              },
              {
                title: "Inclusivity",
                description:
                  "We design our products to be accessible and relevant to women of all backgrounds and experiences.",
              },
              {
                title: "Empowerment",
                description: "We aim to educate and empower users to make informed decisions about their health.",
              },
              {
                title: "Continuous Improvement",
                description: "We constantly refine our technology based on user feedback and emerging research.",
              },
              {
                title: "Community",
                description:
                  "We foster a supportive community where women can share experiences and learn from each other.",
              },
            ].map((value, index) => (
              <div key={index} className="flex flex-col p-6 space-y-4 bg-background rounded-lg border shadow-sm">
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Team</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Meet the experts behind CycleSync
              </p>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-4">
                <div className="relative h-40 w-40 overflow-hidden rounded-full">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-pink-600 dark:text-pink-500 font-medium">{member.role}</p>
                  <p className="text-muted-foreground mt-2">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Join Our Journey</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Be part of our mission to transform women's health technology
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/signup">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800">
                  Sign Up Now
                </Button>
              </Link>
              <Link href="/careers">
                <Button size="lg" variant="outline">
                  Join Our Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

