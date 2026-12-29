import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Lines, Reveal } from '../animations/reveal';
import { Arrow } from '../components/Arrow';
import { site, socials } from '../data/site';

/** The studio's live Google Forms. `fields` maps our inputs to each form's own entry IDs so the answers arrive filled in. */
const googleForms = {
  website: {
    label: 'Website or software form',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdb0w8kfnToh65Ivi-BPjytsKsyWAsflR0WJlAWG0k1RhCGCw/viewform',
    fields: { name: 'entry.1403674308', email: 'entry.927418554', company: 'entry.1762623384' },
  },
  creative: {
    label: 'Design or video form',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSe2aOWYKhwBclPuCQQeWqqQwNyWbX4c5dpc8SF78fO7hziKbA/viewform',
    fields: { name: 'entry.1015126569', email: 'entry.471727786', company: 'entry.1808754181', budget: 'entry.1644280324' },
  },
  general: {
    label: 'General enquiry form',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSc5LmwmU96GtVvJ7GiP_eutq0Hp4oCIm2WaR0YovjPK3c4tvg/viewform',
    fields: { name: 'entry.1526877999', email: 'entry.1240838744' },
  },
} satisfies Record<string, { label: string; url: string; fields: Partial<Record<FieldName, string>> }>;

const services: Record<string, keyof typeof googleForms> = {
  'Website Development': 'website',
  'Custom Software Development': 'website',
  'Web Applications and SaaS': 'website',
  'UI/UX Design': 'website',
  'Graphic Design and Branding': 'creative',
  'Video Editing and Motion Graphics': 'creative',
  'Something else': 'general',
};

// Same options as the design and video form, so a choice made here carries over
const budgets = ['₹5,000 – ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹50,000', 'Custom / Discuss Later'];

type FieldName = 'name' | 'email' | 'company' | 'service' | 'budget' | 'description';
type Values = Record<FieldName, string>;

function validate(values: Values) {
  const errors: Partial<Values> = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter an email address we can reply to, like name@company.com.';
  if (!values.service) errors.service = 'Choose the service you need.';
  if (!values.description.trim()) errors.description = 'Tell us briefly what you want to build.';
  return errors;
}

function formUrl(values: Values) {
  const form = googleForms[services[values.service]];
  const params = new URLSearchParams({ usp: 'pp_url' });
  for (const [field, entry] of Object.entries(form.fields)) {
    const value = values[field as FieldName].trim();
    if (value) params.set(entry, value);
  }
  return `${form.url}?${params}`;
}

function mailUrl(values: Values) {
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || '-'}`,
    `Service: ${values.service}`,
    `Budget: ${values.budget || 'Not decided yet'}`,
    '',
    values.description,
  ].join('\r\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${values.service}`)}&body=${encodeURIComponent(body)}`;
}

function Field({ name, label, optional, error, hint, children }: { name: FieldName; label: string; optional?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="text-sm font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <div className="field-box">{children}</div>
      {hint && !error && (
        <p id={`contact-${name}-note`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`contact-${name}-note`} className="mt-2 text-sm font-medium text-[#f0aa9f]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactSection() {
  const [values, setValues] = useState<Values>({ name: '', email: '', company: '', service: '', budget: '', description: '' });
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [handedOff, setHandedOff] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const bind = (name: FieldName, required = false) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    required,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] || name === 'description' ? `contact-${name}-note` : undefined,
    onChange: (event: { target: { value: string } }) => {
      setValues({ ...values, [name]: event.target.value });
      setErrors({ ...errors, [name]: undefined });
      setHandedOff(false);
    },
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const byEmail = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email';
    if (byEmail) {
      window.location.href = mailUrl(values);
      return;
    }
    window.open(formUrl(values), '_blank', 'noopener,noreferrer');
    setHandedOff(true);
  };

  return (
    <section id="contact" className="section">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-title mb-5">
            <Lines
              lines={[
                "Let's build",
                <>
                  <span className="italic">something</span> <span className="font-sans text-[0.84em] font-medium tracking-[-0.045em]">together.</span>
                </>,
              ]}
            />
          </h2>
          <Reveal>
            <p className="max-w-[40ch] text-lead">Tell us what you have in mind. A rough idea is enough to start.</p>

            <a href={`mailto:${site.email}`} className="mt-4 inline-block break-all py-2 text-lead font-semibold">
              <span className="underline-rest">{site.email}</span>
            </a>
            <ul className="mt-1 flex flex-wrap gap-x-6">
              {socials.map(({ name, href }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium">
                    <span className="underline-grow">{name}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 max-w-sm">
              <ul>
                {Object.values(googleForms).map(({ label, url }) => (
                  <li key={label} className="border-b border-line">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center justify-between gap-4 py-2 font-medium transition-colors duration-300 hover:text-accent"
                    >
                      {label}
                      <Arrow className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <form ref={formRef} onSubmit={submit} noValidate className="glass grid gap-6 p-5 sm:p-8 lg:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="name" label="Name" error={errors.name}>
                <input type="text" autoComplete="name" {...bind('name', true)} />
              </Field>
              <Field name="email" label="Email" error={errors.email}>
                <input type="email" autoComplete="email" {...bind('email', true)} />
              </Field>
            </div>
            <Field name="company" label="Company name" optional>
              <input type="text" autoComplete="organization" {...bind('company')} />
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="service" label="Service" error={errors.service}>
                <select {...bind('service', true)}>
                  <option value="">Choose a service</option>
                  {Object.keys(services).map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </Field>
              <Field name="budget" label="Budget" optional>
                <select {...bind('budget')}>
                  <option value="">Not decided yet</option>
                  {budgets.map((budget) => (
                    <option key={budget}>{budget}</option>
                  ))}
                </select>
              </Field>
            </div>
            <Field name="description" label="About the project" error={errors.description} hint="Included when you send by email.">
              <textarea rows={3} {...bind('description', true)} className="resize-y" />
            </Field>

            <div>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <button type="submit" value="form" className="btn btn-primary group w-full sm:w-auto">
                  Continue to enquiry form
                  <Arrow className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <button type="submit" value="email" className="min-h-11 font-semibold">
                  <span className="underline-rest">Send by email</span>
                </button>
              </div>
              <div role="status">
                {handedOff && (
                  <p className="mt-6 border-l-2 border-accent pl-4">
                    <strong>One more step.</strong> Your enquiry isn't sent yet. We opened our Google Form in a new tab with your contact details filled in; finish it and press
                    Submit there. Nothing opened?{' '}
                    <a href={formUrl(values)} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">
                      Open the form
                    </a>
                  </p>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
