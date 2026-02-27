import { z } from "zod";

export const LoginSchema = z.object({
  nick: z.string().min(2).max(20),
  vibe: z.string().min(0).max(80).optional(),
});

export const PostSchema = z.object({
  text: z.string().min(1).max(700),
});

export const ScrapSchema = z.object({
  to: z.string().min(2).max(20),
  text: z.string().min(1).max(500),
});

export const MsgSchema = z.object({
  to: z.string().min(2).max(20),
  text: z.string().min(1).max(700),
});
