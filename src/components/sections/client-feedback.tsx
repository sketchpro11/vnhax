
"use client";
import Earth from "@/components/ui/globe";
import Marquee from "@/components/ui/marquee";
import { Quote } from "lucide-react";
import AnimatedDots from "../ui/animated-dots";
import { useTheme } from "next-themes";
import Image from "next/image";
import { AnimatedTooltipPreview } from "@/app/animated-tooltip-preview";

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
    name: "Ayaan Malik",
    productName: "Vnhax",
    title: "Pro Gamer",
    content: "Vnhax improved my gaming setup fast — smooth, stable, and easy to use. The interface feels modern, and performance gains are visible from the first session.",
    rating: 5,
    image: "https://iili.io/KNW5b72.jpg",
  },
  {
    id: 2,
    name: "Emily Johnson",
    productName: "Vn iOS",
    title: "iOS Gamer",
    content: "Vn iOS runs perfectly with no lag. I love the clean interface and how it makes every game open faster. It’s a must-have for mobile players.",
    rating: 5,
    image: "https://iili.io/KNWT4PR.jpg",
  },
  {
    id: 3,
    name: "Omar Al-Salem",
    productName: "Red Eye",
    title: "Esports Athlete",
    content: "Red Eye gave my games a big performance boost. Feels amazing now with smoother controls and less frame drop during heavy play.",
    rating: 5,
    image: "https://iili.io/KNWnuHu.jpg",
  },
  {
    id: 4,
    name: "Rohan Mehta",
    productName: "Anubis",
    title: "Regular Gamer",
    content: "Anubis tools are simple but powerful. Great for regular gamers who want quick performance improvement without complex settings.",
    rating: 5,
    image: "https://iili.io/KNWKQLP.jpg",
  },
  {
    id: 5,
    name: "Mehmet Kaya",
    productName: "Kernal Android",
    title: "Android User",
    content: "Kernal Android made my phone faster in minutes. Excellent work — it’s light, effective, and helps every game run without delay.",
    rating: 5,
    image: "https://iili.io/KNW3y6g.jpg",
  },
  {
    id: 6,
    name: "Sana Tariq",
    productName: "Vnhax",
    title: "Gamer",
    content: "Vnhax performance optimizer really changed my gaming experience. The updates are quick, and the interface is very beginner-friendly.",
    rating: 5,
    image: "https://iili.io/KNWHLXe.jpg",
  },
  {
    id: 7,
    name: "David Miller",
    productName: "Tornado iOS",
    title: "iOS Player",
    content: "Tornado iOS works like magic. Smooth performance every time and noticeable frame stability in competitive games.",
    rating: 5,
    image: "https://iili.io/KNWKQLP.jpg",
  },
    {
    id: 8,
    name: "Fatima Zahra",
    productName: "Zoho iOS",
    title: "Gamer",
    content: "Zoho iOS app looks modern and runs super fast on my device. The design is clean, and I noticed instant performance improvements.",
    rating: 5,
    image: "https://iili.io/KNWnuHu.jpg",
  },
  {
    id: 9,
    name: "Ali Raza",
    productName: "Anubis",
    title: "PUBG Player",
    content: "Anubis is reliable and easy for quick game performance tuning. It gives solid optimization results without touching system files.",
    rating: 5,
    image: "https://iili.io/KNW5b72.jpg",
  },
  {
    id: 10,
    name: "Luca Romano",
    productName: "Red Eye",
    title: "Streamer",
    content: "Red Eye helped reduce lag instantly. Highly recommend it for players who want a cleaner and faster gaming experience.",
    rating: 5,
    image: "https://iili.io/KNWKQLP.jpg",
  },
    {
    id: 11,
    name: "Neha Singh",
    productName: "Kernal Android",
    title: "Android Gamer",
    content: "Kernal Android setup was quick. My games load much faster now, and the app runs smoothly in the background. Very helpful.",
    rating: 5,
    image: "https://iili.io/KNWT4PR.jpg",
  },
  {
    id: 12,
    name: "Yusuf Al-Hadi",
    productName: "Vnhax",
    title: "Gamer",
    content: "Vnhax dashboard is clean and easy for every gamer to handle. I like how fast it detects performance issues and fixes them automatically.",
    rating: 5,
    image: "https://iili.io/KNW5b72.jpg",
  },
  {
    id: 13,
    name: "Sophia Brown",
    productName: "Vn iOS",
    title: "iOS User",
    content: "Vn iOS tools are smart and safe. I trust them completely because they improve game speed without affecting phone security.",
    rating: 5,
    image: "https://iili.io/KNWT4PR.jpg",
  },
  {
    id: 14,
    name: "Arjun Patel",
    productName: "Zoho iOS",
    title: "Daily Gamer",
    content: "Zoho iOS is stable and user-friendly — perfect for daily gaming. It keeps my device performance consistent all day long.",
    rating: 5,
    image: "https://iili.io/KNWKQLP.jpg",
  },
  {
    id: 15,
    name: "Nadia Karim",
    productName: "Tornado iOS",
    title: "Gamer",
    content: "Tornado iOS is very smooth and improves system response time. It’s lightweight, fast, and perfect for online matches.",
    rating: 5,
    image: "https://iili.io/KNWnuHu.jpg",
  },
  {
    id: 16,
    name: "Mark Evans",
    productName: "Red Eye",
    title: "Optimizer",
    content: "Red Eye performs better than most paid optimizers I’ve used. It’s reliable, simple, and delivers results instantly after setup.",
    rating: 5,
    image: "https://iili.io/KNW3y6g.jpg",
  },
  {
    id: 17,
    name: "Hassan Javed",
    productName: "Vnhax",
    title: "Gamer",
    content: "Vnhax gives great control and reliable game optimization. The advanced options make it easy to fine-tune settings for every game.",
    rating: 5,
    image: "https://iili.io/KNW5b72.jpg",
  },
  {
    id: 18,
    name: "Elif Demir",
    productName: "Kernal Android",
    title: "Android Gamer",
    content: "Kernal Android really helps in smoother gaming and fast loading. It’s stable, safe, and perfect for players who love long sessions.",
    rating: 5,
    image: "https://iili.io/KNWHLXe.jpg",
  },
  {
    id: 19,
    name: "Priya Sharma",
    productName: "Anubis",
    title: "Gamer",
    content: "Anubis interface is simple and makes gameplay smoother. I’ve seen a clear boost in both loading speed and overall stability.",
    rating: 5,
    image: "https://iili.io/KNWT4PR.jpg",
  },
  {
    id: 20,
    name: "Adam Lewis",
    productName: "Vnhax",
    title: "Serious Gamer",
    content: "Vnhax and Vn iOS both deliver great results for serious gamers. I appreciate how secure, fast, and consistent their updates are.",
    rating: 5,
    image: "https://iili.io/KNW3y6g.jpg",
  },
];

