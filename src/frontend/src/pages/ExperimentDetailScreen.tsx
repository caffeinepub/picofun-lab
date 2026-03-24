import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { difficultyColors, experiments } from "@/data/experiments";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Copy,
  Cpu,
  LightbulbIcon,
  Target,
  Terminal,
} from "lucide-react";
import { useState } from "react";

function CircuitIllustration({ color, icon }: { color: string; icon: string }) {
  return (
    <div
      className="w-full h-52 rounded-2xl flex flex-col items-center justify-center gap-3 border border-border"
      style={{ background: color }}
    >
      <span className="text-7xl">{icon}</span>
      <span className="text-xs font-medium text-muted-foreground bg-white/70 px-3 py-1 rounded-full">
        Circuit Illustration
      </span>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-xl overflow-hidden border border-border">
      <div className="flex items-center justify-between bg-zinc-800 px-4 py-2">
        <span className="text-xs text-zinc-400 font-mono">MicroPython</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-zinc-300 hover:text-white transition-colors"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-zinc-900 text-zinc-100 text-xs font-mono p-4 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function ExperimentDetailScreen() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const exp = experiments.find((e) => e.id === id);

  if (!exp) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground mb-4">Experiment not found.</p>
        <Button
          onClick={() => navigate({ to: "/experiments" })}
          data-ocid="detail.cancel_button"
        >
          Back to Experiments
        </Button>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 pb-24 md:pb-10">
      <button
        type="button"
        onClick={() => navigate({ to: "/experiments" })}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        data-ocid="detail.cancel_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Experiments
      </button>

      <div className="mb-6">
        <Badge className={`text-xs mb-3 ${difficultyColors[exp.difficulty]}`}>
          {exp.difficulty}
        </Badge>
        <h1 className="text-3xl font-extrabold text-foreground">{exp.title}</h1>
      </div>

      <CircuitIllustration color={exp.color} icon={exp.icon} />

      <section className="mt-8 bg-card border border-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-foreground">Objective</h2>
        </div>
        <p className="text-sm text-muted-foreground">{exp.objective}</p>
      </section>

      <section className="mt-5 bg-card border border-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <Cpu className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-foreground">Hardware Connections</h2>
        </div>
        <ol className="flex flex-col gap-3">
          {exp.hardware.map((step) => (
            <li key={step} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex-shrink-0 flex items-center justify-center">
                {exp.hardware.indexOf(step) + 1}
              </span>
              <span className="text-sm text-muted-foreground pt-0.5">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-5">
        <div className="flex items-center gap-2 mb-3">
          <Terminal className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-foreground">MicroPython Code</h2>
        </div>
        <CodeBlock code={exp.code} />
      </section>

      <section className="mt-5 bg-card border border-border rounded-2xl p-5 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <LightbulbIcon className="w-5 h-5 text-yellow-500" />
          <h2 className="font-bold text-foreground">Output Explanation</h2>
        </div>
        <p className="text-sm text-muted-foreground">{exp.output}</p>
      </section>

      <div className="mt-8 flex gap-3">
        <Button
          variant="outline"
          className="rounded-full flex-1"
          onClick={() => navigate({ to: "/experiments" })}
          data-ocid="detail.secondary_button"
        >
          All Experiments
        </Button>
        <Button
          className="rounded-full flex-1"
          onClick={() => navigate({ to: "/quiz" })}
          data-ocid="detail.primary_button"
        >
          Take the Quiz
        </Button>
      </div>
    </main>
  );
}
