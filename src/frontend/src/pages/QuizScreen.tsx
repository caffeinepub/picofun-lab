import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quizQuestions } from "@/data/quiz";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { useState } from "react";

type Phase = "quiz" | "result";

export default function QuizScreen() {
  const [phase, setPhase] = useState<Phase>("quiz");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const question = quizQuestions[current];
  const total = quizQuestions.length;
  const score = answers.filter(Boolean).length;

  const handleSelect = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
  };

  const handleNext = () => {
    if (selected === null) return;
    const correct = selected === question.answer;
    const newAnswers = [...answers, correct];
    if (current + 1 < total) {
      setAnswers(newAnswers);
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setAnswers(newAnswers);
      setPhase("result");
    }
  };

  const handleRetake = () => {
    setPhase("quiz");
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
  };

  if (phase === "result") {
    const passed = score >= 3;
    return (
      <main
        className="max-w-lg mx-auto px-4 py-16 pb-24 md:pb-16 text-center"
        data-ocid="quiz.panel"
      >
        <div
          className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 ${
            passed ? "bg-green-100" : "bg-red-100"
          }`}
        >
          <Trophy
            className={`w-12 h-12 ${passed ? "text-green-600" : "text-red-500"}`}
          />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground mb-2">
          {passed ? "Great Job! 🎉" : "Keep Practicing!"}
        </h1>
        <p className="text-muted-foreground mb-6">
          {passed
            ? "You've passed the quiz. Keep experimenting!"
            : "Review the experiments and try again."}
        </p>
        <div
          className={`text-6xl font-extrabold mb-6 ${passed ? "text-green-600" : "text-red-500"}`}
          data-ocid="quiz.success_state"
        >
          {score}/{total}
        </div>
        <div className="flex flex-col gap-3 mb-8">
          {quizQuestions.map((q, i) => (
            <div
              key={q.id}
              className="flex items-center gap-3 text-left bg-card border border-border rounded-xl px-4 py-3"
            >
              {answers[i] ? (
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              )}
              <span className="text-sm text-foreground">{q.question}</span>
            </div>
          ))}
        </div>
        <Button
          size="lg"
          className="rounded-full w-full"
          onClick={handleRetake}
          data-ocid="quiz.primary_button"
        >
          <RotateCcw className="w-4 h-4 mr-2" /> Retake Quiz
        </Button>
      </main>
    );
  }

  return (
    <main
      className="max-w-lg mx-auto px-4 py-10 pb-24 md:pb-10"
      data-ocid="quiz.panel"
    >
      <div className="text-center mb-8">
        <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
          Question {current + 1} of {total}
        </span>
        <h1 className="text-2xl font-extrabold text-foreground">
          Pico Knowledge Quiz
        </h1>
      </div>

      <Progress
        value={(current / total) * 100}
        className="mb-8 h-2"
        data-ocid="quiz.loading_state"
      />

      <div className="bg-card border border-border rounded-2xl p-6 shadow-card mb-6">
        <p className="text-lg font-semibold text-foreground">
          {question.question}
        </p>
      </div>

      <div className="flex flex-col gap-3 mb-8">
        {question.options.map((opt, i) => {
          let style =
            "bg-card border border-border text-foreground hover:border-primary hover:bg-primary/5";
          if (selected !== null) {
            if (opt === question.answer) {
              style = "bg-green-50 border-green-500 text-green-700";
            } else if (opt === selected && opt !== question.answer) {
              style = "bg-red-50 border-red-400 text-red-600";
            } else {
              style =
                "bg-card border border-border text-muted-foreground opacity-60";
            }
          }
          return (
            <button
              type="button"
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${style}`}
              data-ocid={`quiz.radio.${i + 1}`}
            >
              <span className="inline-block w-6 h-6 rounded-full border border-current mr-3 text-center leading-5 text-xs font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      <Button
        size="lg"
        className="w-full rounded-full"
        disabled={selected === null}
        onClick={handleNext}
        data-ocid="quiz.submit_button"
      >
        {current + 1 === total ? "Finish Quiz" : "Next Question"}
      </Button>
    </main>
  );
}
