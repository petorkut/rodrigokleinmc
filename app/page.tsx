import Link from "next/link";
import { BRAND, LORE, HOME_BULLETS } from "@/lib/text";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="rounded-[28px] p-[1px] bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300 shadow-2xl">
          <div className="rounded-[27px] bg-black/55 backdrop-blur-xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15">
                  <span className="text-sm opacity-90">0.1 • neon social • feito pra impressionar</span>
                </div>
                <h1 className="mt-4 text-5xl md:text-6xl font-extrabold tracking-tight">
                  <span className="bg-gradient-to-r from-fuchsia-400 via-cyan-300 to-yellow-200 bg-clip-text text-transparent">
                    {BRAND}
                  </span>
                </h1>
                <p className="mt-4 text-white/85 leading-relaxed whitespace-pre-line">{LORE}</p>

                <ul className="mt-6 grid md:grid-cols-2 gap-3">
                  {HOME_BULLETS.map((x) => (
                    <li key={x} className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:w-[340px] rounded-3xl bg-white/10 border border-white/15 p-6">
                <h2 className="text-xl font-bold">Entrar agora</h2>
                <p className="mt-2 text-white/80 text-sm">
                  Escolha um apelido e uma frase. Em 10 segundos você tá no Feed.
                </p>
                <Link
                  href="/entrar"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300 px-5 py-3 font-bold text-black hover:opacity-95"
                >
                  Quero meu perfil ✨
                </Link>

                <div className="mt-5 rounded-2xl bg-black/40 p-4 text-sm text-white/80">
                  <p className="font-semibold text-white">Modo 0.1</p>
                  <p className="mt-1">
                    Já tem feed, scraps, mensagens e pets. Autenticação profissional vem depois.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              {[
                ["Feed", "/feed"],
                ["Perfil", "/perfil"],
                ["Pets", "/pets"],
                ["Comunidades", "/comunidades"],
                ["Scraps", "/scraps"],
                ["Mensagens", "/mensagens"],
                ["Regras", "/regras"],
                ["FAQ", "/faq"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-white/60 text-sm">
          PetOrkut é {"\""}PetOrkut{"\""} — com P e O maiúsculos — e com orgulho. 😄
        </p>
      </div>
    </main>
  );
}
