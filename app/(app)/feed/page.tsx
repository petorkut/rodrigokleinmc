import Link from "next/link";
import { getUser } from "@/lib/session";
import { listPosts } from "@/lib/store";

export default async function Feed() {
  const user = getUser()!;
  const posts = await listPosts();

  return (
    <main className="min-h-screen p-6">
      <header className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">
            Feed do <span className="text-cyan-300">PetOrkut</span>
          </h1>
          <p className="text-white/75 mt-2">
            Logado como <b>{user.nick}</b>{" "}
            {user.vibe ? <span className="text-fuchsia-200">• {user.vibe}</span> : null}
          </p>
        </div>

        <nav className="flex flex-wrap gap-2">
          {[
            ["Perfil", "/perfil"],
            ["Pets", "/pets"],
            ["Comunidades", "/comunidades"],
            ["Scraps", "/scraps"],
            ["Mensagens", "/mensagens"],
            ["Regras", "/regras"],
            ["FAQ", "/faq"],
          ].map(([t, h]) => (
            <Link
              key={h}
              href={h}
              className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15"
            >
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-5xl mx-auto mt-6 grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
          <h2 className="text-xl font-bold">Postar no Feed</h2>
          <p className="text-sm text-white/75 mt-1">
            Dica: poste curto, com energia. O PetOrkut ama frases que brilham.
          </p>

          <form
            className="mt-4 space-y-3"
            action={async (formData) => {
              "use server";
              const text = String(formData.get("text") ?? "");
              const { addPost } = await import("@/lib/store");
              await addPost(user.nick, text);
            }}
          >
            <textarea
              name="text"
              required
              maxLength={700}
              placeholder="O que tá passando na sua cabeça agora? ✨"
              className="w-full min-h-[110px] rounded-2xl bg-black/30 border border-white/15 px-4 py-3 outline-none focus:border-cyan-300"
            />
            <button className="rounded-2xl bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300 px-5 py-3 font-extrabold text-black hover:opacity-95">
              Postar agora 🚀
            </button>
          </form>

          <div className="mt-8 space-y-4">
            {posts.map((p) => (
              <div key={p.id} className="rounded-3xl bg-black/30 border border-white/15 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-fuchsia-500 via-cyan-400 to-yellow-300" />
                    <div>
                      <div className="font-bold">{p.nick}</div>
                      <div className="text-xs text-white/60">
                        {new Date(p.createdAt).toLocaleString("pt-BR")}
                      </div>
                    </div>
                  </div>

                  <form
                    action={async () => {
                      "use server";
                      const { heartPost } = await import("@/lib/store");
                      await heartPost(p.id);
                    }}
                  >
                    <button className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
                      💖 {p.hearts}
                    </button>
                  </form>
                </div>

                <p className="mt-4 text-white/90 leading-relaxed whitespace-pre-line">{p.text}</p>

                <div className="mt-4 text-xs text-white/60">
                  A estética do PetOrkut é neon + carinho + caos organizado.
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-3xl bg-white/10 border border-white/15 p-6 h-fit">
          <h3 className="text-xl font-bold">Seu painel 0.1</h3>
          <p className="text-white/75 mt-2 text-sm">
            Aqui é onde a gente impressiona: links, textos, “missões” e sensação de mundo.
          </p>

          <div className="mt-5 space-y-3 text-sm">
            <div className="rounded-2xl bg-black/30 border border-white/15 p-4">
              <p className="font-semibold text-white">Missão do dia</p>
              <p className="text-white/75 mt-1">
                Poste algo com 1 emoji, depois mande 1 scrap pra alguém. Mesmo que seja pra “NeonPanda”.
              </p>
            </div>

            <div className="rounded-2xl bg-black/30 border border-white/15 p-4">
              <p className="font-semibold text-white">Truque social</p>
              <p className="text-white/75 mt-1">
                Pessoas jovens amam “rituais”: feed, pet, comunidade, scrap, repetir.
              </p>
            </div>

            <Link
              href="/sair"
              className="block text-center rounded-2xl bg-white/10 border border-white/15 px-4 py-3 hover:bg-white/15"
            >
              Sair
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
