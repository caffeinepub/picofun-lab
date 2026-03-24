import BottomNav from "@/components/BottomNav";
import Header from "@/components/Header";
import ExperimentDetailScreen from "@/pages/ExperimentDetailScreen";
import ExperimentsScreen from "@/pages/ExperimentsScreen";
import HomeScreen from "@/pages/HomeScreen";
import LearnScreen from "@/pages/LearnScreen";
import QuizScreen from "@/pages/QuizScreen";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomeScreen,
});
const learnRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/learn",
  component: LearnScreen,
});
const experimentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/experiments",
  component: ExperimentsScreen,
});
const experimentDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/experiments/$id",
  component: ExperimentDetailScreen,
});
const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/quiz",
  component: QuizScreen,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  learnRoute,
  experimentsRoute,
  experimentDetailRoute,
  quizRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
