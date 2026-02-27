import Link from "next/link";
import { getUser } from "@/lib/session";
import { listScraps } from "@/lib/store";

export default async function Scraps() {
  const user = getUser()!;
  const scraps = await listScraps(user.nick);

  return (
    <main className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          Scraps <span className="text-fuchsia-300">PetOrkut</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Perfil", "/perfil"],
            ["Pets", "/pets"],
            ["Mensagens", "/mensagens"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-4xl mx-auto mt-6 grid md:grid-cols-[1fr_320px] gap-6">
        <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
          <h2 className="text-2xl font-extrabold">Seu mural público</h2>
          <p className="mt-2 text-white/80">
            Scraps são recados com cara de “história”. O jovem adora isso: parecer que tem passado.
          </p>

          <div className="mt-5 space-y-3">
            {scraps.length === 0 ? (
              <div className="rounded-2xl bg-black/30 border border-white/15 p-4 text-white/75">
                Ainda vazio. Manda um scrap pra si mesmo pra “inaugurar” o mural 😄
              </div>
            ) : (
              scraps.map((s) => (
                <div key={s.id} className="rounded-3xl bg-black/30 border border-white/15 p-5">
                  <div className="text-sm text-white/70">
                    <b className="text-white">{s.from}</b> deixou um scrap •{" "}
                    {new Date(s.createdAt).toLocaleString("pt-BR")}
                  </div>
                  <p className="mt-3 whitespace-pre-line">{s.text}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <aside className="rounded-3xl bg-white/10 border border-white/15 p-6 h-fit">
          <h3 className="text-xl font-bold">Enviar scrap</h3>
          <p className="text-white/75 text-sm mt-1">Escreve um recado que dá vontade de responder.</p>

          <form
            className="mt-4 space-y-3"
            action={async (formData) => {
              "use server";
              const to = String(formData.get("to") ?? "");
              const text = String(formData.get("text") ?? "");
              const { addScrap } = await import("@/lib/store");
              await addScrap(user.nick, to, text);
            }}
          >
            <input
              name="to"
              required
              placeholder="Para quem? (Nick)"
              className="w-full rounded-2xl bg-black/30 border border-white/15 px-4 py-3 outline-none focus:border-fuchsia-300"
            />
            <textarea
              name="text"
              required
              maxLength={500}
              placeholder="Seu scrap…"
              className="w-full min-h-[120px] rounded-2xl bg-black/30 border border-white/15 px-4 py-3 outline-none focus:border-cyan-300"
            />
            <button className="w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300 px-5 py-3 font-extrabold text-black hover:opacity-95">
              Enviar 💌
            </button>
          </form>

          <div className="mt-4 text-xs text-white/60">
            Dica de vício social: mande scrap elogiando algo específico. Resposta quase garantida.
          </div>
        </aside>
      </section>
    </main>
  );
}
