import type { Metadata } from "next";
import { sendMessage } from "@/app/actions";
import { Input, Textarea } from "@/components/fields";
import { Form } from "@/components/Form";
import { PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Contact the International Institute for Academic Research and Exchange (IIARE)." };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in touch">We welcome questions from researchers, students and institutions.</PageHero>
      <section className="section">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_1.5fr]">
          <div className="space-y-5">
            {Object.entries(SITE.emails).map(([k, e]) => (
              <div key={k}>
                <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-slate-500">{k}</h2>
                <a href={`mailto:${e}`} className="text-lg font-medium text-navy-800 hover:text-orange-600">{e}</a>
              </div>
            ))}
          </div>
          <div className="card">
            <Form action={sendMessage} submit="Send message" success={<><h2 className="text-xl font-semibold text-green-900">Message sent</h2><p className="mt-1">Thank you for contacting IIARE. We will reply by email.</p></>}>
              <Input label="Name" name="name" required autoComplete="name" />
              <Input label="Email" name="email" type="email" required autoComplete="email" />
              <Input label="Subject" name="subject" wide />
              <Textarea label="Message" name="message" required rows={6} maxLength={4000} />
            </Form>
          </div>
        </div>
      </section>
    </>
  );
}
