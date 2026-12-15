import { Dashboard } from "@/components/Dashboard";
import { loadAllSteps } from "@/lib/load-guides";

export default function HomePage() {
  const steps = loadAllSteps();
  return <Dashboard steps={steps} />;
}
