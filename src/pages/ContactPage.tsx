import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageId } from '../types/greenland';
import { OFFICIAL_CONTACT } from '../data/greenlandContent';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('Demande d’informations générales');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    organization: string;
    subject: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !message.trim()) {
      setErrorMsg('Veuillez renseigner votre nom et votre message avant de valider.');
      return;
    }
    setErrorMsg('');
    setSubmittedData({
      fullName: fullName.trim(),
      organization: organization.trim(),
      subject,
      message: message.trim(),
    });
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const text = [
      `Destinataire : ${OFFICIAL_CONTACT.organizationName}`,
      `Expéditeur : ${submittedData.fullName}`,
      submittedData.organization ? `Organisation / Qualité : ${submittedData.organization}` : '',
      `Objet : ${submittedData.subject}`,
      '',
      submittedData.message,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    OFFICIAL_CONTACT.email && submittedData
      ? `mailto:${encodeURIComponent(OFFICIAL_CONTACT.email)}?subject=${encodeURIComponent(
          `[Fondation Green Hand coop CA] ${submittedData.subject}`
        )}&body=${encodeURIComponent(
          `Bonjour,\n\nNom : ${submittedData.fullName}\n${
            submittedData.organization ? `Organisation : ${submittedData.organization}\n` : ''
          }\n${submittedData.message}`
        )}`
      : undefined;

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
        <span className="text-[#1A1816]">Contact</span>
      </nav>

      <header className="max-w-3xl space-y-4 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
          Échanges &amp; Renseignements
        </p>
        <h1 className="gh-text-gradient font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          Contact
        </h1>
        <p className="text-base leading-relaxed text-[#4B5A4F] sm:text-lg">
          Prenez contact avec l’équipe de Fondation Green Hand coop CA pour toute question relative à ses œuvres caritatives, aux établissements scolaires accompagnés ou aux partenariats sociaux.
        </p>
        <div aria-hidden="true" className="gh-accent-line mt-6 h-[2px] w-28 rounded-full" />
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Official Contact Directory */}
        <section className="space-y-6 lg:col-span-5">
          <div className="space-y-6 rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white/82 via-[#FDFBF7]/76 to-[#F5F9F6]/76 p-7 shadow-xs backdrop-blur-[2px]">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#5C564E] uppercase">
                Coordonnées officielles
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1A1816]">
                {OFFICIAL_CONTACT.organizationName}
              </h2>
            </div>

            <dl className="divide-y divide-[#E5DDD0] border-t border-[#E5DDD0] text-sm">
              <div className="flex items-start gap-3 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#1A1816]">Adresse</dt>
                  <dd className="mt-0.5 text-[#5C564E]">{OFFICIAL_CONTACT.addressLabel}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#1A1816]">Courriel officiel</dt>
                  <dd className="mt-0.5 text-[#5C564E]">
                    {OFFICIAL_CONTACT.email ? (
                      <a
                        href={`mailto:${OFFICIAL_CONTACT.email}`}
                        className="break-all font-medium text-[#0F4C29] underline underline-offset-4 transition-colors hover:text-[#166534]"
                      >
                        {OFFICIAL_CONTACT.email}
                      </a>
                    ) : (
                      'Adresse électronique à compléter ultérieurement'
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#1A1816]">Téléphone</dt>
                  <dd className="mt-0.5 flex flex-col gap-1 text-[#5C564E]">
                    {OFFICIAL_CONTACT.phone ? (
                      <>
                        <a
                          href={`tel:${OFFICIAL_CONTACT.phone.replace(/\s+/g, '')}`}
                          className="font-medium text-[#0F4C29] tabular-nums underline underline-offset-4 transition-colors hover:text-[#166534]"
                        >
                          {OFFICIAL_CONTACT.phone}
                        </a>
                        {OFFICIAL_CONTACT.secondaryPhone && (
                          <a
                            href={`tel:${OFFICIAL_CONTACT.secondaryPhone.replace(/\s+/g, '')}`}
                            className="font-medium text-[#0F4C29] tabular-nums underline underline-offset-4 transition-colors hover:text-[#166534]"
                          >
                            {OFFICIAL_CONTACT.secondaryPhone}
                          </a>
                        )}
                      </>
                    ) : (
                      'Numéro officiel à compléter ultérieurement'
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C29]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#1A1816]">Disponibilité</dt>
                  <dd className="mt-0.5 text-[#5C564E]">{OFFICIAL_CONTACT.hoursLabel}</dd>
                </div>
              </div>
            </dl>

            <p className="border-t border-[#E5DDD0] pt-4 text-xs leading-relaxed text-[#5C564E]">
              {OFFICIAL_CONTACT.socialNote}
            </p>
          </div>
        </section>

        {/* Right: Structured Message Form */}
        <section className="lg:col-span-7">
          <div className="rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-white/82 to-[#FCFBF8]/76 p-7 shadow-xs backdrop-blur-[2px] sm:p-8">
            <h2 className="font-serif text-3xl font-medium text-[#1A1816]">
              Préparer un message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Rédigez votre demande ci-dessous. Une fois le formulaire validé, vous pourrez copier votre message structuré ou l’ouvrir directement dans votre messagerie à destination de{' '}
              <span className="font-medium text-[#0F4C29]">{OFFICIAL_CONTACT.email}</span>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#1A1816]"
                  >
                    Nom complet <span className="text-[#0F4C29]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#D6CEBE] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#1A1816] placeholder:text-[#5C564E]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-sm font-medium text-[#1A1816]"
                  >
                    Établissement ou organisation
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Facultatif"
                    className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#D6CEBE] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#1A1816] placeholder:text-[#5C564E]/60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#1A1816]"
                >
                  Objet de votre message
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#D6CEBE] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#1A1816]"
                >
                  <option value="Demande d’informations générales">
                    Demande d’informations générales
                  </option>
                  <option value="Partenariat éducatif ou établissement scolaire">
                    Partenariat éducatif ou établissement scolaire
                  </option>
                  <option value="Soutien à une initiative solidaire">
                    Soutien à une initiative solidaire
                  </option>
                  <option value="Autre demande institutionnelle">
                    Autre demande institutionnelle
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#1A1816]"
                >
                  Message <span className="text-[#0F4C29]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez l’objet de votre démarche..."
                  className="mt-1.5 block w-full rounded-md border border-[#D6CEBE] bg-[#FDFBF7] px-3.5 py-2.5 text-sm leading-relaxed text-[#1A1816] placeholder:text-[#5C564E]/60"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-[#B45309]">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-gradient-to-r from-[#0F4C29] to-[#1A6B3C] px-6 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-xs transition-all hover:from-[#145C32] hover:to-[#22854B] hover:shadow-md"
                >
                  Valider le message
                </motion.button>
                {submittedData && (
                  <button
                    type="button"
                    onClick={() => {
                      setFullName('');
                      setOrganization('');
                      setMessage('');
                      setSubmittedData(null);
                    }}
                    className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#5C564E] hover:text-[#1A1816]"
                  >
                    Réinitialiser
                  </button>
                )}
              </div>
            </form>

            {submittedData && (
              <div
                aria-live="polite"
                className="mt-6 space-y-4 border-t border-[#E5DDD0] pt-6"
              >
                <div className="flex items-start gap-2.5 text-sm text-[#0F4C29]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-medium">
                    Votre message a bien été préparé ({submittedData.subject}).
                  </p>
                </div>

                <div className="space-y-1 border border-[#E5DDD0] bg-[#FDFBF7] p-4 text-sm text-[#5C564E]">
                  <p>
                    <span className="font-medium text-[#1A1816]">Expéditeur :</span>{' '}
                    {submittedData.fullName}
                    {submittedData.organization ? ` (${submittedData.organization})` : ''}
                  </p>
                  <p className="whitespace-pre-line pt-1 text-[#1A1816]">
                    {submittedData.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[40px] items-center rounded-md border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1A1816] transition-colors hover:border-[#0F4C29] hover:text-[#0F4C29]"
                  >
                    {copied ? 'Message copié' : 'Copier le message'}
                  </button>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[40px] items-center rounded-md bg-[#0F4C29] px-4 py-2 text-xs font-medium text-[#FDFBF7] hover:bg-[#166534]"
                    >
                      Ouvrir dans la messagerie
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
