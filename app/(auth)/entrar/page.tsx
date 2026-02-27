import { setUser } from "@/lib/session";
import { LoginSchema } from "@/lib/validate";
import { redirect } from "next/navigation";

export default function Entrar() {
  async function action(formData: FormData) {
    "use server";
    const nick = String(formData.get("nick") ?? "");
    const vibe = String(formData.get("vibe") ?? "");
    const parsed = LoginSchema.parse({ nick, vibe });
    setUser({ nick: parsed.nick, vibe: parsed.vibe ?? "" });
    redirect("/feed");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-[28px] p-[1px] bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300">
        <div className="rounded-[27px] bg-black/60 backdrop-blur-xl p-8">
          <h1 className="text-4xl font-extrabold">
            Entrar no <span className="text-fuchsia-300">PetOrkut</span>
          </h1>
          <p className="mt-2 text-white/80">
            Crie seu apelido e sua frase assinatura. Isso vira seu “selo de vibe”.
          </p>

          <form action={action} className="mt-6 space-y-4">
            <div>
              <label className="text-sm text-white/80">Apelido (Nick)</label>
              <input
                name="nick"
                required
                minLength={2}
                maxLength={20}
                placeholder="Ex: CyberGatinha"
                className="mt-2 w-full rounded-2xl bg-white/10 border border-white/15 px-4 py-3 outline-none focus:border-cyan-300"
              />
            </div>

            <div>
              <label className="text-sm text-white/80">Frase assinatura (opcional)</label>
              <input
                name="vibe"
                maxLength={80}
                placeholder='Ex: "Se não brilhar, eu nem entro."'
                className="mt-2 w-full rounded-2xl bg-white/10 border border-white/15 px-4 py-3 outline-none focus:border-fuchsia-300"
              />
            </div>

            <button
              className="w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300 px-5 py-3 font-extrabold text-black hover:opacity-95"
              type="submit"
            >
              Criar perfil e entrar ✨
            </button>
          </form>

          <p className="mt-6 text-sm text-white/70">
            Dica: na versão 0.1, o login é simples (sem email). Depois a gente profissionaliza.
          </p>
        </div>
      </div>
    </main>
  );
}
