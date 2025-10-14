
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
    name: "Ayaan Malik",
    productName: "Vnhax",
    title: "Pro Gamer",
    content: "Vnhax improved my gaming setup fast — smooth, stable, and easy to use.",
    rating: 5,
    image: "https://i.ibb.co/PN4DnMh/image1.png",
  },
  {
    id: 2,
    name: "Emily Johnson",
    productName: "Vn iOS",
    title: "iOS Gamer",
    content: "Vn iOS runs perfectly with no lag. I love the clean interface.",
    rating: 5,
    image: "https://i.ibb.co/YhBv5gF/image3.png",
  },
  {
    id: 3,
    name: "Omar Al-Salem",
    productName: "Red Eye",
    title: "Esports Athlete",
    content: "Red Eye gave my games a big performance boost. Feels amazing now.",
    rating: 5,
    image: "https://i.ibb.co/q0d6L6c/image2.png",
  },
  {
    id: 4,
    name: "Rohan Mehta",
    productName: "Anubis",
    title: "Regular Gamer",
    content: "Anubis tools are simple but powerful. Great for regular gamers.",
    rating: 5,
    image: "https://i.ibb.co/F8q17vP/image4.png",
  },
  {
    id: 5,
    name: "Mehmet Kaya",
    productName: "Kernal Android",
    title: "Android User",
    content: "Kernal Android made my phone faster in minutes. Excellent work.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: 6,
    name: "Sana Tariq",
    productName: "Vnhax",
    title: "Gamer",
    content: "Vnhax performance optimizer really changed my gaming experience.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=6",
  },
  {
    id: 7,
    name: "David Miller",
    productName: "Tornado iOS",
    title: "iOS Player",
    content: "Tornado iOS works like magic. Smooth performance every time.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=7",
  },
    {
    id: 8,
    name: "Fatima Zahra",
    productName: "Zoho iOS",
    title: "Gamer",
    content: "Zoho iOS app looks modern and runs super fast on my device.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=8",
  },
  {
    id: 9,
    name: "Ali Raza",
    productName: "Anubis",
    title: "PUBG Player",
    content: "Anubis is reliable and easy for quick game performance tuning.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=9",
  },
  {
    id: 10,
    name: "Luca Romano",
    productName: "Red Eye",
    title: "Streamer",
    content: "Red Eye helped reduce lag instantly. Highly recommend it.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=10",
  },
    {
    id: 11,
    name: "Neha Singh",
    productName: "Kernal Android",
    title: "Android Gamer",
    content: "Kernal Android setup was quick. My games load much faster now.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 12,
    name: "Yusuf Al-Hadi",
    productName: "Vnhax",
    title: "Gamer",
    content: "Vnhax dashboard is clean and easy for every gamer to handle.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 13,
    name: "Sophia Brown",
    productName: "Vn iOS",
    title: "iOS User",
    content: "Vn iOS tools are smart and safe. I trust them completely.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=13",
  },
  {
    id: 14,
    name: "Arjun Patel",
    productName: "Zoho iOS",
    title: "Daily Gamer",
    content: "Zoho iOS is stable and user-friendly — perfect for daily gaming.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=14",
  },
  {
    id: 15,
    name: "Nadia Karim",
    productName: "Tornado iOS",
    title: "Gamer",
    content: "Tornado iOS is very smooth and improves system response time.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: 16,
    name: "Mark Evans",
    productName: "Red Eye",
    title: "Optimizer",
    content: "Red Eye performs better than most paid optimizers I’ve used.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=16",
  },
  {
    id: 17,
    name: "Hassan Javed",
    productName: "Vnhax",
    title: "Gamer",
    content: "Vnhax gives great control and reliable game optimization.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=17",
  },
  {
    id: 18,
    name: "Elif Demir",
    productName: "Kernal Android",
    title: "Android Gamer",
    content: "Kernal Android really helps in smoother gaming and fast loading.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=18",
  },
  {
    id: 19,
    name: "Priya Sharma",
    productName: "Anubis",
    title: "Gamer",
    content: "Anubis interface is simple and makes gameplay smoother.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=19",
  },
  {
    id: 20,
    name: "Adam Lewis",
    productName: "Vnhax",
    title: "Serious Gamer",
    content: "Vnhax and Vn iOS both deliver great results for serious gamers.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=20",
  },
];

const firstMarquee = testimonials.slice(0, 10);
const secondMarquee = testimonials.slice(10, 20);

function ClientFeedback() {
  const { theme } = useTheme();
  return (
    <>
      <section className="relative h-full min-h-screen text-foreground">
        <article className={"max-w-screen-md mx-auto text-center space-y-2 pt-16"}>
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
          <Earth className="max-w-[500px] z-[0]" />
        </div>
        <div className="relative z-[2] sm:pt-28 pt-24">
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
                    <img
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
                      <img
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
