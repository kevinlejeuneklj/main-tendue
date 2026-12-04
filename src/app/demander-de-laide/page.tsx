
const categories = [
  "Logement et loyer",
  "Électricité, gaz et eau",
  "Alimentation et produits essentiels",
  "Transport indispensable",
  "Santé",
  "Téléphone et Internet",
  "Autre besoin essentiel",
];

export default function DemanderDeLaide() {
  return (
    <main className="min-h-screen bg-[#F5F0E7] text-[#254C3A]">
      <header className="border-b border-[#254C3A]/10 bg-[#FFFCF7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#254C3A] text-2xl text-white">
              ♡
            </div>
            <span className="text-xl font-extrabold leading-tight">
              Main<br />Tendue
            </span>
          </a>
          <a href="/" className="text-sm font-bold hover:text-[#D98159]">
            ← Retour à l'accueil
          </a>
        </div>
      </header>

      <section className="bg-[#FFFCF7] px-5 py-16 text-center md:py-24">
        <span className="rounded-full bg-[#D9E3D8] px-4 py-2 text-xs font-bold uppercase tracking-widest">
          Vous n'êtes pas seul
        </span>
        <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Vous traversez une période <span className="text-[#D98159]">difficile ?</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#64766C]">
          Une facture imprévue, une difficulté à payer votre loyer ou une
          dépense essentielle ? Vous pouvez nous présenter votre situation.
          Chaque demande mérite d'être écoutée avec respect.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Vous nous expliquez",
              description: "Présentez votre situation et le besoin pour lequel vous recherchez un soutien.",
            },
            {
              number: "02",
              title: "Nous étudions votre demande",
              description: "Votre situation est examinée avec attention, discrétion et impartialité.",
            },
            {
              number: "03",
              title: "Une décision collective",
              description: "Une éventuelle aide dépend de l'étude de votre situation et des fonds disponibles.",
            },
          ].map((item) => (
            <article key={item.number} className="rounded-3xl border border-[#254C3A]/10 bg-[#FFFCF7] p-7">
              <span className="text-4xl font-extrabold text-[#E7926A]">{item.number}</span>
              <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#718076]">{item.description}</p>
            </article>
          ))}
        </div>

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
                <label className="mb-2 block text-sm font-semibold">Votre prénom</label>
                <input disabled placeholder="Votre prénom" className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Votre adresse e-mail</label>
                <input disabled type="email" placeholder="exemple@email.com" className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Nature du besoin</label>
                <select disabled className="w-full rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70">
                  <option>Sélectionner un besoin</option>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Expliquez votre situation</label>
                <textarea disabled rows={5} placeholder="Décrivez votre situation et le soutien dont vous auriez besoin..." className="w-full resize-none rounded-xl border border-[#254C3A]/15 bg-[#F5F0E7] px-4 py-3 text-sm opacity-70" />
              </div>

              <div className="rounded-xl bg-[#D9E3D8] p-4 text-sm leading-6 text-[#254C3A]">
                <strong>Service en préparation</strong>
                <p className="mt-1">
                  Ce formulaire est une présentation. Aucune information
                  saisie ici n'est collectée ou transmise.
                </p>
              </div>

              <button disabled className="w-full cursor-not-allowed rounded-full bg-[#254C3A]/40 px-6 py-4 font-bold text-white">
                Déposer une demande — bientôt disponible
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#193D30] px-5 py-10 text-center text-sm text-white/70">
        <p className="font-bold text-white">Main Tendue</p>
        <p className="mt-2">Personne ne devrait rester seul.</p>
        <a href="/" className="mt-4 inline-block underline">Retour à l'accueil</a>
        <p className="mt-6 text-xs">© 2026 Main Tendue — Projet associatif en construction.</p>
      </footer>
    </main>
  );
}
