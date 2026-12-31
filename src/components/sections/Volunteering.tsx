import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';
import { volunteering } from '@/data/resume';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { fadeUp, viewportOnce } from '@/animations/variants';

export function Volunteering() {
  return (
    <section id="volunteering" className="relative py-28">
      <div className="container-shell">
        <SectionHeading eyebrow="Community" title="Volunteering" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {volunteering.map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <Card className="flex h-full items-start gap-4">
                <HeartHandshake size={20} className="mt-0.5 shrink-0 text-accent-indigo" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-ink">{item.role}</h3>
                  <p className="mt-1 text-xs text-ink-dim">{item.organisation}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
