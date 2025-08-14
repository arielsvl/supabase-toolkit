"use client";

import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SupabaseManagerDialog from "../components/SupabaseManagerDialog";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push("/login");
      else setUser(data.user);
    });
  }, [router]);

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="p-6">
      <h1 className="mb-4">Bienvenido {user?.email}</h1>
      <button
        onClick={() => setOpen(true)}
        className="bg-green-500 px-4 py-2 rounded text-white"
      >
        Abrir Panel Platform Kit
      </button>
      <button
        onClick={logout}
        className="bg-red-500 px-4 py-2 rounded text-white ml-2"
      >
        Cerrar sesión
      </button>

      <SupabaseManagerDialog
        projectRef={process.env.NEXT_PUBLIC_PROJECT_REF!}
        open={open}
        onOpenChange={setOpen}
        isMobile={false}
      />
    </div>
  );
}
