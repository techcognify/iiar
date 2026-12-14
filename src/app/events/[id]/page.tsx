import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { registerForEvent } from "@/app/actions";
import { Input } from "@/components/fields";
import { Form } from "@/components/Form";
import { formatDate, getItem, SECTIONS } from "@/lib/content";

async function load(params: Promise<{ id: string }>) {
  const item = await getItem(Number((await params).id));
  if (!item || (item.section !== "webinar" && item.section !== "conference")) notFound();
  return item;
}

export async function generateMetadata({ params }: PageProps<"/events/[id]">): Promise<Metadata> {
  const item = await load(params);
  return { title: item.title, description: item.body?.slice(0, 160) ?? undefined, openGraph: item.image ? { images: [item.image] } : undefined };
}

export default async function EventPage({ params }: PageProps<"/events/[id]">) {
  const item = await load(params);
  const s = SECTIONS[item.section];
  const isPast = (item.date ?? "") < new Date().toISOString().slice(0, 16);
  return (
    <>
      <section className="bg-navy-900 text-white">
        <div className="container-x py-14">
          <Link href={s.path} className="text-sm text-navy-100 hover:text-orange-400">← All {s.label.toLowerCase()}</Link>
          <p className="eyebrow mt-6 text-orange-400">{s.one}{isPast ? " · Past event" : ""}</p>
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold text-white sm:text-5xl">{item.title}</h1>
          <p className="mt-4 text-lg text-orange-400">{formatDate(item.date)}</p>
          {item.tag && <p className="mt-1 text-navy-100">{item.tag}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            {item.image && (
              <Image src={item.image} alt={`${item.title} poster`} width={900} height={600} className="mb-8 h-auto w-full rounded-xl" unoptimized />
            )}
            {item.subtitle && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold">{item.section === "webinar" ? "Speakers" : "Keynotes & partners"}</h2>
                <p className="mt-2 whitespace-pre-line text-slate-700">{item.subtitle}</p>
              </div>
            )}
            {item.body && <div className="whitespace-pre-line text-slate-700">{item.body}</div>}
            <div className="mt-8 flex flex-wrap gap-3">
              {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn-outline">More information</a>}
              {item.link2 && <a href={item.link2} target="_blank" rel="noopener noreferrer" className="btn-navy">Watch recording / proceedings</a>}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card bg-navy-50">
              <h2 className="text-2xl font-semibold">Registration</h2>
              {item.registration_open && !isPast ? (
                <div className="mt-5">
                  <Form
                    action={registerForEvent}
                    submit="Register"
                    success={<><h3 className="text-lg font-semibold text-green-900">You are registered!</h3><p className="mt-1 text-sm">Joining details will be shared by email before the event.</p></>}
                  >
                    <input type="hidden" name="item_id" value={item.id} />
                    <Input label="Full name" name="name" required wide autoComplete="name" />
                    <Input label="Email" name="email" type="email" required wide autoComplete="email" />
                    <Input label="Country" name="country" required wide autoComplete="country-name" />
                    <Input label="Institution" name="institution" wide />
                  </Form>
                </div>
              ) : (
                <p className="mt-3 text-slate-600">{isPast ? "This event has ended." : "Registration is not open yet."}</p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
