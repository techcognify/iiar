import type { Metadata } from "next";
import { EventsPage } from "@/components/EventsPage";

export const metadata: Metadata = { title: "Conferences", description: "International academic conferences organised by IIARE with universities and academic institutions." };

export default function Conferences() {
  return <EventsPage section="conference" title="Conferences" intro="International conferences organised in collaboration with universities and academic institutions." />;
}
