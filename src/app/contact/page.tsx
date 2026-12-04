
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Demander de l'aide", href: "/demander-de-laide" },
  { label: "Faire un don", href: "/faire-un-don" },
  { label: "Notre association", href: "/notre-association" },
  { label: "Nos engagements", href: "/nos-engagements" },
  { label: "Contact", href: "/contact" },
];

const topics = [
  {
    icon: "✉",
    title: "Une question ?",
    description:
      "Vous souhaitez en savoir plus sur Main Tendue, son fonctionnement ou ses actions ?",
  },
  {
    icon: "♥",
    title: "Devenir bénévole",
    description:
      "Vous souhaitez donner un peu de votre temps et participer à notre projet solidaire ?",
  },
  {
    icon: "🤝",
    title: "Devenir partenaire",
    description:
      "Vous représentez une entreprise, une association ou une organisation et souhaitez collaborer avec nous ?",
  },
];

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(true);
  }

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
                  item.href === "/contact"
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
                item.href === "/contact"
                  ? "text-[#D98159]"
                  : "text-[#254C3A]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9825B]">
            Restons en contact
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Chaque rencontre commence par un échange.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#254C3A]/75">
            Une question, une envie de nous rejoindre ou un projet de
            partenariat ? Nous serons heureux de découvrir votre démarche.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-3">
            {topics.map((topic) => (
              <article
                key={topic.title}
                className="rounded-3xl border border-[#254C3A]/10 bg-[#F5F0E7]/50 p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D9E3D8] text-2xl">
                  {topic.icon}
                </div>
                <h2 className="mt-6 text-xl font-bold">{topic.title}</h2>
                <p className="mt-3 leading-7 text-[#254C3A]/70">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9825B]">
              Écrivez-nous
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Nous sommes à votre écoute.
            </h2>
            <p className="mt-6 leading-8 text-[#254C3A]/75">
              Que vous souhaitiez poser une question, rejoindre notre équipe
              ou construire un projet avec nous, votre message sera important.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E3D8]">
                  ✉
                </div>
                <div>
                  <h3 className="font-bold">Contact général</h3>
                  <p className="mt-1 text-sm leading-6 text-[#254C3A]/65">
                    Notre adresse de contact officielle sera communiquée
                    prochainement.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E3D8]">
                  📍
                </div>
                <div>
                  <h3 className="font-bold">Notre implantation</h3>
                  <p className="mt-1 text-sm text-[#254C3A]/65">
                    Montpellier, France
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold">Envoyer un message</h2>
            <p className="mt-3 text-sm leading-6 text-[#254C3A]/65">
              Remplissez les champs ci-dessous pour tester notre futur
              formulaire de contact.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Prénom
                  </label>
                  <input
                    required
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      setNotice(false);
                    }}
                    placeholder="Votre prénom"
                    className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7]/50 px-4 py-3 text-sm outline-none focus:border-[#254C3A]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Nom
                  </label>
                  <input
                    required
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      setNotice(false);
                    }}
                    placeholder="Votre nom"
                    className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7]/50 px-4 py-3 text-sm outline-none focus:border-[#254C3A]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Votre adresse e-mail
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setNotice(false);
                  }}
                  placeholder="vous@exemple.fr"
                  className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7]/50 px-4 py-3 text-sm outline-none focus:border-[#254C3A]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Le sujet de votre message
                </label>
                <select
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setNotice(false);
                  }}
                  className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7]/50 px-4 py-3 text-sm outline-none focus:border-[#254C3A]"
                >
                  <option value="">Sélectionner un sujet</option>
                  <option value="Question générale">Question générale</option>
                  <option value="Devenir bénévole">Devenir bénévole</option>
                  <option value="Partenariat">Partenariat</option>
                  <option value="Faire un don">Faire un don</option>
                  <option value="Autre demande">Autre demande</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Votre message
                </label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setNotice(false);
                  }}
                  rows={5}
                  placeholder="Expliquez-nous votre demande..."
                  className="w-full resize-none rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7]/50 px-4 py-3 text-sm outline-none focus:border-[#254C3A]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#254C3A] px-6 py-4 font-bold text-white transition hover:bg-[#193D30]"
              >
                Tester le formulaire
              </button>

              {notice && (
                <div className="rounded-2xl border border-[#254C3A]/15 bg-[#D9E3D8] p-5">
                  <p className="font-bold">Merci pour votre intérêt !</p>
                  <p className="mt-2 text-sm leading-6 text-[#254C3A]/75">
                    Le formulaire fonctionne correctement, mais le service
                    d'envoi n'est pas encore activé. Votre message n'a pas été
                    transmis ni enregistré.
                  </p>
                </div>
              )}

              <p className="text-center text-xs leading-5 text-[#254C3A]/50">
                Version de test : aucune donnée n'est envoyée ou enregistrée.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-[#D9E3D8] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold">
            Et si nous faisions quelque chose ensemble ?
          </h2>
          <p className="mt-5 leading-8 text-[#254C3A]/75">
            Chaque personne, chaque compétence et chaque initiative peuvent
            contribuer à faire grandir un mouvement de solidarité.
          </p>
          <Link
            href="/notre-association"
            className="mt-8 inline-flex rounded-full bg-[#254C3A] px-8 py-4 font-semibold text-white transition hover:bg-[#193D30]"
          >
            Découvrir notre association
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
            <p className="font-bold text-white">Restons en contact</p>
            <p className="mt-3 leading-6">
              Une question, une proposition ou une envie de participer ?
              Nous serons heureux d'échanger avec vous.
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
