
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const amounts = [5, 10, 20, 50];

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Demander de l'aide", href: "/demander-de-laide" },
  { label: "Faire un don", href: "/faire-un-don" },
  { label: "Notre association", href: "/notre-association" },
  { label: "Nos engagements", href: "/nos-engagements" },
  { label: "Contact", href: "/contact" },
];

export default function FaireUnDon() {
  const [selectedAmount, setSelectedAmount] = useState(20);
  const [customAmount, setCustomAmount] = useState("");

  const displayedAmount = customAmount
    ? Number(customAmount)
    : selectedAmount;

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
                  item.href === "/faire-un-don"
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
                item.href === "/faire-un-don"
                  ? "text-[#D98159]"
                  : "text-[#254C3A]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <section className="bg-[#FFFCF7] px-5 py-16 text-center md:py-24">
        <span className="rounded-full bg-[#D9E3D8] px-4 py-2 text-xs font-bold uppercase tracking-widest">
          Ensemble, faisons la différence
        </span>

        <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Votre générosité peut{" "}
          <span className="text-[#D98159]">changer les choses.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#64766C]">
          Chaque contribution participe à notre fonds de solidarité
          commun pour soutenir les personnes confrontées à des
          difficultés financières.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-[#D98159]">
            Pourquoi donner ?
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight">
            Un geste de chacun. Un soutien pour tous.
          </h2>

          <p className="mt-5 leading-7 text-[#718076]">
            Une facture d'électricité, un loyer difficile à régler,
            des frais de santé ou une dépense indispensable imprévue :
            une difficulté financière peut toucher tout le monde.
          </p>

          <p className="mt-4 leading-7 text-[#718076]">
            Main Tendue souhaite apporter un soutien concret aux
            personnes qui en ont besoin, dans le respect de leur
            dignité et de leur situation.
          </p>

          <div className="mt-8 space-y-5">
            {[
              {
                icon: "♡",
                title: "Un fonds commun",
                description:
                  "Les contributions sont réunies dans un fonds de solidarité.",
              },
              {
                icon: "✓",
                title: "Une attribution attentive",
                description:
                  "Les demandes sont étudiées selon des critères définis et les ressources disponibles.",
              },
              {
                icon: "♧",
                title: "Une gestion transparente",
                description:
                  "L'association souhaite rendre compte de l'utilisation des fonds de manière anonymisée.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E3D8] text-2xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#718076]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#254C3A]/10 bg-[#FFFCF7] p-6 shadow-sm md:p-9">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#254C3A] text-4xl text-white">
              ♡
            </div>
            <h2 className="mt-5 text-2xl font-extrabold">
              Je souhaite faire un don
            </h2>
            <p className="mt-2 text-sm text-[#718076]">
              Chaque contribution compte, quel que soit son montant.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {amounts.map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
                className={`rounded-xl border px-5 py-4 text-lg font-extrabold transition ${
                  selectedAmount === amount && !customAmount
                    ? "border-[#254C3A] bg-[#254C3A] text-white"
                    : "border-[#254C3A]/15 bg-[#F5F0E7] hover:border-[#254C3A]"
                }`}
              >
                {amount} €
              </button>
            ))}
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold">
              Ou choisir un autre montant (€)
            </label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
              placeholder="Montant libre"
              className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-4 outline-none focus:border-[#254C3A]"
            />
          </div>

          <div className="mt-6 rounded-xl bg-[#D9E3D8] p-4 text-center">
            <p className="text-sm text-[#53665B]">
              Votre contribution envisagée
            </p>
            <p className="mt-1 text-3xl font-extrabold">
              {displayedAmount > 0 && Number.isFinite(displayedAmount)
                ? `${displayedAmount.toLocaleString("fr-FR")} €`
                : "—"}
            </p>
          </div>

          <button
            disabled
            className="mt-6 w-full cursor-not-allowed rounded-full bg-[#D98159]/50 px-6 py-4 font-bold text-white"
          >
            Faire un don — bientôt disponible
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-[#718076]">
            Le service de paiement n'est pas encore ouvert.
            Aucun paiement ne sera effectué depuis cette page.
          </p>
        </div>
      </section>

      <section className="bg-[#254C3A] px-5 py-16 text-center text-white">
        <h2 className="text-3xl font-extrabold">
          Ensemble, nous pouvons faire la différence.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
          La solidarité prend tout son sens lorsque chacun peut
          contribuer selon ses moyens.
        </p>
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
            <p className="mt-3">Personne ne devrait rester seul.</p>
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
          © 2026 Main Tendue — Projet associatif en construction.
        </div>
      </footer>
    </main>
  );
}
