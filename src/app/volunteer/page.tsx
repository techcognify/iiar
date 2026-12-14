import type { Metadata } from "next";
import { applyVolunteer } from "@/app/actions";
import { Input, Select, Textarea } from "@/components/fields";
import { Form } from "@/components/Form";
import { PageHero } from "@/components/ui";
import { SITE, VOLUNTEER_TEAMS } from "@/lib/site";

export const metadata: Metadata = { title: "Volunteer With Us", description: "Join IIARE's international volunteer teams: events, media, research support, design, tech and outreach." };

export default function Volunteer() {
  return (
    <>
      <PageHero eyebrow="Volunteer With Us" title="Help build an international academic community">
        Students, researchers and anyone passionate about knowledge are welcome to contribute to IIARE&apos;s activities.
      </PageHero>

      <section className="section">
        <div className="container-x">
          <h2 className="h2">Our volunteer teams</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VOLUNTEER_TEAMS.map((t, i) => (
              <div key={t.id} className="card">
                <span className="text-sm font-bold text-orange-500">0{i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-4 text-slate-700 md:grid-cols-3">
            <p><strong className="text-navy-900">Gain experience</strong> in international academic work and event management.</p>
            <p><strong className="text-navy-900">Build your network</strong> with scholars and fellow volunteers worldwide.</p>
            <p><strong className="text-navy-900">Be recognised</strong> for your contribution to IIARE&apos;s programmes.</p>
          </div>
        </div>
      </section>

      <section id="apply" className="section scroll-mt-16 bg-navy-50">
        <div className="container-x max-w-3xl">
          <h2 className="h2">Volunteer registration</h2>
          <p className="mt-2 text-slate-600">This is separate from membership. Questions: <a className="text-navy-800 underline" href={`mailto:${SITE.emails.volunteer}`}>{SITE.emails.volunteer}</a></p>
          <div className="card mt-8">
            <Form
              action={applyVolunteer}
              submit="Submit volunteer application"
              success={<><h3 className="text-xl font-semibold text-green-900">Thank you for volunteering!</h3><p className="mt-2">Your application has been received. Our team will review it and get in touch about the next steps.</p></>}
            >
              <Input label="Full name" name="name" required autoComplete="name" />
              <Input label="Email" name="email" type="email" required autoComplete="email" />
              <Input label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
              <Input label="Country" name="country" required autoComplete="country-name" />
              <Input label="Institution / Organisation" name="institution" wide />
              <Select label="Preferred team" name="department" required wide options={VOLUNTEER_TEAMS.map((t) => ({ value: t.id, label: t.title }))} />
              <Textarea label="Your skills" name="skills" required maxLength={1000} placeholder="e.g. event hosting, Canva, social media, academic writing, WordPress" />
              <Input label="Availability" name="availability" wide placeholder="e.g. 5 hours per week, weekends" />
              <Textarea label="Why do you want to volunteer with IIARE?" name="motivation" maxLength={1500} />
            </Form>
          </div>
        </div>
      </section>
    </>
  );
}
