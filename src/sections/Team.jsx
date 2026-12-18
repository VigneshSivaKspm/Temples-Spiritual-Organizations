import { useLanguage } from '../context/LanguageContext';
import teamMembers from '../data/team';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function Team() {
  const { language, t, isTamil } = useLanguage();

  return (
    <section
      id="team"
      className="section-padding bg-soft-sand border-y border-natural-border"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={t.team.eyebrow}
          title={t.team.heading}
          subtitle={t.team.intro}
        />

        <DemoNotice message={t.team.notice} variant="ivory" className="max-w-3xl mx-auto mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {teamMembers.map((member, idx) => (
            <article
              key={member.id}
              className="rounded-[12px] bg-white border border-natural-border p-5 shadow-sm text-center flex flex-col items-center"
              data-aos="fade-up"
              data-aos-delay={idx * 45}
            >
              {/* Clearly labelled illustrative portrait emblem instead of stock photography */}
              <div
                aria-hidden="true"
                className="w-16 h-16 rounded-full bg-lotus-blush border border-antique-copper/45 flex items-center justify-center text-sacred-maroon font-display-en text-xl font-semibold mb-4"
              >
                {member.initials}
              </div>
              <h3
                className={`font-semibold text-sacred-charcoal text-base ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {member.name[language]}
              </h3>
              <p className="text-xs font-medium text-accessible-bronze mt-1">
                {member.role[language]}
              </p>
              <p
                className={`mt-2.5 text-xs sm:text-sm text-muted-stone leading-relaxed ${
                  isTamil ? 'font-body-ta' : 'font-body-en'
                }`}
              >
                {member.description[language]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
