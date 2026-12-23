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
  { id: 'solidarite', label: 'Orphelinat Le Bon Berger' },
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

      <header className="max-w-3xl space-y-4 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
          Solidarité · Entraide · Présence concrète
        </p>
        <h1 className="gh-text-gradient font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          Nos actions caritatives
        </h1>
        <p className="text-base leading-relaxed text-[#4B5A4F] sm:text-lg">
          Découvrez comment Fondation Green Hand coop CA agit directement auprès des 14 écoles, de l’orphelinat Le Bon Berger et des élèves par des visites fraternelles et des remises solidaires.
        </p>
        <div aria-hidden="true" className="gh-accent-line mt-6 h-[2px] w-28 rounded-full" />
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
              className={`relative min-h-[40px] rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isActive
                  ? 'text-[#FDFBF7]'
                  : 'border border-[#E5DDD0] bg-white text-[#5C564E] hover:border-[#0F4C29] hover:text-[#0F4C29]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="actions-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] shadow-xs"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-10">
        {visibleActions.map((action, idx) => (
          <motion.article
            key={action.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
            className="gh-surface grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#D5E1D8] p-6 shadow-[0_8px_28px_-18px_rgba(11,58,32,0.18)] transition-all duration-300 hover:border-[#1B7A43]/45 hover:shadow-[0_18px_38px_-20px_rgba(11,58,32,0.28)] sm:p-8 lg:grid-cols-12"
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

      <section className="mt-14 rounded-xl border border-[#E5DDD0] bg-gradient-to-r from-[#F6F0E6]/75 via-[#FBF8F1]/72 to-[#ECF4EF]/75 p-7 backdrop-blur-[2px] sm:flex sm:items-center sm:justify-between sm:gap-8">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-medium text-[#1A1816]">
            Partager un élan de solidarité avec nous
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5C564E]">
            Pour poser une question ou échanger avec l’équipe de Fondation Green Hand coop CA au sujet de nos initiatives éducatives et sociales, écrivez-nous directement.
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('contact')}
          className="mt-4 inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md sm:mt-0"
        >
          <span>Nous contacter</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      </section>
    </div>
  );
}