const firstMarquee = testimonials.slice(0, 10);
const secondMarquee = testimonials.slice(10, 20);

function ClientFeedback() {
  const { theme } = useTheme();
  return (
    <>
      <section className="relative h-full text-foreground py-8">
        <article className={"max-w-screen-md mx-auto text-center space-y-2 pb-8"}>
          <h1 className={"sm:text-4xl text-2xl font-medium text-black dark:text-white"}>
            Don’t just listen to us, <br />
            <span className="bg-gradient-to-tl from-slate-800 to-zinc-400 dark:from-slate-200 dark:to-zinc-500 bg-clip-text text-transparent">
              1000+ people already have
            </span>
          </h1>
          <p className={"mx-auto sm:text-base text-sm text-muted-foreground"}>
            Let's hear how holidayout client's feels about our service
          </p>
        </article>

        <div className="mt-8 mb-4 flex flex-col sm:flex-row h-auto sm:h-14 justify-center sm:justify-between items-center gap-3 px-4 py-4 sm:py-0 border border-primary/20 bg-primary/5 rounded-full w-full max-w-xl mx-auto">
            <AnimatedTooltipPreview />
            <p className="text-sm font-medium text-foreground">Trusted by <span className="font-bold">100K+</span> users.</p>
        </div>

        <div className="absolute top-40 flex justify-center w-full">
          <div className="absolute h-fit w-fit ">
            <AnimatedDots />
          </div>
          <Earth className="max-w-[500px] z-[0]" />
        </div>
        <div className="relative z-[2] pt-24">
          <Marquee pauseOnHover className="[--duration:40s]">
            {firstMarquee.map((testimonial) => (
              <div
                key={`t1-${testimonial.id}`}
                className={`bg-card border border-border sm:w-[28rem] w-[20rem] sm:p-6 p-3 rounded-xl transition-all duration-300 h-full`}
              >
                <div className="flex mb-2">
                    <p className="sm:text-lg text-base font-bold text-foreground">{testimonial.productName}</p>
                </div>
                <p
                  className={`sm:text-sm text-xs mb-4 text-muted-foreground flex gap-1 py-2`}
                >
                  <Quote className="fill-muted-foreground sm:w-5 sm:h-5 w-4 h-4 shrink-0 rotate-180" />
                  {testimonial.content}
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className={`font-medium text-foreground`}>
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
          <Marquee pauseOnHover reverse className="[--duration:40s]">
            {secondMarquee.map((testimonial) => (
               <div
                  key={`t2-${testimonial.id}`}
                  className={`bg-card border border-border sm:w-[28rem] w-[20rem] sm:p-6 p-3 rounded-xl transition-all duration-300 h-full`}
                >
                  <div className="flex mb-2">
                     <p className="sm:text-lg text-base font-bold text-foreground">{testimonial.productName}</p>
                  </div>
                  <p
                    className={`sm:text-sm text-xs mb-4 text-muted-foreground flex gap-1 py-2`}
                  >
                    <Quote className="fill-muted-foreground sm:w-5 sm:h-5 w-4 h-4 shrink-0 rotate-180" />
                    {testimonial.content}
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className={`font-medium text-foreground`}>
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
      </section>
    </>
  );
}

export default ClientFeedback;
