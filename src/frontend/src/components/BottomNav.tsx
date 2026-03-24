import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, FlaskConical, HelpCircle, Home } from "lucide-react";

const tabs = [
  { label: "Home", to: "/", icon: Home },
  { label: "Learn", to: "/learn", icon: BookOpen },
  { label: "Labs", to: "/experiments", icon: FlaskConical },
  { label: "Quiz", to: "/quiz", icon: HelpCircle },
] as const;

export default function BottomNav() {
  const { location } = useRouterState();

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-card border-t border-border">
      <div className="flex">
        {tabs.map(({ label, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={`flex-1 flex flex-col items-center gap-1 py-2 text-xs font-medium transition-colors ${
              isActive(to) ? "text-primary" : "text-muted-foreground"
            }`}
            data-ocid="nav.tab"
          >
            <Icon
              className={`w-5 h-5 ${isActive(to) ? "text-primary" : "text-muted-foreground"}`}
            />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
