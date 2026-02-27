import Link from "next/link";
import { getUser } from "@/lib/session";
import { inbox } from "@/lib/store";

export default async function Mensagens() {
  const user = getUser()!;
  const msgs = await inbox(user.nick);

  return (
    <main className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          Mensagens <span className="text-cyan-300">Privadas</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Perfil", "/perfil"],
            ["Scraps", "/scraps"],
            ["Pets", "/pets"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-4xl mx-auto mt-6 grid md:grid-cols-[1fr_320px] gap-6">
        <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
          <h2 className="text-2xl font-extrabold">Sua caixa de entrada</h2>
          <p className="mt-2 text-white/80">
            Aqui é “privado”, mas ainda com estética de neon. Drama com brilho. ✨
          </p>

          <div className="mt-5 space-y-3">
            {msgs.length === 0 ? (
              <div className="rounded-2xl bg-black/30 border border-white/15 p-4 text-white/75">
                Nenhuma mensagem ainda. Manda uma pra “CyberGatinha” ou “NeonPanda” e começa o rolê.
              </div>
            ) : (
              msgs.map((m) => (
                <div key={m.id} className="rounded-3xl bg-black/30 border border-white/15 p-5">
                  <div className="text-sm text-white/70">
                    De <b className="text-white">{m.from}</b> • {new Date(m.createdAt).toLocaleString("pt-BR")}{" "}
                    {!m.read ? <span className="ml-2 text-yellow-200 font-bold">NOVA</span> : null}
                  </div>
                  <p className="mt-3 whitespace-pre-line">{m.text}</p>

                  {!m.read ? (
                    <form
                      className="mt-4"
                      action={async () => {
                        "use server";
                        const { markRead } = await import("@/lib/store");
                        await markRead(m.id);
                      }}
                    >
                      <button className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
                        Marcar como lida ✅
                      </button>
                    </form>
                  ) : null}
                </div>
              ))
            )}
          </div>
        </div>

        <aside className="rounded-3xl bg-white/10 border border-white/15 p-6 h-fit">
          <h3 className="text-xl font-bold">Enviar mensagem</h3>
          <p className="text-white/75 text-sm mt-1">Sem timidez: começa com algo curto e marcante.</p>

          <form
            className="mt-4 space-y-3"
            action={async (formData) => {
              "use server";
              const to = String(formData.get("to") ?? "");
              const text = String(formData.get("text") ?? "");
              const { sendMsg } = await import("@/lib/store");
              await sendMsg(user.nick, to, text);
            }}
          >
            <input
              name="to"
              required
              placeholder="Para quem? (Nick)"
              className="w-full rounded-2xl bg-black/30 border border-white/15 px-4 py-3 outline-none focus:border-cyan-300"
            />
            <textarea
              name="text"
              required
              maxLength={700}
              placeholder="Sua mensagem…"
              className="w-full min-h-[140px] rounded-2xl bg-black/30 border border-white/15 px-4 py-3 outline-none focus:border-fuchsia-300"
            />
            <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-yellow-300 px-5 py-3 font-extrabold text-black hover:opacity-95">
              Enviar ✨
            </button>
          </form>
        </aside>
      </section>
    </main>
  );
}
