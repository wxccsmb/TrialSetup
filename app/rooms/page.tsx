import { RoomsPicker } from "@/components/RoomsPicker";
import { loadAllSteps } from "@/lib/load-guides";

export default function RoomsPage() {
  const steps = loadAllSteps();
  return <RoomsPicker steps={steps} />;
}
