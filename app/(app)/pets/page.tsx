import Link from "next/link";
import { getUser } from "@/lib/session";
import { getPet } from "@/lib/store";

export default async function Pets() {
  const user = getUser()!;
  const pet = await getPet(user.nick);

  return (
    <main className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          Pets <span className="text-yellow-200">do PetOrkut</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Perfil", "/perfil"],
            ["Scraps", "/scraps"],
            ["Mensagens", "/mensagens"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-4xl mx-auto mt-6 grid md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
          <h2 className="text-2xl font-extrabold">Seu Pet</h2>
          <p className="mt-2 text-white/80">
            Seu Pet é um “avatar emocional”. Quanto mais você interage, mais ele evolui.
          </p>

          <div className="mt-5 rounded-3xl bg-black/30 border border-white/15 p-6">
            <div className="h-20 rounded-3xl bg-gradient-to-r from-yellow-300 via-fuchsia-400 to-cyan-300" />
            <div className="mt-4">
              <div className="text-3xl font-extrabold">{pet.name}</div>
              <div className="text-white/70 mt-1">
                humor: <b>{pet.mood}</b> • nível: <b>{pet.lvl}</b> • xp: <b>{pet.xp}/50</b>
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                “Eu sou {pet.name}. Eu sinto quando você some. Eu brilho quando você aparece. Eu cresço quando você cria laços.”
              </p>
            </div>

            <form
              className="mt-4"
              action={async () => {
                "use server";
                const { feedPet } = await import("@/lib/store");
                await feedPet(user.nick);
              }}
            >
              <button className="w-full rounded-2xl bg-gradient-to-r from-yellow-300 via-fuchsia-400 to-cyan-300 px-5 py-3 font-extrabold text-black hover:opacity-95">
                Dar comida ( +XP ) 🍬
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-3xl bg-white/10 border border-white/15 p-6">
          <h2 className="text-2xl font-extrabold">Guia rápido (texto que prende)</h2>
          <div className="mt-4 space-y-3 text-white/80 leading-relaxed">
            <p>
              No PetOrkut, pets não são “só enfeite”. Eles são a sua narrativa viva:
              o humor muda, o nível sobe, e todo mundo vê que você está presente.
            </p>
            <p>
              Ritual recomendado (pra viciar no bom sentido):
              <b> Feed → Pet → Comunidade → Scrap → repetir.</b>
            </p>
            <p>
              A 0.1 tem propósito: provar a estética, o fluxo e a sensação de mundo.
              Quando o público jovem sentir que “tem vida aqui”, a gente evolui pra 0.2.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
