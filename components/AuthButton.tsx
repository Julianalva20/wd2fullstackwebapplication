"use client";

/*
 * Yassine Ouzzi | December 4, 2026
 * This component is the Log in / Log out control shown in the navbar.
 * It takes no props and reads the current session from AuthContext.
 * It calls supabase.auth.signOut() when the Log out button is pressed.
 * It outputs the user's email, an admin badge and a Log out button, or a Log in link when nobody is logged in.
 */
import { useContext } from "react";
import Link from "next/link";
import { AuthContext } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";

const AuthButton = () => {
  const { session, isAdmin } = useContext(AuthContext);

  const handleLogOut = async () => {
    await supabase.auth.signOut();
  };

  if (!session) {
    return (
      <Link href="/login" className="hover:underline">
        Log in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-zinc-300">{session.user.email}</span>
      {isAdmin && (
        <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold">Admin</span>
      )}
      <button
        onClick={handleLogOut}
        className="cursor-pointer rounded-full border border-zinc-600 px-3 py-1 font-semibold hover:bg-zinc-800"
      >
        Log out
      </button>
    </div>
  );
};

export default AuthButton;
