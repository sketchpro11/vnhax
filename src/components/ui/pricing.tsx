
"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Sparkles as SparklesComp } from "@/components/ui/sparkles";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

const plans = [
  {
    name: "Starter",
    description:
      "Great for small businesses and startups looking to get started with AI",
    price: 12,
    yearlyPrice: 99,
    buttonText: "Get started",
    buttonVariant: "outline" as const,
    includes: [
      "Free includes:",
      "Unlimted Cards",
      "Custom background & stickers",
      "2-factor authentication",
      "Free includes:",
      "Unlimted Cards",
      "Custom background & stickers",
      "2-factor authentication",
    ],
  },
  {
    name: "Business",
    description:
      "Best value for growing businesses that need more advanced features",
    price: 48,
    yearlyPrice: 399,
    buttonText: "Get started",
    buttonVariant: "default" as const,
    popular: true,
    includes: [
      "Everything in Starter, plus:",
      "Advanced checklists",
      "Custom fields",
      "Servedless functions",
      "Everything in Starter, plus:",
      "Advanced checklists",
      "Custom fields",
      "Servedless functions",
    ],
  },
  {
    name: "Enterprise",
    description:
      "Advanced plan with enhanced security and unlimited access for large teams",
    price: 96,
    yearlyPrice: 899,
    buttonText: "Get started",
    buttonVariant: "outline" as const,
    includes: [
      "Everything in Business, plus:",
      "Multi-board management",
      "Multi-board guest",
      "Attachment permissions",
      "Everything in Business, plus:",
      "Multi-board management",
      "Multi-board guest",
      "Attachment permissions",
    ],
  },
];

const PricingSwitch = ({ onSwitch }: { onSwitch: (value: string) => void }) => {
  const [selected, setSelected] = useState("0");

  const handleSwitch = (value: string) => {
    setSelected(value);
    onSwitch(value);
  };

  return (
    <div className="flex justify-center">
      <div className="relative z-10 mx-auto flex w-fit rounded-full bg-neutral-900 border border-gray-700 p-1">
        <button
          onClick={() => handleSwitch("0")}
          className={cn(
            "relative z-10 w-fit h-10  rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors",
            selected === "0" ? "text-white" : "text-gray-200",
          )}
        >
          {selected === "0" && (
            <motion.span
              layoutId={"switch"}
              className="absolute top-0 left-0 h-10 w-full rounded-full border-4 shadow-sm border-primary bg-gradient-to-t from-primary/80 to-primary"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative">Monthly</span>
        </button>

        <button
          onClick={() => handleSwitch("1")}
          className={cn(
            "relative z-10 w-fit h-10 flex-shrink-0 rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors",
            selected === "1" ? "text-white" : "text-gray-200",
          )}
        >
          {selected === "1" && (
            <motion.span
              layoutId={"switch"}
              className="absolute top-0 left-0 h-10 w-full  rounded-full border-4 shadow-sm border-primary bg-gradient-to-t from-primary/80 to-primary"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative flex items-center gap-2">Yearly</span>
        </button>
      </div>
    </div>
  );
};

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const togglePricingPeriod = (value: string) =>
    setIsYearly(Number.parseInt(value) === 1);

  return (
    <div
      className="min-h-screen mx-auto relative overflow-x-hidden"
      ref={pricingRef}
    >
        <TimelineContent
            animationNum={4}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="absolute top-0  h-96 w-screen overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)] "
        >
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#ffffff2c_1px,transparent_1px),linear-gradient(to_bottom,#3a3a3a01_1px,transparent_1px)] bg-[size:70px_80px] "></div>
            <SparklesComp
            density={1800}
            direction="bottom"
            speed={1}
            color="#FFFFFF"
            className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
            />
      </TimelineContent>
      <article className="text-center mb-6 pt-32 max-w-3xl mx-auto space-y-2 relative z-10">
        <h2 className="text-4xl font-medium text-black dark:text-white">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.15}
            staggerFrom="first"
            reverse={true}
            containerClassName="justify-center "
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 40,
              delay: 0, // First element
            }}
          >
            Plans that works best for your
          </VerticalCutReveal>
        </h2>

        <TimelineContent
          as="p"
          animationNum={0}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="text-gray-600 dark:text-gray-300"
        >
          Trusted by millions, We help teams all around the world, Explore which
          option is right for you.
        </TimelineContent>

        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={pricingRef}
          customVariants={revealVariants}
        >
          <PricingSwitch onSwitch={togglePricingPeriod} />
        </TimelineContent>
      </article>

      <div className="grid md:grid-cols-3 max-w-5xl gap-4 py-6 mx-auto relative z-10 px-4">
        {plans.map((plan, index) => (
          <TimelineContent
            key={plan.name}
            as="div"
            animationNum={2 + index}
            timelineRef={pricingRef}
            customVariants={revealVariants}
          >
            <div className="group relative w-full rounded-lg bg-transparent p-[1px] overflow-hidden">
                <motion.div
                    className="absolute inset-0 rounded-lg bg-[length:200%_200%] bg-gradient-to-r from-blue-500 via-blue-300 to-blue-500"
                    animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                    duration: 4,
                    ease: "linear",
                    repeat: Infinity,
                    }}
                />
                <div className={cn("relative rounded-lg z-10", plan.popular ? "bg-neutral-900" : "bg-neutral-900" )}>
                    <Card
                    className={cn("relative text-white border-0 bg-transparent sm:w-auto w-full",
                        plan.popular ? "z-20" : "z-10"
                    )}
                    >
                    <CardHeader className="text-left p-4 sm:p-6">
                        <div className="flex justify-between">
                        <h3 className="text-xl sm:text-2xl mb-2">{plan.name}</h3>
                        </div>
                        <div className="flex items-baseline">
                        <span className="text-2xl sm:text-3xl font-semibold ">
                            $
                            {isYearly ? plan.yearlyPrice : plan.price}
                        </span>
                        <span className="text-gray-300 ml-1">
                            /{isYearly ? "year" : "month"}
                        </span>
                        </div>
                        <p className="text-xs text-gray-300 mb-4">{plan.description}</p>
                    </CardHeader>

                    <CardContent className="pt-0 p-4 sm:p-6">
                        <button
                        className={`w-full mb-6 p-2 sm:p-3 text-sm sm:text-base rounded-xl ${
                            plan.popular
                            ? "bg-gradient-to-t from-primary to-primary/80 shadow-lg shadow-primary/30 border border-primary text-white"
                            : plan.buttonVariant === "outline"
                                ? "bg-gradient-to-t from-neutral-950 to-neutral-600  shadow-lg shadow-neutral-900 border border-neutral-800 text-white"
                                : ""
                        }`}
                        >
                        {plan.buttonText}
                        </button>

                        <div className="space-y-3 pt-4 border-t border-neutral-700">
                        <h4 className="font-medium text-sm mb-3">
                            {plan.includes[0]}
                        </h4>
                        <ul className="space-y-2">
                            {plan.includes.slice(1).map((feature, featureIndex) => (
                            <li
                                key={featureIndex}
                                className="flex items-center gap-2"
                            >
                                <span className="h-2.5 w-2.5 bg-neutral-500 rounded-full grid place-content-center"></span>
                                <span className="text-xs">{feature}</span>
                            </li>
                            ))}
                        </ul>
                        </div>
                    </CardContent>
                    </Card>>
                </div>
            </div>

          </TimelineContent>
        ))}
      </div>
    </div>
  );
}
