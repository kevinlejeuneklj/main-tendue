
import Image from "next/image";
import Link from "next/link";

const categories = [
  "Logement et loyer",
  "Électricité, gaz et eau",
  "Alimentation et produits essentiels",
  "Transport indispensable",
  "Santé",
  "Téléphone et Internet",
  "Autre besoin essentiel",
];

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Demander de l'aide", href: "/demander-de-laide" },
  { label: "Faire un don", href: "/faire-un-don" },
  { label: "Notre association", href: "/notre-association" },
  { label: "Nos engagements", href: "/nos-engagements" },
  { label: "Contact", href: "/contact" },
];

export default function DemanderDeLaide() {
  return (
    <main className="min-h-screen bg-[#F5F0E7] text-[#254C3A]">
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
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-[#D98159]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/faire-un-don"
            className="hidden rounded-full bg-[#254C3A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#193D30] sm:inline-flex"
          >
            Faire un don
          </Link>
        </div>

        <nav className="flex gap-5 overflow-x-auto px-5 pb-3 text-xs font-semibold lg:hidden">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 hover:text-[#D98159]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-[#FFFCF7] px-5 py-16 text-center md:py-24">
        <span className="rounded-full bg-[#D9E3D8] px-4 py-2 text-xs font-bold uppercase tracking-widest">
          Vous n'êtes pas seul
        </span>
        <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Vous traversez une période{" "}
          <span className="text-[#D98159]">difficile ?</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#64766C]">
          Une facture imprévue, une difficulté à payer votre loyer ou une
          dépense essentielle ? Vous pouvez nous présenter votre situation.
          Chaque demande mérite d'être écoutée avec respect.
        </p>
      </section>

      {/* Les étapes */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Vous nous expliquez",
              description:
                "Présentez votre situation et le besoin pour lequel vous recherchez un soutien.",
            },
            {
              number: "02",
              title: "Nous étudions votre demande",
              description:
                "Votre situation est examinée avec attention, discrétion et impartialité.",
            },
            {
              number: "03",
              title: "Une décision collective",
              description:
                "Une éventuelle aide dépend de l'étude de votre situation et des fonds disponibles.",
            },
          ].map((item) => (
            <article
              key={item.number}
              className="rounded-3xl border border-[#254C3A]/10 bg-[#FFFCF7] p-7"
            >
              <span className="text-4xl font-extrabold text-[#E7926A]">
                {item.number}
              </span>
              <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#718076]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Engagement et formulaire */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <aside>
            <span className="text-sm font-bold uppercase tracking-widest text-[#D98159]">
              Notre engagement
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight">
              Votre situation mérite d'être entendue.
            </h2>
            <p className="mt-5 leading-7 text-[#718076]">
              Nous souhaitons accueillir les demandes sans jugement et
              étudier les situations dans leur ensemble. Une difficulté
              administrative ou l'absence de certains justificatifs ne
              doit pas automatiquement empêcher l'écoute d'une personne.
            </p>

            <div className="mt-8 rounded-3xl bg-[#D9E3D8] p-6">
              <div className="text-3xl">♡</div>
              <h3 className="mt-3 font-bold">Confidentialité et respect</h3>
              <p className="mt-2 text-sm leading-6 text-[#53665B]">
                Les informations relatives à votre situation doivent être
                traitées avec discrétion et uniquement par les personnes
                habilitées.
              </p>
            </div>
          </aside>

          <div className="rounded-3xl border border-[#254C3A]/10 bg-[#FFFCF7] p-6 shadow-sm md:p-9">
            <h2 className="text-2xl font-extrabold">Présenter une demande</h2>
            <p className="mt-2 text-sm leading-6 text-[#718076]">
              Découvrez ci-dessous les informations qui pourront être
              demandées lors de l'ouverture du service.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Votre prénom
                </label>
                <input
                  disabled
                  placeholder="Votre prénom"
                  className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Votre adresse e-mail
                </label>
                <input
                  disabled
                  type="email"
                  placeholder="exemple@email.com"
                  className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Nature du besoin
                </label>
                <select
                  disabled
                  className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70"
                >
                  <option>Sélectionner un besoin</option>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Expliquez votre situation
                </label>
                <textarea
                  disabled
                  rows={5}
                  placeholder="Décrivez votre situation et le soutien dont vous auriez besoin..."
                  className="w-full resize-none rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70"
                />
              </div>

              <div className="rounded-xl bg-[#D9E3D8] p-4 text-sm leading-6 text-[#254C3A]">
                <strong>Service en préparation</strong>
                <p className="mt-1">
                  Ce formulaire est une présentation. Aucune information
                  saisie ici n'est collectée ou transmise.
                </p>
              </div>

              <button
                disabled
                className="w-full cursor-not-allowed rounded-full bg-[#254C3A]/40 px-6 py-4 font-bold text-white"
              >
                Déposer une demande — bientôt disponible
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#193D30] px-5 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-xl bg-white p-3"
            >
              <Image
                src="/images/logo-main-tendue.png"
                alt="Main Tendue"
                width={300}
                height={116}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-sm leading-6 text-white/65">
              Personne ne devrait rester seul.
              <br />
              Un geste de chacun. Un soutien pour tous.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[#E9B99B]">Découvrir</h3>
              <Link href="/" className="text-white/70 hover:text-white">
                Accueil
              </Link>
              <Link
                href="/notre-association"
                className="text-white/70 hover:text-white"
              >
                Notre association
              </Link>
              <Link
                href="/nos-engagements"
                className="text-white/70 hover:text-white"
              >
                Nos engagements
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[#E9B99B]">Nous rejoindre</h3>
              <Link
                href="/faire-un-don"
                className="text-white/70 hover:text-white"
              >
                Faire un don
              </Link>
              <Link href="/contact" className="text-white/70 hover:text-white">
                Contact
              </Link>
              <Link
                href="/demander-de-laide"
                className="text-white/70 hover:text-white"
              >
                Demander de l'aide
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-white/50">
          © 2026 Main Tendue — Projet associatif en construction.
        </div>
      </footer>
    </main>
  );
}
