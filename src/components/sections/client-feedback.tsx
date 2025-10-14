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
    title: "Owner of Lotus Spa",
    content:
      "Their team took our wellness brand and elevated it to new heights with their thoughtful designs and strategic branding, they've helped us create a cohesive and compelling brand identity.",
    rating: 5,
    image: `https://i.ibb.co/PN4DnMh/image1.png`,
  },
  {
    id: 2,
    name: "Thomas Gala",
    productName: "Vn iOS",
    title: "Founder, Earthish Wellness",
    content:
      "As a fellow creative professional, I have high standards when it comes to design. Kelola not only met but exceeded those standards. Kelola also optimized it for a seamless user experience.",
    rating: 4,
    image: `https://i.ibb.co/q0d6L6c/image2.png`,
  },
  {
    id: 3,
    name: "Sarah Johnson",
    productName: "Red Eye",
    title: "CEO, Harmony Health",
    content:
      "Their team took our wellness brand and elevated it to new heights with their thoughtful designs and strategic branding, they've helped us create a cohesive and compelling brand identity.",
    rating: 5,
    image: `https://i.ibb.co/YhBv5gF/image3.png`,
  },
  {
    id: 4,
    name: "Steven Sunny",
    productName: "Anubis",
    title: "CEO, Charles Health",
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
      <section className="relative h-full min-h-screen py-14 bg-background text-foreground">
        <div className="absolute bottom-0 left-0 z-[2] right-0 top-0 dark:[mask-image:radial-gradient(ellipse_40%_50%_at_50%_0%,#000_60%,transparent_110%)] [mask-image:radial-gradient(ellipse_40%_50%_at_50%_0%,#fff_60%,transparent_110%)]"></div>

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
        <div className="absolute top-44 flex justify-center w-full">
          <div className="absolute h-fit w-fit ">
            <AnimatedDots />
          </div>
          <Earth className="max-w-[350px] sm:max-w-[500px] z-[0] pt-28 sm:pt-0" />
        </div>
        <div className="relative z-[2] pt-60 sm:pt-28">
          <Marquee pauseOnHover className="[--duration:20s]">
            {testimonials?.map((testimonial, index) => (
              <>
                <div
                  key={testimonial.id}
                  className={`bg-card border border-border sm:w-[22rem] w-[16rem] sm:p-6 p-4 rounded-xl transition-all duration-300`}
                >
                  <div className="flex mb-1 h-7 items-center">
                    <p className="sm:text-xl text-lg font-bold text-foreground">{testimonial.productName}</p>
                  </div>
                  <p
                    className={`sm:text-sm text-xs mb-3 text-muted-foreground flex gap-1 py-1`}
                  >
                    <Quote className="fill-muted-foreground sm:w-5 sm:h-5 w-4 h-4 shrink-0 rotate-180" />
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
              </>
            ))}
          </Marquee>
          <Marquee pauseOnHover reverse className="[--duration:20s]">
            {testimonials?.map((testimonial, index) => (
              <>
                <div
                  key={testimonial.id}
                  className={`bg-card border border-border sm:w-[22rem] w-[16rem] sm:p-6 p-4 rounded-xl transition-all duration-300`}
                >
                  <div className="flex mb-1 h-7 items-center">
                    <p className="sm:text-xl text-lg font-bold text-foreground">{testimonial.productName}</p>
                  </div>
                  <p
                    className={`sm:text-sm text-xs mb-3 text-muted-foreground flex gap-1 py-1`}
                  >
                    <Quote className="fill-muted-foreground sm:w-5 sm:h-5 w-4 h-4 shrink-0 rotate-180" />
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
              </>
            ))}
          </Marquee>
        </div>
      </section>
    </>
  );
}

export default ClientFeedback;
