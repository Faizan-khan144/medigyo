import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import Landing from "./pages/Landing";

const Scan = lazy(() => import("./pages/Scan"));
const Medicines = lazy(() => import("./pages/Medicines"));
const Interactions = lazy(() => import("./pages/Interactions"));
const Summary = lazy(() => import("./pages/Summary"));
const Pharmacy = lazy(() => import("./pages/Pharmacy"));
const Settings = lazy(() => import("./pages/Settings"));
const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const Safety = lazy(() => import("./pages/Safety"));
const FAQ = lazy(() => import("./pages/FAQ"));
const About = lazy(() => import("./pages/About"));
const Library = lazy(() => import("./pages/Library"));

function Loading() {
  return (
    <div className="grid min-h-dvh place-items-center bg-paper text-sm text-ink/70">
      <span className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-dot rounded-full bg-brand" />
        Loading…
      </span>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/about" element={<About />} />
        <Route path="/library" element={<Library />} />
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Navigate to="/app/scan" replace />} />
          <Route path="scan" element={<Scan />} />
          <Route path="medicines" element={<Medicines />} />
          <Route path="interactions" element={<Interactions />} />
          <Route path="summary" element={<Summary />} />
          <Route path="pharmacy" element={<Pharmacy />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
