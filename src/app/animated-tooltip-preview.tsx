
"use client";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const people = [
  {
    id: 1,
    name: "Ahmed Khan",
    designation: "Pro Gamer",
    image: "https://iili.io/KNW5b72.jpg",
  },
  {
    id: 2,
    name: "Jessica Miller",
    designation: "Content Creator",
    image: "https://iili.io/KNWT4PR.jpg",
  },
  {
    id: 3,
    name: "Fatima Al-Fassi",
    designation: "Esports Coach",
    image: "https://iili.io/KNWnuHu.jpg",
  },
  {
    id: 4,
    name: "Rohan Sharma",
    designation: "Streamer",
    image: "https://iili.io/KNWKQLP.jpg",
  },
  {
    id: 5,
    name: "Chris Rogers",
    designation: "Game Developer",
    image: "https://iili.io/KNW3y6g.jpg",
  },
  {
    id: 6,
    name: "Aisha Baig",
    designation: "PUBG Mobile Pro",
    image: "https://iili.io/KNWHLXe.jpg",
  },
];

export function AnimatedTooltipPreview() {
  return (
    <div className="flex flex-row items-center">
      <AnimatedTooltip items={people} />
    </div>
  );
}
