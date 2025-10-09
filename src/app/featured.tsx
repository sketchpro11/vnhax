
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Star, Handshake, Leaf, ShieldCheck, RefreshCcw, FileText, HelpCircle, ArrowRight } from "lucide-react"

const largeCards = [
  {
    icon: <Users className="w-8 h-8 text-muted-foreground" />,
    title: "About Us",
    description: "Learn more about our story and team",
  },
  {
    icon: <Star className="w-8 h-8 text-muted-foreground" />,
    title: "Customer Stories",
    description: "See how we've helped our clients succeed",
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
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 bg-white dark:bg-zinc-900 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] hover:bg-[linear-gradient(to_right,#80808033_1px,transparent_1px),linear-gradient(to_bottom,#80808033_1px,transparent_1px)]">
                <CardHeader className="h-full flex flex-row items-center justify-between">
                  <div className="flex flex-col h-full justify-between">
                    {card.icon}
                    <div>
                        <CardTitle className="pt-2">{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                    </div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform -rotate-45 group-hover:rotate-0" />
                </CardHeader>
              </Card>
            ))}
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {bottomCards.map((card, index) => (
                <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                    <div>
                        <CardTitle className="text-base">{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                    </div>
                    {card.icon}
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {rightCards.map((card, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                    <div>
                        <CardTitle>{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                    </div>
                    {card.icon}
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
