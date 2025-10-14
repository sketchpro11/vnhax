
"use client";
import Earth from "@/components/ui/globe";
import Marquee from "@/components/ui/marquee";
import { Quote } from "lucide-react";
import AnimatedDots from "../ui/animated-dots";
import { useTheme } from "next-themes";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  content: string;
  rating: number;
  image: string;
  productName: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Mark Ramirez",
    productName: "Vnhax VIP",
    title: "Pro Gamer",
    content:
      "Their team took our wellness brand and elevated it to new heights with their thoughtful designs and strategic branding, they've helped us create a cohesive and compelling brand identity.",
    rating: 5,
    image: `https://i.ibb.co/PN4DnMh/image1.png`,
  },
  {
    id: 2,
    name: "Thomas Gala",
    productName: "Vn iOS",
    title: "PUBG Player",
    content:
      "As a fellow creative professional, I have high standards when it comes to design. Kelola not only met but exceeded those standards. Kelola also optimized it for a seamless user experience.",
    rating: 4,
    image: `https://i.ibb.co/q0d6L6c/image2.png`,
  },
  {
    id: 3,
    name: "Sarah Johnson",
    productName: "Red Eye",
    title: "Esports Athlete",
    content:
      "Their team took our wellness brand and elevated it to new heights with their thoughtful designs and strategic branding, they've helped us create a cohesive and compelling brand identity.",
    rating: 5,
    image: `https://i.ibb.co/YhBv5gF/image3.png`,
  },
  {
    id: 4,
    name: "Steven Sunny",
    productName: "Anubis",
    title: "PUBG Streamer",
    content:
      "Their team took our wellness brand and elevated it to new heights with their thoughtful designs and strategic branding, they've helped us create a cohesive and compelling brand identity.",
    rating: 5,
    image: `https://i.ibb.co/F8q17vP/image4.png`,
  },
];

function ClientFeedback() {
  const { theme } = useTheme();
  return (
    <>
      <section className="relative h-full min-h-screen py-14 text-foreground">
        <div className="absolute top-0 flex justify-center w-full pt-44 sm:pt-36">
          <div className="absolute h-fit w-fit ">
            <AnimatedDots />
          </div>
          <Earth className="max-w-[350px] sm:max-w-[500px] z-[0]" />
        </div>
        <div className="relative z-[2]">
           <article
              className={"max-w-screen-md mx-auto text-center space-y-2 pb-7"}
            >
              <h1 className={"sm:text-4xl text-2xl font-medium"}>
                Don’t just listen to us, <br />
                <span className="bg-gradient-to-tl from-slate-800 to-zinc-400 bg-clip-text text-transparent">
                  1000+ people already have
                </span>
              </h1>
              <p className={"mx-auto sm:text-base text-sm text-muted-foreground"}>
                Let's hear how holidayout client's feels about our service
              </p>
            </article>
          <div className="relative z-[2] mt-12">
            <Marquee pauseOnHover className="[--duration:20s]">
              {testimonials?.map((testimonial, index) => (
                <div
                  key={`t1-${testimonial.id}`}
                  className={`bg-card border border-border sm:w-[22rem] w-[18rem] sm:p-5 p-3 rounded-xl transition-all duration-300`}
                >
                  <div className="flex mb-1 h-7 items-center">
                    <p className="sm:text-lg text-base font-bold text-foreground">{testimonial.productName}</p>
                  </div>
                  <p
                    className={`sm:text-sm text-xs mb-3 text-muted-foreground flex gap-1 py-1`}
                  >
                    <Quote className="fill-muted-foreground sm:w-4 sm:h-4 w-3 h-3 shrink-0 rotate-180" />
                    {testimonial.content}
                  </p>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex items-center justify-center bg-muted text-foreground font-bold text-sm">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className={`font-medium text-foreground text-sm`}>
                        {testimonial.name}
                      </p>
                      <p className={`text-xs text-muted-foreground`}>
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </Marquee>
            <Marquee pauseOnHover reverse className="[--duration:20s]">
              {testimonials?.map((testimonial, index) => (
                <div
                  key={`t2-${testimonial.id}`}
                  className={`bg-card border border-border sm:w-[22rem] w-[18rem] sm:p-5 p-3 rounded-xl transition-all duration-300`}
                >
                  <div className="flex mb-1 h-7 items-center">
                    <p className="sm:text-lg text-base font-bold text-foreground">{testimonial.productName}</p>
                  </div>
                  <p
                    className={`sm:text-sm text-xs mb-3 text-muted-foreground flex gap-1 py-1`}
                  >
                    <Quote className="fill-muted-foreground sm:w-4 sm:h-4 w-3 h-3 shrink-0 rotate-180" />
                    {testimonial.content}
                  </p>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex items-center justify-center bg-muted text-foreground font-bold text-sm">
                       {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className={`font-medium text-foreground text-sm`}>
                        {testimonial.name}
                      </p>
                      <p className={`text-xs text-muted-foreground`}>
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>
    </>
  );
}

export default ClientFeedback;
