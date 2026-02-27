import Link from "next/link";

const COMMS = [
  { name: "Eu Vivi o Orkut", desc: "Nostalgia com neon. Relatos, memes leves e lembranças." },
  { name: "Pets Fofos & Caóticos", desc: "Aqui a regra é: seu pet é sua personalidade." },
  { name: "Geração Neon", desc: "Moda, estética, música, visual, vibe e brilho." },
  { name: "Cérebros Online", desc: "Textos, ideias, projetos, criatividade e planos." },
  { name: "Drama & Glitter", desc: "Desabafos curtinhos, apoio e frases marcantes." },
];

export default function Comunidades() {
  return (
    <main className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          Comunidades <span className="text-cyan-300">PetOrkut</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Perfil", "/perfil"],
            ["Pets", "/pets"],
            ["Scraps", "/scraps"],
            ["Mensagens", "/mensagens"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-4xl mx-auto mt-6 rounded-3xl bg-white/10 border border-white/15 p-6">
        <h2 className="text-2xl font-extrabold">Escolha seu lugar no mundo</h2>
        <p className="mt-2 text-white/80">
          Comunidades são o motor da rede social. Mesmo na 0.1, a sensação precisa ser: “tem vida aqui”.
        </p>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {COMMS.map((c) => (
            <div key={c.name} className="rounded-3xl bg-black/30 border border-white/15 p-5">
              <div className="text-xl font-extrabold">{c.name}</div>
              <p className="mt-2 text-white/75 leading-relaxed">{c.desc}</p>
              <button className="mt-4 w-full rounded-2xl bg-white/10 border border-white/15 px-4 py-3 hover:bg-white/15">
                Entrar (visual) ✨
              </button>
              <p className="mt-3 text-xs text-white/60">
                (0.1) Em breve: tópicos reais, moderação, ranking e destaques.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
