import { supabase } from "@/lib/db";

export async function getUserMemory(userId: string) {
  const { data } = await supabase
    .from("memory")
    .select("summary")
    .eq("user_id", userId)
    .limit(5);

  return data?.map(m => m.summary).join("\n") || "";
}
