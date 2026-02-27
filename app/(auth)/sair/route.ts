import { clearUser } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  clearUser();
  const url = new URL("/", req.url);
  return NextResponse.redirect(url);
}
