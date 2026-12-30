import Image from "next/image";
import type { ReactNode } from "react";
import { Hero } from "@/components/Hero";
import { LocalClock } from "@/components/LocalClock";
import type { Entry, Profile } from "@/content/profile";
import { site } from "@/content/site";

function HomeSection({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-16 sm:mt-20">
      <div className="flex items-baseline justify-between gap-6 text-sm text-soft">
        <h2>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

function EntryItem({ name, tag, details, url, logo }: Entry) {
  return (
    <li className="flex gap-4">
      {logo && (
        <Image
          src={logo}
          alt=""
          unoptimized
          className="mt-0.5 size-10 shrink-0 rounded-lg ring-1 ring-white/15 sm:size-12 sm:rounded-[10px]"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-6">
          <h3>
            {url ? (
              <a href={url} target="_blank" rel="noreferrer" className="dotted">
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
          <p className="shrink-0 text-[13px] text-soft tabular-nums">{tag}</p>
        </div>
        {details.map((detail) => (
          <p key={detail} className="mt-1.5 max-w-[33rem] text-sm leading-[1.6] text-pretty text-soft">
            {detail}
          </p>
        ))}
      </div>
    </li>
  );
}

export function Home({ profile }: { profile: Profile }) {
  return (
    <div className="min-h-dvh overflow-clip">
    <main className="mx-auto max-w-[42rem] px-6 pt-14 pb-24 sm:pt-20">
      <Hero {...profile} />
      {profile.sections.map(({ title, entries }) => (
        <HomeSection key={title} title={title}>
          <ul className="mt-5 space-y-8">
            {entries.map((entry) => (
              <EntryItem key={entry.name} {...entry} />
            ))}
          </ul>
        </HomeSection>
      ))}
      <HomeSection title={profile.contactTitle} aside={<LocalClock cityLabel={profile.cityLabel} />}>
        <a href={`mailto:${site.email}`} className="dotted mt-5 inline-block">
          {site.email}
        </a>
        <ul className="mt-4 flex gap-6">
          {site.links.map(({ label, url }) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noreferrer" className="text-soft transition-colors hover:text-ink">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </HomeSection>
    </main>
    </div>
  );
}
