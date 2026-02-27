import Link from "next/link";
import { FAQ_LONG, BRAND } from "@/lib/text";

export default function FAQ() {
  return (
    <main className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          FAQ <span className="text-fuchsia-300">{BRAND}</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Perfil", "/perfil"],
            ["Regras", "/regras"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-4xl mx-auto mt-6 rounded-3xl bg-white/10 border border-white/15 p-6">
        <p className="text-white/80">
          Um FAQ grande cria “tempo de tela”. Tempo de tela cria apego. Apegou? Volta.
        </p>

        <div className="mt-6 space-y-4">
          {FAQ_LONG.map((x) => (
            <div key={x.q} className="rounded-3xl bg-black/30 border border-white/15 p-5">
              <div className="text-xl font-extrabold">{x.q}</div>
              <p className="mt-2 text-white/85 leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
