import { techStack } from '@/data/resume';
import { getSkillIcon } from '@/data/skillIcons';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function TechStack() {
  const loopStack = [...techStack, ...techStack];

  return (
    <section className="relative overflow-hidden py-24">
      <div className="container-shell">
        <SectionHeading eyebrow="Toolbox" title="Tech stack" align="center" />
      </div>

      <div className="relative mt-12 flex overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 motion-reduce:hidden bg-gradient-to-r from-canvas to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 motion-reduce:hidden bg-gradient-to-l from-canvas to-transparent" />
        {/* The list is rendered twice and moves left by exactly half its width, so the loop is seamless.
            Spacing is a margin on every item, not a gap, to keep both halves equal. With reduced motion
            the list wraps in place and the second copy is hidden. */}
        <div className="flex w-max shrink-0 animate-marquee whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:shrink motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4">
          {loopStack.map((tech, i) => {
            const Icon = getSkillIcon(tech);
            return (
              <span
                key={`${tech}-${i}`}
                aria-hidden={i >= techStack.length || undefined}
                className={`${i >= techStack.length ? 'motion-reduce:hidden' : ''} mr-4 flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 font-mono text-sm text-ink-dim`}
              >
                <Icon size={15} className="text-ink-faint" />
                {tech}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
