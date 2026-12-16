import { useState } from 'react';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import { PageId } from '../types/greenland';
import { REACH_SUMMARY, SCHOOLS_DIRECTORY } from '../data/greenlandContent';

interface SchoolsPageProps {
  onNavigate: (page: PageId) => void;
}

export function SchoolsPage({ onNavigate }: SchoolsPageProps) {
  const [locationFilter, setLocationFilter] = useState<string>('Toutes');

  const filterOptions = ['Toutes', 'Basse', 'Bafoussam', 'Souza', 'Structure d’accueil'];

  const visibleSchools = SCHOOLS_DIRECTORY.filter((school) => {
    if (locationFilter === 'Toutes') return true;
    return school.location === locationFilter;
  });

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
        <span className="text-[#1A1816]">Nos écoles</span>
      </nav>

      <header className="max-w-3xl space-y-4 border-b border-[#E5DDD0] pb-8">
        <p className="text-xs font-medium tracking-wider text-[#B45309] uppercase">
          Éducation · Établissements et structures visités
        </p>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[#1A1816] sm:text-5xl">
          Nos écoles et structures d’accueil
        </h1>
        <p className="text-base leading-relaxed text-[#5C564E] sm:text-lg">
          {REACH_SUMMARY.monthlySummary}
        </p>
      </header>

      {/* Location filter */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E5DDD0] pb-6">
        {filterOptions.map((opt) => {
          const isActive = locationFilter === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setLocationFilter(opt)}
              aria-pressed={isActive}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'bg-[#0F4C29] text-[#FDFBF7]'
                  : 'border border-[#E5DDD0] bg-white text-[#5C564E] hover:border-[#0F4C29] hover:text-[#1A1816]'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Text-only institutional ledger (no unmatched images attached to school names) */}
      <div className="mt-10 divide-y divide-[#E5DDD0] rounded-xl border border-[#E5DDD0] bg-white px-6 sm:px-8">
        {visibleSchools.map((school) => (
          <article
            key={school.id}
            className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center"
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
                    <span>
                      {school.reachedCount} {school.reachedUnit}
                    </span>
                  </p>
                  {school.boysCount !== undefined && school.girlsCount !== undefined && (
                    <p className="text-sm text-[#5C564E] tabular-nums">
                      {school.boysCount} garçons · {school.girlsCount} filles
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm font-medium text-[#5C564E]">
                  Établissement visité à {school.location}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Link to Gallery for all field photos & videos */}
      <section className="mt-12 flex flex-col justify-between gap-6 rounded-xl border border-[#E5DDD0] bg-[#F6F0E6] p-7 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-medium text-[#1A1816]">
            Découvrir les moments vécus en images
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5C564E]">
            Retrouvez l’ensemble des photographies et des vidéos tournées lors de nos visites dans la rubrique Galerie.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('galerie')}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#0F4C29] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[#166534]"
        >
          <span>Ouvrir la Galerie</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
