import { useState } from "react";
import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const schema = z.object({
  name: z.string().min(2, "Tell us your name"),
  email: z.string().email("That email doesn't look right"),
  topic: z.string().min(1, "Pick a topic"),
  message: z.string().min(10, "A sentence or two helps us route this"),
});

type FormData = z.infer<typeof schema>;

const info = [
  { Icon: MapPin, label: "Workshop & showroom", value: "Plot 14, Shivally Industrial Area, Udupi 576104, Karnataka" },
  { Icon: Clock, label: "Open", value: "Tuesday – Sunday, 10:00 – 19:00" },
  { Icon: Phone, label: "Phone", value: "+91 820 255 0140" },
  { Icon: Mail, label: "Email", value: "hello@aurumandash.com" },
];

export default function Contact() {
  useDocumentTitle("Contact & showroom");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(() => setSent(true));

  const field =
    "w-full rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm focus:border-brass focus:outline-none dark:border-bone/20";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">Contact</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Talk to a maker</h1>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink/60 dark:text-bone/60">
        Questions about a piece, a custom interior layout, trade pricing or a career at the bench —
        every message is answered by someone who works here, within one working day.
      </p>

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="space-y-6">
            {info.map(({ Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <span className="mt-0.5 rounded-full bg-brass/12 p-2.5 text-brass">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-ink/45 dark:text-bone/45">
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-medium">{value}</p>
                </div>
              </div>
            ))}
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                alt="The Aurum & Ash showroom floor in Udupi"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {sent ? (
            <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-[2rem] border border-success/30 bg-success/5 p-10 text-center">
              <span className="rounded-full bg-success/15 p-4 text-success">
                <Check size={28} />
              </span>
              <h2 className="mt-5 font-display text-2xl font-medium">Message received</h2>
              <p className="mt-2 max-w-sm text-sm text-ink/60 dark:text-bone/60">
                It's in the workshop inbox. Expect a reply from a real person within one working
                day — usually much sooner.
              </p>
            </div>
          ) : (
            <div className="rounded-[2rem] border border-ink/8 p-7 md:p-10 dark:border-bone/10">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block font-ui text-xs font-bold uppercase tracking-wider">
                    Name
                  </label>
                  <input id="c-name" className={field} placeholder="Your name" {...register("name")} />
                  {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block font-ui text-xs font-bold uppercase tracking-wider">
                    Email
                  </label>
                  <input id="c-email" type="email" className={field} placeholder="you@example.com" {...register("email")} />
                  {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="c-topic" className="mb-1.5 block font-ui text-xs font-bold uppercase tracking-wider">
                  Topic
                </label>
                <select id="c-topic" className={`${field} cursor-pointer dark:[&>option]:bg-ink`} defaultValue="" {...register("topic")}>
                  <option value="" disabled>Choose one</option>
                  <option value="piece">A question about a piece</option>
                  <option value="order">An existing order</option>
                  <option value="custom">Custom / interior layout</option>
                  <option value="trade">Trade & interior designers</option>
                  <option value="careers">Careers at the bench</option>
                </select>
                {errors.topic && <p className="mt-1 text-xs text-danger">{errors.topic.message}</p>}
              </div>
              <div className="mt-5">
                <label htmlFor="c-msg" className="mb-1.5 block font-ui text-xs font-bold uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  className={`${field} resize-none`}
                  placeholder="Tell us what you're planning — room sizes and photos welcome later."
                  {...register("message")}
                />
                {errors.message && <p className="mt-1 text-xs text-danger">{errors.message.message}</p>}
              </div>
              <Button variant="brass" size="lg" className="mt-7 w-full" onClick={onSubmit}>
                Send message
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </div>
  );
}
