import Link from "next/link";
import { getUser } from "@/lib/session";
import { listPosts, listScraps, inbox, getPet } from "@/lib/store";

export default async function Perfil() {
  const user = getUser()!;
  const posts = (await listPosts()).filter((p) => p.nick.toLowerCase() === user.nick.toLowerCase());
  const scraps = await listScraps(user.nick);
  const msgs = await inbox(user.nick);
  const pet = await getPet(user.nick);

  return (
    <main className="min-h-screen p-6">
      <header className="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          Perfil <span className="text-fuchsia-300">{user.nick}</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Pets", "/pets"],
            ["Comunidades", "/comunidades"],
            ["Scraps", "/scraps"],
            ["Mensagens", "/mensagens"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-5xl mx-auto mt-6 grid lg:grid-cols-[340px_1fr] gap-6">
        <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
          <div className="h-24 rounded-3xl bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300" />
          <div className="mt-4 flex items-center gap-4">
            <div className="h-16 w-16 rounded-3xl bg-black/40 border border-white/15" />
            <div>
              <div className="text-2xl font-extrabold">{user.nick}</div>
              <div className="text-white/70 text-sm">{user.vibe || "Sem frase… ainda."}</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
            <div className="rounded-2xl bg-black/30 border border-white/15 p-3">
              <div className="text-xl font-extrabold">{posts.length}</div>
              <div className="text-white/70">posts</div>
            </div>
            <div className="rounded-2xl bg-black/30 border border-white/15 p-3">
              <div className="text-xl font-extrabold">{scraps.length}</div>
              <div className="text-white/70">scraps</div>
            </div>
            <div className="rounded-2xl bg-black/30 border border-white/15 p-3">
              <div className="text-xl font-extrabold">{msgs.filter((m) => !m.read).length}</div>
              <div className="text-white/70">não lidas</div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-black/30 border border-white/15 p-4 text-sm">
            <p className="font-semibold">Seu Pet</p>
            <p className="text-white/75 mt-1">
              <b>{pet.name}</b> • humor: <b>{pet.mood}</b> • lvl <b>{pet.lvl}</b>
            </p>
            <p className="text-white/65 mt-2">
              No PetOrkut, seu Pet é seu “selo social”. Quanto mais você posta e interage, mais ele cresce.
            </p>
          </div>

          <Link href="/regras" className="mt-5 block text-center rounded-2xl bg-white/10 border border-white/15 px-4 py-3 hover:bg-white/15">
            Ler Regras
          </Link>
          <Link href="/faq" className="mt-3 block text-center rounded-2xl bg-white/10 border border-white/15 px-4 py-3 hover:bg-white/15">
            FAQ gigante
          </Link>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
            <h2 className="text-xl font-bold">Mini bio (texto que prende)</h2>
            <p className="mt-2 text-white/80 leading-relaxed">
              Eu sou {user.nick}. Eu existo entre o brilho e o caos, entre nostalgia e futuro. Eu não entro pra ser comum,
              eu entro pra deixar rastro. Se você chegou até aqui, comenta um “oi” num scrap — e pronto: já virou história.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
            <h2 className="text-xl font-bold">Seus posts</h2>
            <div className="mt-4 space-y-3">
              {posts.length === 0 ? (
                <p className="text-white/70">Você ainda não postou. Corre no feed e mete um post brilhante. ✨</p>
              ) : (
                posts.map((p) => (
                  <div key={p.id} className="rounded-2xl bg-black/30 border border-white/15 p-4">
                    <div className="text-xs text-white/60">{new Date(p.createdAt).toLocaleString("pt-BR")}</div>
                    <p className="mt-2 whitespace-pre-line">{p.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
