import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ActionCategory, PageId } from '../types/greenland';
import { CHARITY_ACTIONS } from '../data/greenlandContent';
import { MediaFrame } from '../components/MediaFrame';

interface ActionsPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTER_TABS: { id: 'all' | ActionCategory; label: string }[] = [
  { id: 'all', label: 'Toutes les actions' },
  { id: 'distributions', label: 'Distributions & Joie' },
  { id: 'rencontres', label: 'Rencontres locales' },
  { id: 'solidarite', label: 'Structures d’accueil' },
  { id: 'education', label: 'Soutien à l’éducation' },
];

export function ActionsPage({ onNavigate }: ActionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ActionCategory>('all');

  const visibleActions =
    selectedCategory === 'all'
      ? CHARITY_ACTIONS
      : CHARITY_ACTIONS.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      <nav aria-label="Fil d'Ariane" className="mb-8 flex items-center gap-2 text-xs text-[#5C564E]">
        <button
          type="button"
          onClick={() => onNavigate('accueil')}
          className="underline-offset-4 hover:text-[#0F4C29] hover:underline"
        >
          Accueil
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#1A1816]">Nos actions caritatives</span>
      </nav>

      <header className="max-w-3xl space-y-4 border-b border-[#E5DDD0] pb-8">
        <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
          Solidarité · Entraide · Présence concrète
        </p>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[#1A1816] sm:text-5xl">
          Nos actions caritatives
        </h1>
        <p className="text-base leading-relaxed text-[#5C564E] sm:text-lg">
          Découvrez comment GREENLAND agit directement auprès des établissements scolaires, des structures d’accueil et des élèves par des visites fraternelles et des remises solidaires.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E5DDD0] pb-6">
        {FILTER_TABS.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              aria-pressed={isActive}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'bg-[#0F4C29] text-[#FDFBF7]'
                  : 'border border-[#E5DDD0] bg-white text-[#5C564E] hover:border-[#0F4C29] hover:text-[#1A1816]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-10">
        {visibleActions.map((action, idx) => (
          <motion.article
            key={action.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[#E5DDD0] bg-white p-6 shadow-xs transition-shadow duration-200 hover:shadow-md sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <MediaFrame
                src={action.imageUrl}
                alt={action.imageAlt}
                aspectRatio={action.imageAspect}
                imagePosition={action.imagePosition}
              />
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C564E]">
                <span className="font-medium text-[#B45309] tabular-nums">
                  {action.index}.
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#0F4C29]">{action.categoryLabel}</span>
              </div>

              <h2 className="font-serif text-3xl font-medium text-[#1A1816]">
                {action.title}
              </h2>

              <p className="max-w-prose text-base leading-relaxed text-[#5C564E]">
                {action.summary}
              </p>

              <p className="border-t border-[#E5DDD0] pt-4 font-serif text-lg italic text-[#0F4C29]">
                {action.emotionNote}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <section className="mt-14 border border-[#E5DDD0] bg-[#F6F0E6] p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-medium text-[#1A1816]">
            Partager un élan de solidarité avec nous
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5C564E]">
            Pour poser une question ou échanger avec l’équipe de GREENLAND au sujet de nos initiatives éducatives et sociales, écrivez-nous directement.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="mt-4 inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-[#0F4C29] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[#166534] sm:mt-0"
        >
          <span>Nous contacter</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
