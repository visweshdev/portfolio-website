import { coreSkills, education, skillLabels } from "@/data/skills";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Sticker from "@/components/Sticker";
import Tape from "@/components/Tape";
import SplitHeading from "@/components/SplitHeading";

export default function About({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section
      id="about"
      // under the About page's own big title, skip the full top padding
      className={`relative bg-bg-raised/80 ${showHeading ? "py-20 md:py-28" : "pt-6 pb-20 md:pt-10 md:pb-28"}`}
      aria-label="About"
    >
      <div className="page-pad grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20">
        <Reveal>
          {showHeading && (
            <>
              <SectionLabel index="05" title="ABOUT" />
              <SplitHeading as="h2" className="font-display text-4xl md:text-6xl mt-5 leading-[1.02] max-w-lg">
                Systems, stories, speed.
              </SplitHeading>
            </>
          )}
          <div className="flex flex-wrap gap-2 mt-6">
            <Sticker tone="accent" rotate={-2}>SYSTEMS</Sticker>
            <Sticker tone="outline" rotate={1}>STORIES</Sticker>
            <Sticker tone="red" rotate={-1}>SPEED</Sticker>
          </div>
          <p className="mt-6 max-w-lg text-lg md:text-xl text-fg leading-relaxed">
            I&apos;m <span className="text-accent">Viswesh Kesarla</span>, a Computer Science
            undergrad at Woxsen University building backend systems and
            developer tools for AI agents.
          </p>
          <p className="mt-4 max-w-lg md:text-lg text-fg/80 leading-relaxed">
            Previously an AI/ML intern at Wipro, where I built a RAG pipeline
            over domain PDFs and prototyped agentic workflows. Lately I&apos;ve
            been shipping open-source tools like Covenant (on PyPI), ReMem, and
            RelayQueue, focusing on agent guardrails, memory, and reliable
            backend pipelines.
          </p>
          <p className="mt-4 max-w-lg md:text-lg text-fg/80 leading-relaxed">
            Away from the keyboard, I shoot street and landscape photography and
            follow Formula 1.
          </p>
          <p className="label-mono mt-6 text-fg-muted">
            HYDERABAD, INDIA · OPEN TO AI / BACKEND INTERNSHIPS &amp; COLLABORATIONS
          </p>

          <div className="mt-8 flex flex-wrap gap-2 max-w-md">
            {skillLabels.map((label, i) => (
              <Sticker key={label} rotate={(i % 3) - 1} tone={coreSkills.has(label) ? "accent" : "outline"}>
                {label}
              </Sticker>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative border border-fg-faint/30 rounded-2xl p-6 md:p-8 bg-bg">
            <div className="absolute -top-3 left-8 rotate-[2deg]">
              <Tape rotate={8} className="!left-1 !-top-2" />
              <div className="paper px-4 py-1.5">
                <p className="label-hand !text-base">education</p>
              </div>
            </div>

            <p className="label-mono mt-4">{education.school}</p>
            <h3 className="font-display text-2xl md:text-3xl mt-2 text-fg">{education.degree}</h3>
            <div className="flex gap-8 mt-5">
              <div>
                <p className="font-display text-2xl text-fg">{education.period}</p>
                <p className="label-mono !text-[9px]">DURATION</p>
              </div>
              <div>
                <p className="font-display text-2xl text-fg">{education.gpa}</p>
                <p className="label-mono !text-[9px]">GPA</p>
              </div>
            </div>
            <p className="label-mono !text-[9px] mt-6 mb-2 text-fg-subtle">RELEVANT COURSEWORK</p>
            <ul className="space-y-1.5">
              {education.coursework.map((course) => (
                <li key={course} className="text-sm text-fg-muted flex gap-2">
                  <span className="text-accent" aria-hidden="true">—</span>
                  {course}
                </li>
              ))}
            </ul>
            {education.honors.length > 0 && (
              <>
                <p className="label-mono !text-[9px] mt-6 mb-2 text-fg-subtle">HACKATHONS</p>
                <ul className="space-y-1.5">
                  {education.honors.map((item) => (
                    <li key={item} className="text-sm text-fg-muted flex gap-2">
                      <span className="text-accent" aria-hidden="true">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
