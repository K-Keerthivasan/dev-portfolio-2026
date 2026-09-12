import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { PROJECTS_TABLE, type OurWorksRow } from "@/lib/supabase/types";
import ProjectsAdmin from "./ProjectsAdmin";

export const dynamic = "force-dynamic";

export default async function BackendPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="text-2xl font-semibold text-[var(--text)]">
          Supabase not configured
        </h1>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
          <code>.env.local</code>. The content table (<code>our-works</code>) already exists in the shared K2 Supabase project.
        </p>
      </main>
    );
  }

  const supabase = await createClient();
  if (!supabase) redirect("/backend/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/backend/login");

  const { data } = await supabase
    .from(PROJECTS_TABLE)
    .select("*")
    .order("id", { ascending: true });

  return (
    <ProjectsAdmin
      initialProjects={(data ?? []) as OurWorksRow[]}
      userEmail={user.email ?? "admin"}
    />
  );
}
