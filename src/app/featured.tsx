
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Star, Handshake, Leaf, ShieldCheck, RefreshCcw, FileText, HelpCircle, ArrowRight } from "lucide-react"

const largeCards = [
  {
    icon: <Users className="w-8 h-8 text-muted-foreground" />,
    title: "About Us",
    description: "Learn more about our story and team",
    backgroundUrl: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(228 228 231 / 0.5)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e\")",
  },
  {
    icon: <Star className="w-8 h-8 text-muted-foreground" />,
    title: "Customer Stories",
    description: "See how we've helped our clients succeed",
    backgroundUrl: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(228 228 231 / 0.5)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e\")",
  },
]

const rightCards = [
  {
    icon: <Handshake className="w-6 h-6 text-muted-foreground" />,
    title: "Partnerships",
    description: "Collaborate with us for mutual success.",
  },
  {
    icon: <Leaf className="w-6 h-6 text-muted-foreground" />,
    title: "Blog",
    description: "Insights, tutorials, and announcements.",
  },
  {
    icon: <HelpCircle className="w-6 h-6 text-muted-foreground" />,
    title: "Help Center",
    description: "Find answers to your questions.",
  },
]

const bottomCards = [
  {
    icon: <FileText className="w-6 h-6 text-muted-foreground" />,
    title: "Terms of Service",
    description: "Understand how we operate.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-muted-foreground" />,
    title: "Privacy Policy",
    description: "How we protect your data.",
  },
  {
    icon: <RefreshCcw className="w-6 h-6 text-muted-foreground" />,
    title: "Refund Policy",
    description: "Details about refunds.",
  },
]

export default function Featured() {
  return (
    <section>
      <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8 rounded-xl bg-gray-50 dark:bg-black">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {largeCards.map((card, index) => (
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                <div 
                  className="absolute inset-0 opacity-50 dark:opacity-20" 
                  style={{ backgroundImage: card.backgroundUrl }}
                />
                <CardHeader className="h-full flex flex-col justify-between">
                  <div>{card.icon}</div>
                  <div>
                    <CardTitle>{card.title}</CardTitle>
                    <CardDescription>{card.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {bottomCards.map((card, index) => (
                <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="flex flex-col items-center justify-center text-center h-full">
                      {card.icon}
                      <div className="mt-2">
                          <CardTitle className="text-base">{card.title}</CardTitle>
                          <CardDescription>{card.description}</CardDescription>
                      </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {rightCards.map((card, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-col items-center justify-center text-center h-full">
                    {card.icon}
                    <div className="mt-2">
                        <CardTitle>{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                    </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
