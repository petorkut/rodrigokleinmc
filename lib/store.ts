import { nanoid } from "nanoid";
import { hasKV, kv } from "./kv";

export type Post = {
  id: string;
  nick: string;
  text: string;
  createdAt: number;
  hearts: number;
};

export type Scrap = {
  id: string;
  from: string;
  to: string;
  text: string;
  createdAt: number;
};

export type Msg = {
  id: string;
  from: string;
  to: string;
  text: string;
  createdAt: number;
  read: boolean;
};

type DB = {
  posts: Post[];
  scraps: Scrap[];
  msgs: Msg[];
  pets: Record<string, { name: string; mood: string; lvl: number; xp: number }>;
};

const mem: DB = {
  posts: [
    {
      id: "seed1",
      nick: "NeonPanda",
      text: "Primeiro dia no PetOrkut e eu já tô OBCECADO com essas cores. 🐼✨",
      createdAt: Date.now() - 1000 * 60 * 60,
      hearts: 7,
    },
    {
      id: "seed2",
      nick: "CyberGatinha",
      text: "Alguém cria a comunidade ‘Eu vivi Orkut e sobrevivi’ pls 😭💖",
      createdAt: Date.now() - 1000 * 60 * 30,
      hearts: 12,
    },
  ],
  scraps: [
    {
      id: "s1",
      from: "NeonPanda",
      to: "CyberGatinha",
      text: "Scrap fofinho passando pra dizer: seu perfil tá BRILHANDO ✨",
      createdAt: Date.now() - 1000 * 60 * 40,
    },
  ],
  msgs: [],
  pets: {
    NeonPanda: { name: "Pipoca", mood: "elétrico", lvl: 3, xp: 20 },
    CyberGatinha: { name: "Glitter", mood: "dramática", lvl: 2, xp: 5 },
  },
};

const KEY = "petorkut:v01:db";

async function readDB(): Promise<DB> {
  if (hasKV()) {
    const db = await kv.get<DB>(KEY);
    if (db) return db;
    await kv.set(KEY, mem);
    return mem;
  }
  return mem;
}

async function writeDB(db: DB) {
  if (hasKV()) {
    await kv.set(KEY, db);
  } else {
    mem.posts = db.posts;
    mem.scraps = db.scraps;
    mem.msgs = db.msgs;
    mem.pets = db.pets;
  }
}

export async function listPosts(): Promise<Post[]> {
  const db = await readDB();
  return db.posts.sort((a, b) => b.createdAt - a.createdAt);
}

export async function addPost(nick: string, text: string): Promise<Post> {
  const db = await readDB();
  const post: Post = { id: nanoid(), nick, text, createdAt: Date.now(), hearts: 0 };
  db.posts.push(post);
  await writeDB(db);
  return post;
}

export async function heartPost(id: string): Promise<void> {
  const db = await readDB();
  const p = db.posts.find((x) => x.id === id);
  if (p) p.hearts += 1;
  await writeDB(db);
}

export async function getPet(nick: string) {
  const db = await readDB();
  return db.pets[nick] ?? { name: "SemNome", mood: "curioso", lvl: 1, xp: 0 };
}

export async function feedPet(nick: string) {
  const db = await readDB();
  const pet = db.pets[nick] ?? { name: "SemNome", mood: "curioso", lvl: 1, xp: 0 };
  pet.xp += 5;
  if (pet.xp >= 50) {
    pet.lvl += 1;
    pet.xp = 0;
    pet.mood = ["radiante", "fofinho", "elétrico", "lendário"][pet.lvl % 4];
  }
  db.pets[nick] = pet;
  await writeDB(db);
  return pet;
}

export async function listScraps(nick: string): Promise<Scrap[]> {
  const db = await readDB();
  return db.scraps
    .filter((s) => s.to.toLowerCase() === nick.toLowerCase())
    .sort((a, b) => b.createdAt - a.createdAt);
}

export async function addScrap(from: string, to: string, text: string): Promise<Scrap> {
  const db = await readDB();
  const scrap: Scrap = { id: nanoid(), from, to, text, createdAt: Date.now() };
  db.scraps.push(scrap);
  await writeDB(db);
  return scrap;
}

export async function inbox(nick: string): Promise<Msg[]> {
  const db = await readDB();
  return db.msgs
    .filter((m) => m.to.toLowerCase() === nick.toLowerCase())
    .sort((a, b) => b.createdAt - a.createdAt);
}

export async function sendMsg(from: string, to: string, text: string): Promise<Msg> {
  const db = await readDB();
  const msg: Msg = { id: nanoid(), from, to, text, createdAt: Date.now(), read: false };
  db.msgs.push(msg);
  await writeDB(db);
  return msg;
}

export async function markRead(id: string) {
  const db = await readDB();
  const m = db.msgs.find((x) => x.id === id);
  if (m) m.read = true;
  await writeDB(db);
}
