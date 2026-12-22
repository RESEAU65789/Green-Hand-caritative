import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import { PageId } from '../types/greenland';
import { REACH_SUMMARY, SCHOOLS_DIRECTORY } from '../data/greenlandContent';
import { SchoolsCollageFrame } from '../components/SchoolsCollageFrame';

interface SchoolsPageProps {
  onNavigate: (page: PageId) => void;
}

export function SchoolsPage({ onNavigate }: SchoolsPageProps) {
  const [locationFilter, setLocationFilter] = useState<string>('Toutes');

  const filterOptions = [
    'Toutes',
    'Bafoussam',
    'Basse',
    'Bakassa',
    'Souza',
    'Miang',
    'Orphelinat',
  ];

  const visibleSchools = SCHOOLS_DIRECTORY.filter((school) => {
    if (locationFilter === 'Toutes') return true;
    return school.location === locationFilter;
  });

  const totalEffectif = visibleSchools.reduce(
    (sum, school) => sum + (school.reachedCount ?? 0),
    0
  );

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
        <span className="text-[#1A1816]">Écoles et orphelinat</span>
      </nav>

      <header className="max-w-3xl space-y-4 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
          Éducation &amp; Solidarité · 12 écoles et l’orphelinat Le Bon Berger
        </p>
        <h1 className="gh-text-gradient font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          Écoles et orphelinat
        </h1>
        <p className="text-base leading-relaxed text-[#4B5A4F] sm:text-lg">
          {REACH_SUMMARY.monthlySummary}
        </p>
        <div aria-hidden="true" className="gh-accent-line mt-6 h-[2px] w-28 rounded-full" />
      </header>

      {/* Single rectangular photo frame illustrating all visited schools & orphanage collectively */}
      <section className="mt-10">
        <SchoolsCollageFrame />
      </section>

      {/* Location filter with gliding gradient indicator */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E5DDD0] pb-6">
        {filterOptions.map((opt) => {
          const isActive = locationFilter === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setLocationFilter(opt)}
              aria-pressed={isActive}
              className={`relative min-h-[40px] rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isActive
                  ? 'text-[#FDFBF7]'
                  : 'border border-[#E5DDD0] bg-white text-[#5C564E] hover:border-[#0F4C29] hover:text-[#0F4C29]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="schools-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] shadow-xs"
                />
              )}
              <span className="relative z-10">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic text-only summary */}
      <div className="mt-8 flex flex-col justify-between gap-3 rounded-xl border border-[#D8E5DC] bg-gradient-to-r from-[#EFF6F2] via-[#FDFBF7] to-[#FBF5E9] px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
            {locationFilter === 'Toutes'
              ? '12 écoles et orphelinat Le Bon Berger'
              : `Secteur : ${locationFilter}`}
          </p>
          <p className="mt-1 font-serif text-xl font-medium text-[#1A1816] sm:text-2xl">
            {locationFilter === 'Toutes'
              ? '12 écoles et 1 orphelinat (Le Bon Berger)'
              : `${visibleSchools.length} ${
                  visibleSchools.length > 1 ? 'établissements' : 'établissement'
                }`}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-medium tracking-wider text-[#5C564E] uppercase">
            Effectif cumulé
          </p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#0F4C29] tabular-nums sm:text-3xl">
            {totalEffectif.toLocaleString('fr-FR')} enfants et élèves
          </p>
        </div>
      </div>

      {/* Text-only institutional ledger */}
      <div className="mt-8 divide-y divide-[#E5DDD0] overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-b from-white to-[#FCFBF8] shadow-xs">
        {visibleSchools.map((school, idx) => (
          <motion.article
            key={school.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.03 }}
            className="flex flex-col justify-between gap-4 px-6 py-7 transition-all duration-200 hover:bg-gradient-to-r hover:from-[#EFF6F2] hover:to-transparent sm:flex-row sm:items-center sm:px-8"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C564E]">
                <span className="font-medium text-[#B45309] tabular-nums">
                  {school.index}.
                </span>
                <span aria-hidden="true">·</span>
                <span>{school.typeLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#0F4C29]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{school.location}</span>
                </span>
              </div>

              <h2 className="font-serif text-2xl font-medium text-[#1A1816] sm:text-3xl">
                {school.name}
              </h2>
            </div>

            <div className="sm:text-right">
              {school.reachedCount !== undefined ? (
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-[#0F4C29] tabular-nums sm:text-3xl">
                    <Users className="h-4 w-4 shrink-0 sm:hidden" aria-hidden="true" />
                    <span>Effectif : {school.reachedCount}</span>
                  </p>
                  <p className="text-xs text-[#5C564E] uppercase tracking-wider">
                    {school.reachedUnit}
                  </p>
                </div>
              ) : (
                <p className="text-sm font-medium text-[#5C564E]">
                  Établissement visité à {school.location}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Link to Gallery for all field photos & videos */}
      <section className="mt-12 flex flex-col justify-between gap-6 rounded-xl border border-[#E5DDD0] bg-gradient-to-r from-[#F6F0E6] via-[#FBF8F1] to-[#ECF4EF] p-7 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-medium text-[#1A1816]">
            Découvrir les moments vécus en images
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5C564E]">
            Retrouvez l’ensemble des photographies et des vidéos tournées lors de nos visites dans la rubrique Galerie.
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('galerie')}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
        >
          <span>Ouvrir la Galerie</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      </section>
    </div>
  );
}
