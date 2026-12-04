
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

const commitments = [
  {
    number: "01",
    title: "L'utilisation responsable des dons",
    description:
      "Les contributions sont destinées à un fonds commun de solidarité. Elles ne sont pas réservées à une personne désignée par un donateur. Leur utilisation dépend des besoins évalués et des ressources disponibles.",
  },
  {
    number: "02",
    title: "Des décisions étudiées collectivement",
    description:
      "Les demandes d'aide ont vocation à être examinées selon des critères objectifs : urgence, situation financière, nature de la dépense et conséquences en l'absence de soutien.",
  },
  {
    number: "03",
    title: "Le respect de la confidentialité",
    description:
      "Les situations personnelles sont traitées avec discrétion. Les informations recueillies doivent être limitées à ce qui est nécessaire et leur accès réservé aux personnes autorisées.",
  },
  {
    number: "04",
    title: "La transparence financière",
    description:
      "Nous souhaitons rendre compte de l'utilisation des ressources grâce à un suivi financier rigoureux et à des bilans présentant des données globales et anonymisées.",
  },
  {
    number: "05",
    title: "L'impartialité",
    description:
      "Chaque situation doit être considérée avec humanité, sans jugement ni discrimination. Les décisions doivent reposer sur les besoins et les règles de l'association.",
  },
  {
    number: "06",
    title: "La prévention des conflits d'intérêts",
    description:
      "Toute personne participant à une décision concernant un proche ou une situation dans laquelle elle a un intérêt personnel doit le signaler et ne pas prendre part à cette décision.",
  },
];

export default function NosEngagements() {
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
                  item.href === "/nos-engagements"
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
                item.href === "/nos-engagements"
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
            Nos principes
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            La confiance se construit par les actes.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#254C3A]/75">
            La solidarité ne se limite pas à apporter une aide. Elle implique
            aussi de respecter les personnes, de gérer les dons avec
            responsabilité et d'agir avec transparence.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Six engagements qui guident notre action
            </h2>
            <p className="mt-4 leading-7 text-[#254C3A]/70">
              Des principes destinés à encadrer le fonctionnement de
              l'association et ses futures actions solidaires.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {commitments.map((item) => (
              <article
                key={item.number}
                className="rounded-3xl border border-[#254C3A]/10 bg-[#F5F0E7]/50 p-8"
              >
                <span className="text-sm font-bold text-[#D9825B]">
                  ENGAGEMENT {item.number}
                </span>
                <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                <p className="mt-4 leading-7 text-[#254C3A]/70">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#D9E3D8] p-8 text-center md:p-14">
          <h2 className="text-3xl font-bold">
            Chaque don compte. Chaque euro mérite d'être respecté.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#254C3A]/75">
            Notre ambition est de construire une association digne de
            confiance, dans laquelle la solidarité s'accompagne d'une gestion
            sérieuse et responsable.
          </p>
          <Link
            href="/faire-un-don"
            className="mt-8 inline-flex rounded-full bg-[#254C3A] px-8 py-4 font-semibold text-white transition hover:bg-[#193729]"
          >
            Découvrir comment soutenir le projet
          </Link>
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
            <p className="font-bold text-white">Nos engagements</p>
            <p className="mt-3 leading-6">
              Solidarité, dignité, impartialité, confidentialité et
              transparence dans chacune de nos actions.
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
