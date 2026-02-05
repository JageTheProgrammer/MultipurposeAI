import { supabase } from "@/lib/db";

export async function checkCredits(userId: string, tokens: number) {
  const { data } = await supabase
    .from("user_usage")
    .select("credits")
    .eq("user_id", userId)
    .single();

  if (!data || data.credits < tokens) {
    throw new Error("No credits left");
  }

  await supabase
    .from("user_usage")
    .update({ credits: data.credits - tokens })
    .eq("user_id", userId);
}
