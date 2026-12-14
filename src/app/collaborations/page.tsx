import type { Metadata } from "next";
import Image from "next/image";
import { sendMessage } from "@/app/actions";
import { Input, Textarea } from "@/components/fields";
import { Form } from "@/components/Form";
import { PageHero } from "@/components/ui";
import { listItems } from "@/lib/content";

export const metadata: Metadata = { title: "Collaborations", description: "IIARE's partner universities and academic institutions, and how to collaborate with us." };

const WAYS = [
  "Co-organising international conferences and webinars",
  "Joint research projects and publications",
  "Student and scholar exchange activities",
  "Academic events, workshops and training programmes",
];

export default async function Collaborations() {
  const partners = await listItems("partner");
  return (
    <>
      <PageHero eyebrow="Collaborations" title="Partner with IIARE">
        We work with universities, research centres and academic organisations around the world.
      </PageHero>
      <section className="section">
        <div className="container-x">
          <h2 className="h2">Our partners</h2>
          {partners.length ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((p) => (
                <article key={p.id} className="card">
                  {p.image && <Image src={p.image} alt={`${p.title} logo`} width={200} height={80} className="mb-4 h-16 w-auto object-contain" unoptimized />}
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm text-slate-500">{[p.subtitle, p.tag].filter(Boolean).join(" · ")}</p>
                  {p.body && <p className="mt-3 text-sm text-slate-700">{p.body}</p>}
                  {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-navy-800 hover:text-orange-600">Website →</a>}
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-slate-600">Our first institutional partnerships will be announced soon.</p>
          )}
        </div>
      </section>
      <section className="section bg-navy-50">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="h2">Ways to collaborate</h2>
            <ul className="mt-6 space-y-3">{WAYS.map((w) => <li key={w} className="flex gap-2 text-slate-700"><span className="text-orange-500">✓</span>{w}</li>)}</ul>
          </div>
          <div className="card">
            <h2 className="text-2xl font-semibold">Collaboration enquiry</h2>
            <div className="mt-5">
              <Form action={sendMessage} submit="Send enquiry" success={<p>Thank you! We will contact you about collaboration shortly.</p>}>
                <input type="hidden" name="subject" value="Collaboration enquiry" />
                <Input label="Your name" name="name" required wide />
                <Input label="Email" name="email" type="email" required wide />
                <Textarea label="Institution and proposal" name="message" required maxLength={4000} />
              </Form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
