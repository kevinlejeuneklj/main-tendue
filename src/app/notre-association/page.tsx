
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Demander de l'aide", href: "/demander-de-laide" },
  { label: "Faire un don", href: "/faire-un-don" },
  { label: "Notre association", href: "/notre-association" },
  { label: "Nos engagements", href: "/nos-engagements" },
  { label: "Contact", href: "/contact" },
];

const values = [
  {
    number: "01",
    title: "La solidarité",
    description:
      "Nous croyons qu'un geste, même modeste, peut faire une réelle différence dans la vie d'une personne.",
  },
  {
    number: "02",
    title: "La dignité",
    description:
      "Chaque personne mérite d'être écoutée, respectée et accompagnée sans jugement.",
  },
  {
    number: "03",
    title: "L'impartialité",
    description:
      "Nous souhaitons aider les personnes selon leurs besoins et l'urgence de leur situation.",
  },
  {
    number: "04",
    title: "La transparence",
    description:
      "Les dons sont réunis dans un fonds commun et leur utilisation fait l'objet d'un suivi rigoureux.",
  },
];

export default function NotreAssociation() {
  return (
    <main className="min-h-screen bg-[#F5F0E7] text-[#254C3A]">
      <header className="sticky top-0 z-50 border-b border-[#254C3A]/10 bg-[#FFFCF7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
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

          <nav className="hidden items-center gap-5 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-bold transition hover:text-[#D98159] ${
                  item.href === "/notre-association"
                    ? "text-[#D98159]"
                    : "text-[#254C3A]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <nav className="flex gap-5 overflow-x-auto border-t border-[#254C3A]/10 px-5 py-3 lg:hidden">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 text-sm font-bold ${
                item.href === "/notre-association"
                  ? "text-[#D98159]"
                  : "text-[#254C3A]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <section className="px-6 py-24 text-center">
        <div className="mx-auto max-w-4xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9825B]">
            Qui sommes-nous ?
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Une association née d'une conviction simple.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#254C3A]/75">
            Personne ne devrait rester seul face aux difficultés de la vie.
            Main Tendue est un projet solidaire qui souhaite apporter un
            soutien concret aux personnes traversant une période financière
            difficile.
          </p>
          <div className="mt-10">
            <Link
              href="/faire-un-don"
              className="inline-flex rounded-full bg-[#254C3A] px-8 py-4 font-semibold text-white transition hover:bg-[#193729]"
            >
              Soutenir notre action
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9825B]">
              Notre mission
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Apporter une aide lorsque tout devient plus difficile.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-[#254C3A]/75">
            <p>
              Une facture imprévue, un loyer difficile à régler, des courses
              devenues trop coûteuses ou une situation d'urgence peuvent
              fragiliser n'importe qui.
            </p>
            <p>
              Notre ambition est de construire un fonds de solidarité
              permettant d'apporter, lorsque les ressources le permettent,
              une aide ponctuelle aux personnes qui en ont besoin.
            </p>
            <p>
              Nous voulons agir avec humanité, discrétion et responsabilité,
              en étudiant chaque situation individuellement.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9825B]">
              Ce qui nous guide
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Nos valeurs fondamentales
            </h2>
            <p className="mt-4 leading-7 text-[#254C3A]/70">
              Quatre principes essentiels qui guideront chacune de nos actions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-3xl border border-[#254C3A]/10 bg-white p-8"
              >
                <span className="text-sm font-bold text-[#D9825B]">
                  {value.number}
                </span>
                <h3 className="mt-4 text-xl font-bold">{value.title}</h3>
                <p className="mt-3 leading-7 text-[#254C3A]/70">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#D9E3D8] px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9825B]">
            À l'origine du projet
          </span>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Une initiative portée par deux personnes engagées.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl leading-8 text-[#254C3A]/80">
            Main Tendue est un projet fondé par Louise et Kevin, autour d'une
            même volonté : faire de la solidarité une action concrète,
            accessible et humaine.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F0E7] text-2xl font-bold">
                L
              </div>
              <h3 className="mt-5 text-xl font-bold">Louise</h3>
              <p className="mt-2 text-sm font-semibold text-[#D9825B]">
                Présidente et cofondatrice
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F0E7] text-2xl font-bold">
                K
              </div>
              <h3 className="mt-5 text-xl font-bold">Kevin</h3>
              <p className="mt-2 text-sm font-semibold text-[#D9825B]">
                Trésorier et cofondateur
              </p>
            </div>
          </div>
          <p className="mt-8 text-sm text-[#254C3A]/60">
            Le projet associatif et son organisation sont en cours de
            structuration.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Un geste de chacun. Un soutien pour tous.
          </h2>
          <p className="mt-5 leading-7 text-[#254C3A]/70">
            La solidarité commence parfois par un geste tout simple.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/faire-un-don"
              className="rounded-full bg-[#254C3A] px-8 py-4 font-semibold text-white hover:bg-[#193729]"
            >
              Faire un don
            </Link>
            <Link
              href="/demander-de-laide"
              className="rounded-full border border-[#254C3A]/20 px-8 py-4 font-semibold hover:bg-white"
            >
              Demander de l'aide
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#193D30] px-5 py-12 text-sm text-white/70">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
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
            <p className="mt-2">Personne ne devrait rester seul.</p>
          </div>

          <div>
            <p className="font-bold text-white">Navigation</p>
            <div className="mt-3 flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-bold text-white">Notre engagement</p>
            <p className="mt-3 leading-6">
              Agir avec solidarité, dignité, impartialité et transparence.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-center text-xs">
          © 2026 Main Tendue — Personne ne devrait rester seul.
        </div>
      </footer>
    </main>
  );
}
