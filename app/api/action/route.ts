import { NextResponse } from "next/server";
import { getUser } from "@/lib/session";
import { PostSchema, ScrapSchema, MsgSchema } from "@/lib/validate";
import { addPost, heartPost, addScrap, sendMsg, markRead, feedPet } from "@/lib/store";

export async function POST(req: Request) {
  const user = getUser();
  if (!user) return NextResponse.json({ ok: false, error: "Sem sessão" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const type = body?.type;

  try {
    if (type === "post:add") {
      const parsed = PostSchema.parse({ text: body.text });
      const post = await addPost(user.nick, parsed.text);
      return NextResponse.json({ ok: true, post });
    }
    if (type === "post:heart") {
      await heartPost(String(body.id));
      return NextResponse.json({ ok: true });
    }
    if (type === "scrap:add") {
      const parsed = ScrapSchema.parse({ to: body.to, text: body.text });
      const scrap = await addScrap(user.nick, parsed.to, parsed.text);
      return NextResponse.json({ ok: true, scrap });
    }
    if (type === "msg:send") {
      const parsed = MsgSchema.parse({ to: body.to, text: body.text });
      const msg = await sendMsg(user.nick, parsed.to, parsed.text);
      return NextResponse.json({ ok: true, msg });
    }
    if (type === "msg:read") {
      await markRead(String(body.id));
      return NextResponse.json({ ok: true });
    }
    if (type === "pet:feed") {
      const pet = await feedPet(user.nick);
      return NextResponse.json({ ok: true, pet });
    }

    return NextResponse.json({ ok: false, error: "Ação desconhecida" }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message ?? "Erro" }, { status: 400 });
  }
}
