import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, FlaskConical, Zap } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-7 h-7 text-yellow-500" />,
    title: "Hands-On Learning",
    desc: "Build real circuits and write real code from day one.",
  },
  {
    icon: <BookOpen className="w-7 h-7 text-primary" />,
    title: "Guided Experiments",
    desc: "Step-by-step instructions for every project and concept.",
  },
  {
    icon: <FlaskConical className="w-7 h-7 text-accent" />,
    title: "Free & Open",
    desc: "All content is free. No signup required. Start instantly.",
  },
];

function HeroIllustration({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 140 200"
      className={`hidden lg:block w-36 opacity-30 ${
        side === "right" ? "scale-x-[-1]" : ""
      }`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="20"
        y="40"
        width="100"
        height="130"
        rx="6"
        fill="white"
        fillOpacity="0.2"
      />
      <rect
        x="45"
        y="70"
        width="50"
        height="50"
        rx="4"
        fill="white"
        fillOpacity="0.4"
      />
      {[80, 95, 110].map((y) => (
        <line
          key={y}
          x1="20"
          y1={y}
          x2="45"
          y2={y}
          stroke="white"
          strokeWidth="3"
          strokeOpacity="0.6"
        />
      ))}
      {[80, 95, 110].map((y) => (
        <line
          key={y + 100}
          x1="95"
          y1={y}
          x2="120"
          y2={y}
          stroke="white"
          strokeWidth="3"
          strokeOpacity="0.6"
        />
      ))}
      <circle cx="70" cy="30" r="12" fill="#FFE566" fillOpacity="0.8" />
      <line
        x1="70"
        y1="42"
        x2="70"
        y2="55"
        stroke="white"
        strokeWidth="2"
        strokeOpacity="0.7"
      />
      <path
        d="M30 160 Q30 180 60 180 L110 180"
        stroke="white"
        strokeWidth="2"
        strokeOpacity="0.4"
        fill="none"
      />
    </svg>
  );
}

export default function HomeScreen() {
  const navigate = useNavigate();

  return (
    <main>
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0B74C9 0%, #1F80D8 45%, #11B37A 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex items-center justify-between gap-6">
          <HeroIllustration side="left" />
          <div className="flex-1 text-center animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <span>🎉</span> Free for everyone
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Welcome to PicoFun Lab
            </h1>
            <p className="text-white/85 text-base md:text-lg mb-8 max-w-lg mx-auto">
              Your beginner-friendly guide to Raspberry Pi Pico — learn,
              experiment, and build!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full shadow-hero"
                onClick={() => navigate({ to: "/learn" })}
                data-ocid="home.primary_button"
              >
                Start Learning
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-white/10 hover:bg-white/20 rounded-full"
                onClick={() => navigate({ to: "/experiments" })}
                data-ocid="home.secondary_button"
              >
                View Experiments
              </Button>
            </div>
          </div>
          <HeroIllustration side="right" />
        </div>
        <svg
          className="w-full block"
          viewBox="0 0 1440 48"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 48 C360 0 1080 0 1440 48 L1440 48 L0 48Z"
            fill="oklch(0.974 0.01 240)"
          />
        </svg>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-2">
          Learn By Doing
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Everything you need to start building with Raspberry Pi Pico.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-card rounded-xl border border-border shadow-card p-6 flex flex-col items-center text-center gap-3 hover:shadow-hero transition-shadow"
            >
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                {f.icon}
              </div>
              <h3 className="font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
