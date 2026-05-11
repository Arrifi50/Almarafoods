import { Icon } from '@/components/ui/icons';
import { pillars, pick } from '@/data/site-content';
import type { Locale } from '@/types';

type PillarsSectionProps = {
  locale: Locale;
};

export function PillarsSection({ locale }: PillarsSectionProps) {
  return (
    <section className="pillars">
      <div className="pillars-inner">
        {pillars.map((pillar) => (
          <article key={pillar.titleFr} className="pillar">
            <div className="pillar-icon">
              <Icon name={pillar.icon} />
            </div>
            <div>
              <div className="pillar-title">
                {pick(locale, pillar.titleFr, pillar.titleNl)}
              </div>
              <div className="pillar-text">
                {pick(locale, pillar.textFr, pillar.textNl)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
