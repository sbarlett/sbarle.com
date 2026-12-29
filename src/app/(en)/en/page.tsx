import { Home } from "@/components/Home";
import { profiles } from "@/content/profile";

export default function Page() {
  return <Home profile={profiles.en} />;
}
