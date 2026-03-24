import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  type Difficulty,
  difficultyColors,
  experiments,
} from "@/data/experiments";
import { useNavigate } from "@tanstack/react-router";

const groups: Difficulty[] = ["Beginner", "Intermediate", "Hard"];

function ExperimentIllustration({
  color,
  icon,
}: { color: string; icon: string }) {
  return (
    <div
      className="w-full h-36 rounded-t-xl flex items-center justify-center text-5xl"
      style={{ background: color }}
    >
      {icon}
    </div>
  );
}

export default function ExperimentsScreen() {
  const navigate = useNavigate();

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 pb-24 md:pb-10">
      <div className="text-center mb-10">
        <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
          6 Projects
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
          Experiments
        </h1>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Hands-on projects grouped by difficulty. Build them in order or jump
          to any one you like!
        </p>
      </div>

      {groups.map((difficulty) => (
        <section key={difficulty} className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-xl font-bold text-foreground">{difficulty}</h2>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColors[difficulty]}`}
            >
              {difficulty}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {experiments
              .filter((e) => e.difficulty === difficulty)
              .map((exp, idx) => (
                <article
                  key={exp.id}
                  className="bg-card border border-border rounded-xl shadow-card hover:shadow-hero transition-shadow overflow-hidden flex flex-col"
                  data-ocid={`experiments.item.${idx + 1}`}
                >
                  <ExperimentIllustration color={exp.color} icon={exp.icon} />
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${difficultyColors[exp.difficulty]}`}
                      >
                        {exp.difficulty}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-foreground mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-muted-foreground flex-1">
                      {exp.description}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4 w-full rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      onClick={() =>
                        navigate({
                          to: "/experiments/$id",
                          params: { id: exp.id },
                        })
                      }
                      data-ocid={`experiments.edit_button.${idx + 1}`}
                    >
                      View Experiment
                    </Button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
