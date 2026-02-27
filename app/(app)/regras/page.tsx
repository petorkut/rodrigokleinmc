import Link from "next/link";
import { RULES_LONG } from "@/lib/text";

export default function Regras() {
  return (
    <main className="min-h-screen p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">
          Regras <span className="text-yellow-200">PetOrkut</span>
        </h1>
        <nav className="flex flex-wrap gap-2">
          {[
            ["Feed", "/feed"],
            ["Perfil", "/perfil"],
            ["FAQ", "/faq"],
          ].map(([t, h]) => (
            <Link key={h} href={h} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/15">
              {t}
            </Link>
          ))}
        </nav>
      </header>

      <section className="max-w-4xl mx-auto mt-6 rounded-3xl bg-white/10 border border-white/15 p-6">
        <pre className="whitespace-pre-wrap text-white/85 leading-relaxed font-sans">{RULES_LONG}</pre>

        <div className="mt-6 rounded-2xl bg-black/30 border border-white/15 p-4 text-sm text-white/80">
          Quanto mais claro o ambiente, mais jovem se sente seguro pra ficar.
        </div>
      </section>
    </main>
  );
}
