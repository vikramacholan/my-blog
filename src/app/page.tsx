import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { profile } from '@/data/profile';

const title = `${profile.name} | ${profile.title}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: profile.description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: profile.description,
    type: 'profile',
    url: '/',
    siteName: 'Viklab',
  },
  twitter: { card: 'summary_large_image', title, description: profile.description },
};

function Technologies({ items }: { items: readonly string[] }) {
  return (
    <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2 text-sm text-gray-700">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-gray-100 px-2.5 py-1">{item}</li>
      ))}
    </ul>
  );
}

const emailHref = `mailto:${profile.email}`;
const primaryAction = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600';
const secondaryAction = 'inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-900 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600';

export default function Home() {
  return (
    <article className="mx-auto w-full max-w-5xl space-y-12 px-5 py-8 sm:px-8 sm:py-12 xl:px-12">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.title,
        description: profile.description,
        url: profile.url,
        sameAs: [profile.linkedin],
        knowsAbout: ['SitecoreAI', 'Sitecore XM Cloud', 'Microsoft Azure', '.NET', 'Next.js'],
      }} />

      <header className="rounded-2xl border border-gray-200 border-t-4 border-t-indigo-600 bg-white p-6 sm:p-8">
        <p className="text-sm font-semibold text-indigo-600">{profile.availability}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">{profile.name}</h1>
        <p className="mt-3 text-xl font-semibold text-gray-900 sm:text-2xl">{profile.title}</p>
        <p className="mt-1 font-medium text-indigo-600">{profile.focus}</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">{profile.summary}</p>
        <p className="mt-3 text-sm text-gray-600">{profile.location}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={emailHref} className={primaryAction}>Discuss a contract</a>
          <a href={profile.resumePath} download="Vikramacholan-Kandasamy-Resume.pdf" className={secondaryAction}>
            Download resume (PDF)
          </a>
          <a href={profile.linkedin} className={secondaryAction}>LinkedIn</a>
        </div>
        <dl className="mt-8 grid gap-4 border-t border-gray-200 pt-5 sm:grid-cols-3">
          {profile.stats.map(({ label, value }) => (
            <div className="flex flex-col-reverse gap-1" key={label}>
              <dt className="text-sm text-gray-700">{label}</dt>
              <dd className="text-3xl font-bold tabular-nums text-indigo-600">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section aria-labelledby="services">
        <h2 id="services" className="text-2xl font-bold text-gray-900">How I help partner teams</h2>
        <ul className="mt-4 grid gap-3">
          {profile.services.map(({ title, description, technologies }) => (
            <li key={title} className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-gray-700">{description}</p>
              <Technologies items={technologies} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="outcomes">
        <h2 id="outcomes" className="text-2xl font-bold text-gray-900">Delivery outcomes</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {profile.impacts.map(({ title, description }) => (
            <li key={title} className="border-l-2 border-indigo-600 py-1 pl-4">
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-gray-700">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="engagements">
        <h2 id="engagements" className="text-2xl font-bold text-gray-900">Selected engagements</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {profile.engagements.map(({ client, focus, contribution, technologies, website }) => (
            <li key={client} className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-gray-900">
                {website ? <a href={website} className="underline decoration-gray-300 underline-offset-4 hover:decoration-indigo-600">{client}</a> : client}
              </h3>
              <p className="mt-1 text-sm font-semibold text-indigo-600">{focus}</p>
              <p className="mt-3 leading-relaxed text-gray-700">{contribution}</p>
              <Technologies items={technologies} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience" className="text-2xl font-bold text-gray-900">Career history</h2>
        <ol className="mt-3 divide-y divide-gray-200">
          {profile.experience.map(({ employer, role, period }) => (
            <li key={employer} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
              <div>
                <h3 className="font-semibold text-gray-900">{employer}</h3>
                <p className="text-sm text-gray-700">{role}</p>
              </div>
              <p className="text-sm tabular-nums text-gray-600">{period}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="credentials">
        <h2 id="credentials" className="text-2xl font-bold text-gray-900">Certifications and education</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
          {[...profile.certifications, ...profile.education].map((credential) => (
            <li key={credential}>{credential}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact" className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 id="contact" className="text-2xl font-bold text-gray-900">Work with me</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">
          Planning a migration, reviewing an architecture, or looking for hands-on help with delivery?
          Share the platform, scope, and where your team needs support.
        </p>
        <a href={emailHref} className="mt-4 inline-block max-w-full break-all font-semibold text-indigo-600 underline underline-offset-4 hover:text-indigo-800">
          {profile.email}
        </a>
      </section>
    </article>
  );
}
