import { Empty, EventCard, PageHero } from "@/components/ui";
import { eventsSplit } from "@/lib/content";

export async function EventsPage({ section, title, intro }: { section: "webinar" | "conference"; title: string; intro: string }) {
  const { upcoming, past } = await eventsSplit(section);
  const noun = section === "webinar" ? "webinars" : "conferences";
  return (
    <>
      <PageHero eyebrow={title} title={title}>{intro}</PageHero>
      <section className="section">
        <div className="container-x">
          <h2 className="h2">Upcoming {noun}</h2>
          <div className="mt-8">
            {upcoming.length ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{upcoming.map((e) => <EventCard key={e.id} item={e} />)}</div>
            ) : (
              <Empty>No upcoming {noun} announced yet. Please check back soon.</Empty>
            )}
          </div>
        </div>
      </section>
      {past.length > 0 && (
        <section className="section bg-navy-50">
          <div className="container-x">
            <h2 className="h2">Previous {noun}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{past.map((e) => <EventCard key={e.id} item={e} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
