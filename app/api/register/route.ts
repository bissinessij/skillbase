import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  // TODO: Supabase連携後にDBへ保存する
  console.log(`[SkillBase] 事前登録: ${email} at ${new Date().toISOString()}`);
  return NextResponse.json({ success: true });
}
