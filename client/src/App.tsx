import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NotesProvider } from "./contexts/NotesContext";
import Home from "./pages/Home";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: Minimalist Zen Design Philosophy
// - Warm sage green accent (#8B9D6F) for calm, natural feel
// - Off-white background (#FAFAF8) with generous whitespace
// - Serif headers (Playfair Display) + sans-serif body (Inter)
// - Light theme for focus and clarity
// - Smooth, subtle animations that don't distract

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <NotesProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </NotesProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
