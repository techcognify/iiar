import type { Metadata } from "next";
import { applyMembership } from "@/app/actions";
import { Checkbox, Input, Select, Textarea } from "@/components/fields";
import { Form } from "@/components/Form";
import { PageHero } from "@/components/ui";
import { MEMBER_CATEGORIES, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Membership", description: "Join IIARE's international network of researchers and academics. Membership is free." };

const BENEFITS = [
  "Free access to international academic webinars",
  "Priority information about conferences and calls for papers",
  "Optional listing in the IIARE Researcher Directory",
  "Opportunities for research collaboration and exchange",
  "Opportunities to speak, review and contribute to IIARE programmes",
];

export default function Membership() {
  return (
    <>
      <PageHero eyebrow="Membership" title="Join our international network">
        Membership is currently <strong className="text-orange-400">free</strong> for students, researchers and academics worldwide.
      </PageHero>

      <section className="section">
        <div className="container-x">
          <h2 className="h2">Membership categories</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MEMBER_CATEGORIES.map((c) => (
              <div key={c.id} className="card border-t-4 border-t-navy-800"><h3 className="text-lg font-semibold">{c.title}</h3><p className="mt-2 text-sm text-slate-600">{c.text}</p></div>
            ))}
          </div>
          <h2 className="mt-14 text-2xl font-semibold">Member benefits</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {BENEFITS.map((b) => <li key={b} className="flex gap-2 text-slate-700"><span className="text-orange-500">✓</span>{b}</li>)}
          </ul>
        </div>
      </section>

      <section id="apply" className="section scroll-mt-16 bg-navy-50">
        <div className="container-x max-w-3xl">
          <h2 className="h2">Membership application</h2>
          <p className="mt-2 text-slate-600">Applications are reviewed by the IIARE membership team. Questions: <a className="text-navy-800 underline" href={`mailto:${SITE.emails.membership}`}>{SITE.emails.membership}</a></p>
          <div className="card mt-8">
            <Form
              action={applyMembership}
              submit="Submit application"
              success={<><h3 className="text-xl font-semibold text-green-900">Thank you for applying!</h3><p className="mt-2">Your membership application has been received. We will review it and contact you by email.</p></>}
            >
              <Select label="Membership category" name="category" required wide options={MEMBER_CATEGORIES.map((c) => ({ value: c.id, label: c.title }))} />
              <Input label="Full name" name="name" required autoComplete="name" />
              <Input label="Email" name="email" type="email" required autoComplete="email" />
              <Input label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
              <Input label="Country" name="country" required autoComplete="country-name" />
              <Input label="Institution / University" name="institution" required />
              <Input label="Designation" name="designation" placeholder="e.g. PhD Scholar, Lecturer" />
              <Input label="Highest qualification" name="qualification" placeholder="e.g. MPhil Education" />
              <Input label="Profile link" name="profile_url" type="url" placeholder="ORCID, Google Scholar or LinkedIn" />
              <Input label="Research interests" name="research_areas" required wide placeholder="e.g. Islamic Finance, Educational Psychology" />
              <Textarea label="Short bio" name="bio" maxLength={1500} />
              <Checkbox name="in_directory" defaultChecked label="Show my name, institution, country and research interests in the public Researcher Directory once approved." />
              <Checkbox name="consent" required label="I confirm the information above is accurate and agree to be contacted by IIARE." />
            </Form>
          </div>
        </div>
      </section>
    </>
  );
}
