import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { CursorSpotlight } from "./cursor-spotlight";
import { experience, profile, projects } from "./portfolio";

export default function Home() {
  return (
    <>
      <CursorSpotlight />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:px-14 lg:py-24">
        <header className="self-start lg:sticky lg:top-24">
          <Image
            src="/joseph-cano-avatar.webp"
            alt=""
            width={56}
            height={56}
            preload
            className="mb-5 rounded-full bg-subtle"
          />
          <h1 className="text-[clamp(2.6rem,5vw,3.8rem)] leading-none font-semibold tracking-[-0.065em]">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium tracking-tight">
            {profile.role}
          </p>
          <p className="mt-3 max-w-64 leading-relaxed text-muted">
            I build web apps and developer tools from Panama City.
          </p>

          <nav
            aria-label="On this page"
            className="mt-7 flex flex-wrap gap-x-5 gap-y-1 lg:mt-10 lg:flex-col lg:items-start lg:gap-1"
          >
            <a className="section-link" href="#about">
              About
            </a>
            <a className="section-link" href="#experience">
              Experience
            </a>
            <a className="section-link" href="#work">
              Selected work
            </a>
          </nav>

          <nav
            aria-label="Contact and profiles"
            className="mt-4 flex flex-wrap gap-x-5 gap-y-1 lg:mt-9"
          >
            <a className="contact-link" href={`mailto:${profile.email}`}>
              Email
            </a>
            <a className="contact-link" href={profile.github}>
              GitHub <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a className="contact-link" href={profile.linkedin}>
              LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </nav>
        </header>

        <main id="main" tabIndex={-1} className="space-y-13 lg:space-y-16">
          <section id="about" aria-labelledby="about-title">
            <h2 className="section-title" id="about-title">
              About
            </h2>
            <div className="space-y-3 text-[1.0625rem] leading-relaxed text-muted">
              <p>
                I work across the web stack, from building interfaces to writing
                the tools that support them. I use TypeScript for much of my
                public work, which ranges from web apps like GitMe to
                command-line tools for release workflows.
              </p>
              <p>
                I also build things for my community. One example is a{" "}
                <a className="inline-link" href={`${profile.github}/pension`}>
                  pension calculator for Panama
                </a>
                {
                  ", which makes it easier to see how the country's pension rules apply to you."
                }
              </p>
            </div>
          </section>

          <section id="experience" aria-labelledby="experience-title">
            <h2 className="section-title" id="experience-title">
              Experience
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {experience.map(({ name, context, description, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    className="entry-link grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 min-[540px]:grid-cols-[6.25rem_minmax(0,1fr)_auto]"
                  >
                    <span className="pt-0.5 text-xs text-muted max-[539px]:col-span-full">
                      {context}
                    </span>
                    <div>
                      <h3 className="entry-title">{name}</h3>
                      <p className="entry-description">{description}</p>
                    </div>
                    <ArrowUpRight
                      className="entry-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="work" aria-labelledby="work-title">
            <h2 className="section-title" id="work-title">
              Selected work
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {projects.map(({ name, description, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    className="entry-link flex items-start justify-between gap-4"
                  >
                    <div>
                      <h3 className="entry-title">{name}</h3>
                      <p className="entry-description">{description}</p>
                    </div>
                    <ArrowUpRight
                      className="entry-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
