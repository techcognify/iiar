import type { Metadata } from "next";
import { EventsPage } from "@/components/EventsPage";

export const metadata: Metadata = { title: "Webinars", description: "Free international academic webinars with professors, researchers and scholars." };

export default function Webinars() {
  return <EventsPage section="webinar" title="Webinars" intro="Free international academic webinars with professors, researchers and scholars from different countries." />;
}
