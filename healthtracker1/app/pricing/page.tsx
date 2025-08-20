import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      description: "Basic tracking for individuals",
      price: "$0",
      duration: "forever",
      features: [
        "Basic period tracking",
        "Calendar view",
        "Limited symptom logging",
        "Basic predictions",
        "Community access (read-only)",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Premium",
      description: "Advanced features for comprehensive health tracking",
      price: "$7.99",
      duration: "per month",
      features: [
        "Advanced period tracking",
        "Unlimited symptom logging",
        "Detailed health insights",
        "AI-powered predictions",
        "Full community access",
        "Personalized recommendations",
        "Priority support",
        "Ad-free experience",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Family",
      description: "Track multiple profiles under one account",
      price: "$12.99",
      duration: "per month",
      features: [
        "All Premium features",
        "Up to 5 user profiles",
        "Family dashboard",
        "Shared calendar",
        "Health history export",
        "Premium support",
        "Early access to new features",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Simple, Transparent Pricing</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Choose the plan that fits your needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`flex flex-col ${plan.popular ? "border-pink-600 dark:border-pink-500 shadow-lg" : ""}`}
              >
                {plan.popular && (
                  <div className="py-1 px-4 bg-pink-600 dark:bg-pink-700 text-white text-sm font-medium text-center rounded-t-lg">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-1">/{plan.duration}</span>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-pink-600 dark:text-pink-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/signup" className="w-full">
                    <Button
                      className={`w-full ${plan.popular ? "bg-pink-600 hover:bg-pink-700 dark:bg-pink-700 dark:hover:bg-pink-800" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-pink-50 dark:bg-pink-950/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Frequently Asked Questions</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Everything you need to know about our pricing and plans
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6">
            {[
              {
                question: "Can I switch between plans?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. Changes will be applied at the start of your next billing cycle.",
              },
              {
                question: "Is there a free trial for Premium plans?",
                answer:
                  "Yes, both Premium and Family plans come with a 14-day free trial. You won't be charged until the trial period ends, and you can cancel anytime.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept all major credit cards, PayPal, and Apple Pay. All payments are processed securely through our payment providers.",
              },
              {
                question: "Can I cancel my subscription anytime?",
                answer:
                  "Absolutely. You can cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing period.",
              },
              {
                question: "Is my data secure if I use the free plan?",
                answer:
                  "Yes, we maintain the same high security standards across all plans. Your privacy and data security are our top priorities regardless of which plan you choose.",
              },
              {
                question: "Do you offer discounts for annual subscriptions?",
                answer: "Yes, we offer a 20% discount when you choose annual billing for any of our paid plans.",
              },
            ].map((faq, index) => (
              <div key={index} className="rounded-lg border bg-background p-6">
                <h3 className="text-lg font-bold">{faq.question}</h3>
                <p className="mt-2 text-muted-foreground">{faq.answer}</p>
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
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

