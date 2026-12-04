
import Link from "next/link";
import Image from "next/image";

function HeartIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}

function HandHeart({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8.5c-1.7-2.4-5.5-1.3-5.5 1.5 0 2.5 5.5 6 5.5 6s5.5-3.5 5.5-6c0-2.8-3.8-3.9-5.5-1.5Z" />
      <path d="M3 14.5 7 13l3 2h4l3-2 4 1.5-7 6H9l-6-6Z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" />
    </svg>
  );
}

function ArrowRight() {
  return <span aria-hidden="true">→</span>;
}

const steps = [
  {
    number: "01",
    title: "Vous nous contactez",
    description: "Vous nous expliquez votre situation et le besoin auquel vous faites face.",
  },
  {
    number: "02",
    title: "Votre demande est étudiée",
    description: "Notre équipe examine votre situation avec attention et confidentialité.",
  },
  {
    number: "03",
    title: "Une décision collective",
    description: "Les demandes sont évaluées selon des critères transparents et les fonds disponibles.",
  },
  {
    number: "04",
    title: "Une aide concrète",
    description: "Si votre demande est acceptée, une aide adaptée peut être mise en place.",
  },
];

const needs = [
  { icon: "⚡", title: "Facture d'énergie", description: "Électricité, gaz et eau" },
  { icon: "🏠", title: "Logement", description: "Loyer, assurance et charges" },
  { icon: "🛒", title: "Alimentation", description: "Produits essentiels du quotidien" },
  { icon: "🚍", title: "Transport", description: "Déplacements indispensables" },
  { icon: "✚", title: "Santé", description: "Dépenses essentielles de santé" },
  { icon: "📱", title: "Communication", description: "Téléphone et accès à Internet" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E7] text-[#193D30]">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#254C3A]/10 bg-[#FFFCF7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/logo-main-tendue.png"
              alt="Main Tendue — Personne ne devrait rester seul."
              width={360}
              height={140}
              priority
              className="h-14 w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-semibold lg:flex xl:gap-6 xl:text-sm">
            <Link href="/" className="transition hover:text-[#E7926A]">Accueil</Link>
            <Link href="/demander-de-laide" className="transition hover:text-[#E7926A]">Demander de l'aide</Link>
            <Link href="/faire-un-don" className="transition hover:text-[#E7926A]">Faire un don</Link>
            <Link href="/notre-association" className="transition hover:text-[#E7926A]">Notre association</Link>
            <Link href="/nos-engagements" className="transition hover:text-[#E7926A]">Nos engagements</Link>
            <Link href="/contact" className="transition hover:text-[#E7926A]">Contact</Link>
          </nav>

          <Link
            href="/demander-de-laide"
            className="hidden rounded-full bg-[#254C3A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#193D30] sm:inline-flex"
          >
            Demander de l'aide
          </Link>

          <Link
            href="/faire-un-don"
            className="rounded-full bg-[#E7926A] px-4 py-2.5 text-sm font-bold text-white md:hidden"
          >
            Faire un don
          </Link>
        </div>

        <nav className="flex gap-5 overflow-x-auto px-5 pb-3 text-xs font-semibold lg:hidden">
          <Link href="/" className="shrink-0">Accueil</Link>
          <Link href="/demander-de-laide" className="shrink-0">Demander de l'aide</Link>
          <Link href="/faire-un-don" className="shrink-0">Faire un don</Link>
          <Link href="/notre-association" className="shrink-0">Notre association</Link>
          <Link href="/nos-engagements" className="shrink-0">Nos engagements</Link>
          <Link href="/contact" className="shrink-0">Contact</Link>
        </nav>
      </header>

      {/* Hero */}
      <section id="accueil" className="relative overflow-hidden bg-[#FFFCF7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#D9E3D8] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#254C3A]">
              <HeartIcon size={15} />
              Association de solidarité
            </div>

            <h1 className="max-w-xl text-5xl font-extrabold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
              Personne ne devrait <span className="text-[#D98159]">rester seul.</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-[#53665B]">
              Une facture difficile à régler ? Une dépense imprévue ?
              La solidarité peut faire la différence. Main Tendue agit
              pour apporter un soutien concret aux personnes qui en ont besoin.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/demander-de-laide" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#254C3A] px-7 py-4 font-bold text-white shadow-lg shadow-[#254C3A]/10 transition hover:-translate-y-1 hover:bg-[#193D30]">
                <HeartIcon size={21} />
                Je demande de l'aide
              </Link>
              <Link href="/faire-un-don" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E7926A] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#D98159]">
                <HandHeart size={22} />
                Je fais un don
              </Link>
            </div>

            <p className="mt-5 text-sm text-[#718076]">
              Un geste de chacun. Un soutien pour tous.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#E9B99B]/40 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-[#D9E3D8] blur-3xl" />
            <div className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#E9B99B] via-[#F5D9C4] to-[#D9E3D8] p-8 text-center shadow-xl md:min-h-[490px]">
              <div className="absolute left-8 top-8 h-20 w-20 rounded-full border border-white/50" />
              <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full border border-white/50" />
              <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-white/60 bg-white/30 shadow-inner backdrop-blur-sm">
                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#254C3A] text-[#F5F0E7] shadow-xl">
                  <HandHeart size={100} />
                </div>
              </div>
              <p className="relative mt-8 max-w-xs text-xl font-bold leading-relaxed text-[#254C3A]">
                La solidarité commence par une main tendue.
              </p>
              <span className="relative mt-2 text-sm text-[#53665B]">Ensemble, faisons la différence.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="border-y border-[#254C3A]/10 bg-[#F5F0E7]">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-9 md:grid-cols-3 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="text-[#254C3A]"><ShieldIcon /></div>
            <div>
              <h3 className="font-bold">Une aide encadrée</h3>
              <p className="mt-1 text-sm text-[#718076]">Des demandes étudiées avec attention</p>
            </div>
          </div>
          <div className="flex items-center gap-4 md:border-x md:border-[#254C3A]/10 md:px-8">
            <div className="text-[#254C3A]"><PeopleIcon /></div>
            <div>
              <h3 className="font-bold">Un fonds commun</h3>
              <p className="mt-1 text-sm text-[#718076]">La solidarité mise en commun</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-[#254C3A]"><HeartIcon size={32} /></div>
            <div>
              <h3 className="font-bold">Confidentialité</h3>
              <p className="mt-1 text-sm text-[#718076]">Respect et discrétion à chaque étape</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#FFFCF7] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D98159]">Un parcours simple</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Comment ça marche ?</h2>
            <p className="mt-5 leading-7 text-[#718076]">
              Chaque demande est considérée avec sérieux, respect et bienveillance.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative rounded-3xl border border-[#254C3A]/10 bg-[#F5F0E7] p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="text-4xl font-extrabold text-[#E7926A]">{step.number}</span>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#718076]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Needs */}
      <section className="bg-[#F5F0E7] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D98159]">Un soutien concret</span>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Des besoins réels,<br />des aides concrètes.</h2>
            </div>
            <p className="max-w-md leading-7 text-[#718076]">
              Nous souhaitons soutenir les personnes confrontées à des difficultés
              financières, en donnant la priorité aux situations les plus urgentes.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {needs.map((need) => (
              <div key={need.title} className="flex items-center gap-5 rounded-2xl border border-[#254C3A]/10 bg-[#FFFCF7] p-6 transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F5F0E7] text-2xl">{need.icon}</div>
                <div>
                  <h3 className="font-bold">{need.title}</h3>
                  <p className="mt-1 text-sm text-[#718076]">{need.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-[#254C3A] px-5 py-20 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div className="max-w-2xl">
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <HeartIcon size={30} />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E9B99B]">Main Tendue</span>
            </div>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">
              Un geste de chacun.<br />Un soutien pour tous.
            </h2>
            <p className="mt-4 text-white/75">
              Chaque contribution participe à un élan de solidarité collectif.
            </p>
          </div>
          <Link href="/faire-un-don" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#E7926A] px-8 py-4 font-bold text-white transition hover:bg-[#D98159]">
            Faire un don <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Association */}
      <section id="association" className="bg-[#FFFCF7] px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D98159]">Qui sommes-nous ?</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">La solidarité, tout simplement.</h2>
            <p className="mt-6 leading-8 text-[#718076]">
              Main Tendue est un projet associatif fondé sur une conviction :
              personne ne devrait avoir à affronter seul une difficulté financière.
              Notre ambition est de mobiliser les élans de générosité pour apporter
              un soutien humain et concret.
            </p>
            <Link href="/notre-association" className="mt-7 inline-flex items-center gap-2 font-bold text-[#254C3A] hover:text-[#D98159]">
              En savoir plus <ArrowRight />
            </Link>
          </div>
          <div className="rounded-[2rem] bg-[#D9E3D8] p-10 md:p-14">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#254C3A] text-white">
              <HandHeart size={48} />
            </div>
            <h3 className="mt-8 text-2xl font-extrabold">Notre engagement</h3>
            <p className="mt-4 leading-7 text-[#53665B]">
              Agir avec dignité, impartialité, confidentialité et transparence.
              Chaque situation mérite d'être écoutée.
            </p>
            <Link href="/nos-engagements" className="mt-6 inline-flex items-center gap-2 font-bold text-[#254C3A] hover:text-[#D98159]">
              Découvrir nos engagements <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#193D30] px-5 py-12 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="inline-block rounded-xl bg-white p-2">
              <Image
                src="/images/logo-main-tendue.png"
                alt="Main Tendue"
                width={300}
                height={115}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-white/65">
              Personne ne devrait rester seul.<br />
              Un geste de chacun. Un soutien pour tous.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-[#E9B99B]">Découvrir</h4>
              <Link href="/" className="text-white/70 hover:text-white">Accueil</Link>
              <Link href="/notre-association" className="text-white/70 hover:text-white">Notre association</Link>
              <Link href="/nos-engagements" className="text-white/70 hover:text-white">Nos engagements</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-[#E9B99B]">Agir avec nous</h4>
              <Link href="/demander-de-laide" className="text-white/70 hover:text-white">Demander de l'aide</Link>
              <Link href="/faire-un-don" className="text-white/70 hover:text-white">Faire un don</Link>
              <Link href="/contact" className="text-white/70 hover:text-white">Contact</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-xs text-white/50">
          © 2026 Main Tendue — Projet associatif en construction.
        </div>
      </footer>
    </main>
  );
}
