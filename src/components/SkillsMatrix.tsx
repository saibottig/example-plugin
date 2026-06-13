import { useTranslations } from 'next-intl';
import { Server, Cloud, Users } from 'lucide-react';

interface SkillCategoryProps {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}

function SkillCategory({ icon, title, skills }: SkillCategoryProps) {
  return (
    <div className="rounded-2xl border border-card-border bg-surface p-7">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-accent-muted border border-accent-ring flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <h3 className="font-semibold text-slate-100">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-accent-muted text-blue-300 border border-accent-ring hover:border-accent/40 hover:bg-accent/10 transition-colors duration-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsMatrix() {
  const t = useTranslations('skills');

  const categories = [
    {
      icon: <Server size={20} className="text-accent" />,
      titleKey: 'backendTitle' as const,
      skillsKey: 'backend',
    },
    {
      icon: <Cloud size={20} className="text-accent" />,
      titleKey: 'devopsTitle' as const,
      skillsKey: 'devops',
    },
    {
      icon: <Users size={20} className="text-accent" />,
      titleKey: 'leadershipTitle' as const,
      skillsKey: 'leadership',
    },
  ];

  return (
    <div id="skills" className="bg-background py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{t('heading')}</h2>
          <div className="mt-3 w-12 h-0.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map(({ icon, titleKey, skillsKey }) => (
            <SkillCategory
              key={skillsKey}
              icon={icon}
              title={t(titleKey)}
              skills={t.raw(skillsKey) as string[]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
