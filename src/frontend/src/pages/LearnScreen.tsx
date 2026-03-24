import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, Code2, Cpu, Usb, Zap } from "lucide-react";

const features = [
  {
    icon: <Cpu className="w-5 h-5" />,
    label: "RP2040 dual-core ARM Cortex-M0+",
  },
  { icon: <Zap className="w-5 h-5" />, label: "264KB SRAM, 2MB flash memory" },
  { icon: <Code2 className="w-5 h-5" />, label: "MicroPython & C/C++ support" },
  {
    icon: <Usb className="w-5 h-5" />,
    label: "USB 1.1 with device/host support",
  },
];

const gettingStarted = [
  {
    step: "1",
    title: "Get Your Pico",
    desc: "Pick up a Raspberry Pi Pico (or Pico W for Wi-Fi). It costs under $5!",
  },
  {
    step: "2",
    title: "Install MicroPython",
    desc: "Download the MicroPython UF2 file and drag-drop it onto the Pico.",
  },
  {
    step: "3",
    title: "Open Thonny IDE",
    desc: "Use the free Thonny editor to write and run Python scripts on your Pico.",
  },
  {
    step: "4",
    title: "Start Experimenting",
    desc: "Jump into the Experiments section and build your first circuit!",
  },
];

function PicoSVG() {
  return (
    <svg
      viewBox="0 0 200 120"
      className="w-full max-w-xs mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="10" y="20" width="180" height="80" rx="8" fill="#2D8CFF" />
      <rect x="10" y="20" width="180" height="80" rx="8" fill="url(#pcbGrad)" />
      <defs>
        <linearGradient id="pcbGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1F80D8" />
          <stop offset="100%" stopColor="#0B74C9" />
        </linearGradient>
      </defs>
      <rect x="75" y="40" width="50" height="40" rx="4" fill="#0A2540" />
      <text
        x="100"
        y="65"
        textAnchor="middle"
        fill="white"
        fontSize="8"
        fontFamily="monospace"
      >
        RP2040
      </text>
      {[30, 42, 54, 66, 78, 90].map((y) => (
        <rect key={y} x="5" y={y} width="10" height="6" rx="1" fill="#FFD700" />
      ))}
      {[30, 42, 54, 66, 78, 90].map((y) => (
        <rect
          key={y + 200}
          x="185"
          y={y}
          width="10"
          height="6"
          rx="1"
          fill="#FFD700"
        />
      ))}
      <rect x="88" y="12" width="24" height="12" rx="3" fill="#E0E0E0" />
      <text x="100" y="10" textAnchor="middle" fill="#6B7280" fontSize="7">
        USB
      </text>
      <circle cx="160" cy="30" r="5" fill="#00FF88" opacity="0.9" />
    </svg>
  );
}

export default function LearnScreen() {
  const navigate = useNavigate();

  return (
    <main className="max-w-3xl mx-auto px-4 py-10 pb-24 md:pb-10">
      <div className="text-center mb-10">
        <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
          Introduction
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
          What is Raspberry Pi Pico?
        </h1>
        <p className="text-muted-foreground text-base max-w-xl mx-auto">
          The Raspberry Pi Pico is a tiny, fast, and versatile microcontroller
          board built on the RP2040 chip — perfect for electronics beginners and
          pros alike.
        </p>
      </div>

      <PicoSVG />

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground mb-4">
          🔧 Key Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((f) => (
            <div
              key={f.label}
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 shadow-xs"
            >
              <span className="text-primary">{f.icon}</span>
              <span className="text-sm font-medium text-foreground">
                {f.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 bg-card border border-border rounded-2xl p-6 shadow-card">
        <h2 className="text-xl font-bold text-foreground mb-3">
          📖 About the Pico
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
          Released in January 2021, the Raspberry Pi Pico changed the
          microcontroller world by offering a powerful, low-cost platform at
          just $4. Unlike the regular Raspberry Pi (which runs Linux), the Pico
          runs bare-metal firmware — giving you direct control over hardware.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed">
          With 26 GPIO pins, 3 ADC channels, SPI, I2C, UART interfaces, and PWM
          support, it's perfect for sensors, actuators, LEDs, motors, and much
          more. MicroPython makes it easy to get started without a C compiler.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground mb-5">
          🚀 Getting Started
        </h2>
        <div className="flex flex-col gap-4">
          {gettingStarted.map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-primary-foreground font-bold text-sm">
                {s.step}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 text-center">
        <Button
          size="lg"
          className="rounded-full"
          onClick={() => navigate({ to: "/experiments" })}
          data-ocid="learn.primary_button"
        >
          Go to Experiments <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </main>
  );
}
